import { type FC } from "react";
import { formatDateID, sliceText } from "../../utils/utils";
import { Pencil, Trash } from "lucide-react";
import handleDelete from "../../utils/sweetalert/delete";

type Props = {
  nomorSurat: string;
  tanggalMasuk: Date;
  perihal: string;
  pengirim: string;
  status: string;
  index: number;
  handleOpenModal: () => void;
};

const CardData: FC<Props> = ({
  nomorSurat,
  perihal,
  status,
  tanggalMasuk,
  pengirim,
  index,
  handleOpenModal,
}) => {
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
        {formatDateID(new Date(tanggalMasuk))}
      </h3>

      <h3 className="basis-[20%] text-sm font-medium">
        {sliceText(perihal, 16)}
      </h3>

      <h3 className="basis-[20%] text-sm font-medium">
        {sliceText(pengirim, 16)}
      </h3>

      <h3 className="basis-[10%] text-sm font-medium">{status}</h3>

      {/* action */}
      <div className="basis-[5%] flex flex-row justify-start items-center gap-1">
        {/* update */}
        <button
          type="button"
          onKeyDown={(e) => e.stopPropagation()}
          className="w-6 h-6 flex flex-row justify-center items-center bg-primary-blue rounded-sm"
        >
          <Pencil size={14} className="text-primary-white" />
        </button>
        {/* delete */}
        <button
          onClick={(e) => {
            handleDelete(1), e.stopPropagation();
          }}
          onKeyDown={(e) => e.stopPropagation()}
          type="button"
          className="w-6 h-6 flex flex-row justify-center items-center bg-primary-red rounded-sm"
        >
          <Trash size={14} className="text-primary-white" />
        </button>
      </div>
    </div>
  );
};

export default CardData;
