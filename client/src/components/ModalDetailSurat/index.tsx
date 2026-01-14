import { type FC } from "react";
import { formatDateID } from "../../utils/utils";
import { X } from "lucide-react";
import type { SuratMasukResponseType } from "../../models/suratMasuk-model";
import {
  useDeleteSuratKeluar,
  useDeleteSuratMasuk,
} from "../../hooks/useDelete";
import ButtonUpdateText from "../ButtonUpdateText";
import ButtonDeleteText from "../ButtonDeleteText";
import type { SuratKeluarResponseType } from "../../models/suratKeluar-model";
import { useMutation } from "@tanstack/react-query";
import { SuratKeluarService } from "../../services/suratKeluar.service";
import { SuratMasukService } from "../../services/suratMasuk.service";

type Props = {
  type: "suratKeluar" | "suratMasuk";
  data: SuratMasukResponseType | SuratKeluarResponseType;
  tanggal: Date;
  penerima?: string;
  pengirim?: string;
  handleClose: () => void;
};

const ModalDetailSurat: FC<Props> = ({
  data,
  handleClose,
  type,
  tanggal,
  penerima,
  pengirim,
}) => {
  // call hoks
  const { deleteSuratMasukWithRefresh } = useDeleteSuratMasuk();
  const { deleteSuratKeluarWithRefresh } = useDeleteSuratKeluar();

  // handle delete
  const handleDelete = async (id: number) => {
    // delete
    const response =
      type === "suratMasuk"
        ? await deleteSuratMasukWithRefresh(id)
        : await deleteSuratKeluarWithRefresh(id);

    // cek
    if (!response) return;

    // close
    return handleClose();
  };

  // use mutation
  const { mutateAsync } = useMutation({
    mutationFn: (data: string[]) => {
      if (type === "suratKeluar") {
        return SuratKeluarService.downloadFile(data);
      } else {
        return SuratMasukService.downloadFile(data);
      }
    },
    onSuccess: () => {
      console.log("success download");
    },
    onError: () => {
      console.log("error");
    },
  });

  // handle download
  const handleDownload = async (data: string[]) => {
    try {
      await mutateAsync(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="w-full min-h-[50vh] flex flex-col justify-start items-center py-4 px-8 overflow-x-auto scrollbar-hidden relative">
      {/* button close */}
      <button
        type="button"
        className="absolute right-4 top-4"
        onClick={() => handleClose()}
      >
        <X size={24} />
      </button>

      {/* data */}
      <div className="w-full flex flex-col justify-start items-center">
        {/* header */}
        <h2 className="w-full text-center text-xl font-semibold">
          Detail Surat
        </h2>

        {/* line */}
        <div className="w-full h-px bg-primary-black/50 mt-3" />

        {/* content */}
        <div className="w-full flex flex-col justify-start items-start mt-6 gap-3">
          <ComponentData label="nomor surat" value={data.nomorSurat} />
          <ComponentData
            label={type === "suratMasuk" ? "tanggal masuk" : "tanggal keluar"}
            value={formatDateID(new Date(tanggal))}
          />
          <ComponentData label="perihal" value={data.perihal} />
          <ComponentData
            label={type === "suratMasuk" ? "pengirim" : "penerima"}
            value={penerima || pengirim || ""}
          />
          <ComponentData label="status" value={data.status} />
          <ComponentData
            label="jumlah surat"
            value={`${data.dokumen.length} Dokumen`}
          />
        </div>

        {/* action */}
        <div className="w-full flex flex-row justify-evenly items-center mt-8">
          {/* button update */}
          <ButtonUpdateText
            link={`/surat-${
              type === "suratMasuk" ? "masuk" : "keluar"
            }/update/${data.id}`}
            from={`/surat-${type === "suratMasuk" ? "masuk" : "keluar"}`}
          />

          {/* download */}
          <button
            onClick={() => handleDownload(data.dokumen)}
            type="button"
            className="py-2 px-8 bg-gray-500/80 rounded-sm hover:bg-gray-500 transition-all duration-200 ease-in-out border border-gray-500"
          >
            <span className="uppercase text-sm text-white font-semibold">
              Download
            </span>
          </button>

          {/* button delete */}
          <ButtonDeleteText handleDelete={() => handleDelete(data.id)} />
        </div>
      </div>
    </div>
  );
};

// data
type ComponentDataProps = {
  label: string;
  value: string;
};
const ComponentData: FC<ComponentDataProps> = ({ label, value }) => {
  return (
    <div className="w-full flex flex-row justify-start items-start gap-2">
      <div className="flex-1 flex flex-row justify-between items-center">
        <p className="text-base font-medium capitalize">{label}</p>
        <p className="text-base font-medium">:</p>
      </div>
      <p className="flex-2 text-base">{value}</p>
    </div>
  );
};

export default ModalDetailSurat;
