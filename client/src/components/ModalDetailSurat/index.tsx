import { type FC } from "react";
import { formatDateID } from "../../utils/utils";
import { X } from "lucide-react";
import type { SuratMasukResponseType } from "../../models/suratMasuk-model";

type Props = {
  data: SuratMasukResponseType;
  handleClose: () => void;
};

const ModalDetailSurat: FC<Props> = ({ data, handleClose }) => {
  return (
    <div className="w-full h-[60vh] flex flex-col justify-start items-center py-4 px-8 overflow-x-auto scrollbar-hidden relative">
      {/* button close */}
      <button
        type="button"
        className="absolute right-4 top-4"
        onClick={() => handleClose()}
      >
        <X size={24} />
      </button>
      {/* header */}
      <h2 className="w-full text-center text-xl font-semibold">Detail Surat</h2>

      {/* line */}
      <div className="w-full h-px bg-primary-black/50 mt-3" />

      {/* content */}
      <div className="w-full flex flex-col justify-start items-start mt-6 gap-3">
        <ComponentData label="nomor surat" value={data.nomorSurat} />
        <ComponentData
          label="tanggal masuk"
          value={formatDateID(new Date(data.tanggalMasuk))}
        />
        <ComponentData label="perihal" value={data.perihal} />
        <ComponentData label="tujuan" value={data.pengirim} />
        <ComponentData label="status" value={data.status} />
        <ComponentData
          label="jumlah surat"
          value={`${data.dokumen.length} Dokumen`}
        />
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
