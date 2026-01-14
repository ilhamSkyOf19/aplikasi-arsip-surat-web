import { useRef, useState, type FC } from "react";
import { formatDateID, sliceText } from "../../utils/utils";
import { ChevronDown, Pencil, Trash } from "lucide-react";
import {
  useDeleteSuratKeluar,
  useDeleteSuratMasuk,
} from "../../hooks/useDelete";
import { useNavigate } from "react-router-dom";
import { useClickOutside } from "../../hooks/useClickOutSide";
import clsx from "clsx";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { SuratMasukService } from "../../services/suratMasuk.service";
import { SuratKeluarService } from "../../services/suratKeluar.service";
import loadingBlack from "../../assets/animations/loading-black.svg";

type Props = {
  type: "suratMasuk" | "suratKeluar";
  id: number;
  nomorSurat: string;
  tanggal: Date;
  perihal: string;
  pengirimOrPenerima: string;
  status: "BARU" | "SELESAI";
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
  // query client
  const queryClient = useQueryClient();
  // state modal status
  const [isModalStatus, setIsModalStatus] = useState<boolean>(false);

  // ref modal status & button status
  const refModalStatus = useRef<HTMLDivElement>(null);
  const refButtonStatus = useRef<HTMLButtonElement>(null);

  // handle open modal status
  const handleOpenModalStatus = () => {
    setIsModalStatus((prev) => !prev);
  };

  // click outside
  useClickOutside({
    refs: [refModalStatus, refButtonStatus],
    onOutsideClick: () => setIsModalStatus(false),
  });

  // use delete
  const { deleteSuratMasukWithRefresh } = useDeleteSuratMasuk();
  const { deleteSuratKeluarWithRefresh } = useDeleteSuratKeluar();

  // navigate
  const navigate = useNavigate();

  // use mutation
  const { mutateAsync, isPending } = useMutation({
    mutationFn: async (data: "BARU" | "SELESAI") => {
      if (type === "suratMasuk") {
        return SuratMasukService.updateStatusById({ id, status: data });
      } else {
        return SuratKeluarService.updateStatusById({ id, status: data });
      }
    },
    onSuccess: () => {
      // refresh
      if (type === "suratMasuk") {
        queryClient.invalidateQueries({
          queryKey: ["suratMasuk"],
        });
      } else {
        queryClient.invalidateQueries({
          queryKey: ["suratKeluar"],
        });
      }

      // close modal status
      setIsModalStatus(false);
    },

    onError: (err) => {
      console.log(err);
    },
  });

  // handle status
  const handleStatus = async (status: "BARU" | "SELESAI") => {
    await mutateAsync(status);
  };

  return (
    <div
      className={clsx(
        "w-full flex flex-row justify-start items-center px-5 rounded-lg shadow-[0_6px_10px_0_rgba(0,0,0,0.05)] hover:bg-primary-black/10 transition-all duration-200 ease-in-out cursor-pointer relative h-15",
        isModalStatus ? "bg-primary-black/10" : "bg-white"
      )}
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

      {/* button status */}
      <button
        ref={refButtonStatus}
        type="button"
        onClick={(e) => {
          handleOpenModalStatus();
          e.stopPropagation();
        }}
        className="basis-[10%] h-full  flex flex-row justify-start items-center gap-1"
      >
        <span className="text-sm font-medium">{status}</span>

        {/* chevron down */}
        <ChevronDown size={18} className="text-primary-black/80" />
      </button>

      {/* modal status */}
      <div
        ref={refModalStatus}
        className={clsx(
          "absolute right-38 top-[90%] bg-primary-white shadow-[0_0_10px_2px_rgba(0,0,0,0.1)] rounded-md w-32 h-20 transition-all duration-200 ease-in-out overflow-hidden",
          isModalStatus ? "max-h-20" : "max-h-0 shadow-none"
        )}
      >
        {isPending ? (
          <div className="w-full h-full flex flex-row justify-center items-center">
            <img src={loadingBlack} alt="loading" className="w-8" />
          </div>
        ) : (
          <>
            <button
              type="button"
              onClick={(e) => {
                handleStatus("BARU");
                e.stopPropagation();
              }}
              className="py-2.5 px-4 font-medium text-sm text-center w-full transition-all duration-200 ease-in-out hover:bg-primary-black/10"
            >
              BARU
            </button>
            <button
              type="button"
              onClick={(e) => {
                handleStatus("SELESAI");
                e.stopPropagation();
              }}
              className="py-2.5 px-4 font-medium text-sm text-center w-full transition-all duration-200 ease-in-out hover:bg-primary-black/10"
            >
              SELESAI
            </button>
          </>
        )}
      </div>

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
