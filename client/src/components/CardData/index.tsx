import { type FC } from "react";
import { formatDateID, sliceText } from "../../utils/utils";
import { Pencil, Trash } from "lucide-react";
import {
  useDeleteSuratKeluar,
  useDeleteSuratMasuk,
} from "../../hooks/useDelete";
import { useNavigate } from "react-router-dom";

type Props = {
  type: "suratMasuk" | "suratKeluar";
  id: number;
  nomorSurat: string;
  tanggal: Date;
  perihal: string;
  pengirimOrPenerima: string;
  status: string;
  index: number;
  handleOpenModal: () => void;
};

const CardData: FC<Props> = ({
  nomorSurat,
  perihal,
  status,
  tanggal,
  pengirimOrPenerima,
  index,
  handleOpenModal,
  id,
  type,
}) => {
  // use delete
  const { deleteSuratMasukWithRefresh } = useDeleteSuratMasuk();
  const { deleteSuratKeluarWithRefresh } = useDeleteSuratKeluar();

  // navigate
  const navigate = useNavigate();

  return (
    <div
      className="w-full flex flex-row justify-start items-center py-4 px-5 bg-white rounded-lg shadow-[0_6px_10px_0_rgba(0,0,0,0.05)] hover:bg-primary-black/10 transition-all duration-200 ease-in-out cursor-pointer relative"
      onClick={() => handleOpenModal()}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleOpenModal();
        }
      }}
    >
      <h3 className="basis-[5%] text-sm font-semibold">{index + 1}</h3>

      <h3 className="basis-[20%] text-sm font-medium">
        {sliceText(nomorSurat, 16)}
      </h3>

      <h3 className="basis-[20%] text-sm font-medium">
        {formatDateID(new Date(tanggal))}
      </h3>

      <h3 className="basis-[20%] text-sm font-medium">
        {sliceText(perihal, 16)}
      </h3>

      <h3 className="basis-[20%] text-sm font-medium">
        {sliceText(pengirimOrPenerima, 16)}
      </h3>

      <h3 className="basis-[10%] text-sm font-medium">{status}</h3>

      {/* action */}
      <div className="basis-[5%] flex flex-row justify-start items-center gap-1">
        {/* update */}
        <button
          onClick={(e) => {
            navigate(
              `/surat-${
                type === "suratMasuk" ? "masuk" : "keluar"
              }/update/${id}`,
              {
                state: {
                  from: "surat-keluar",
                },
              }
            ),
              e.stopPropagation();
          }}
          type="button"
          onKeyDown={(e) => e.stopPropagation()}
          className="w-6.5 h-6.5 flex flex-row justify-center items-center bg-primary-blue rounded-sm"
        >
          <Pencil size={14} className="text-primary-white" />
        </button>
        {/* delete */}
        <button
          onClick={(e) => {
            type === "suratMasuk"
              ? deleteSuratMasukWithRefresh(id)
              : deleteSuratKeluarWithRefresh(id),
              e.stopPropagation();
          }}
          onKeyDown={(e) => e.stopPropagation()}
          type="button"
          className="w-6.5 h-6.5 flex flex-row justify-center items-center bg-primary-red rounded-sm"
        >
          <Trash size={14} className="text-primary-white" />
        </button>
      </div>
    </div>
  );
};

export default CardData;
