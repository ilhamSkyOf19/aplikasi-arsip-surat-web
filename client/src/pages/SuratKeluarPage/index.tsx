import { useState, type FC } from "react";
import BoxSearch from "../../components/BoxSearch";
import CardData from "../../components/CardData";
import ModalContainer from "../../components/ModalContainer";
import ModalDetailSurat from "../../components/ModalDetailSurat";
import { useQuery } from "@tanstack/react-query";
import type { FilterData } from "../../models/suratMasuk-model";
import HeaderPage from "../../components/HeaderPage";
import { useNavigate } from "react-router-dom";
import type { SuratKeluarResponseType } from "../../models/suratKeluar-model";
import { SuratKeluarService } from "../../services/suratKeluar.service";

const SuratKeluarPage: FC = () => {
  // navigate
  const navigate = useNavigate();

  // state search
  const [isFilter, setIsFilter] = useState<FilterData>({
    from: "",
    to: "",
    search: "",
  });

  // handle filter
  const handleFilter = (data: FilterData) => {
    setIsFilter((prev) => ({
      ...prev,
      ...data,
    }));
  };

  // state modal
  const [isModal, setIsModal] = useState<{
    active: boolean;
    data: SuratKeluarResponseType | undefined;
  }>({
    active: false,
    data: undefined,
  });

  // query
  const { data: dataSuratKeluar, isLoading } = useQuery({
    queryKey: ["suratKeluar", isFilter],
    queryFn: () => SuratKeluarService.readAll(isFilter),
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  // handle open modal
  const handleOpenModal = (id: number) => {
    if (dataSuratKeluar?.data && dataSuratKeluar.data.length > 0) {
      setIsModal({
        active: true,
        data: dataSuratKeluar?.data.find((data) => data.id === id),
      });
    }
  };

  return (
    <div className="w-full flex flex-col justify-start items-start relative">
      {/* header */}
      <HeaderPage
        title="surat keluar"
        subTitle={`${dataSuratKeluar?.data?.length} data ditemukan`}
      />

      {/* button tambah */}
      <div className="mt-6">
        <button
          type="button"
          onClick={() => {
            navigate("/surat-keluar/tambah", {
              state: { from: "/surat-keluar" },
            });
          }}
          className="py-2 px-6 bg-primary-green/70 border-2 border-primary-green rounded-lg hover:bg-primary-green transition-all duration-200 ease-in-out"
        >
          <span className="text-sm font-semibold text-primary-white">
            Tambah Surat
          </span>
        </button>
      </div>

      {/* content */}
      <div className="w-full flex flex-col justify-start items-start mt-6">
        {/* search */}
        <BoxSearch handleFilter={handleFilter} />

        {/* header data */}
        <div className="w-full flex flex-row justify-start items-center py-3 px-5 bg-primary-black/10 mt-4 rounded-lg">
          <h3 className="basis-[5%] text-base font-semibold">No</h3>
          <h3 className="basis-[20%] text-base font-semibold">No Surat</h3>
          <h3 className="basis-[20%] text-base font-semibold">
            Tanggal Keluar
          </h3>
          <h3 className="basis-[20%] text-base font-semibold">Perihal</h3>
          <h3 className="basis-[20%] text-base font-semibold">Penerima</h3>
          <h3 className="basis-[10%] text-base font-semibold">Status</h3>
          <h3 className="basis-[5%] text-base text-center font-semibold">
            Action
          </h3>
        </div>

        {/* card data */}
        <div className="w-full flex flex-col justify-start items-start gap-3 mt-3">
          {isLoading ? (
            Array.from({ length: 5 }, (_, i) => (
              <div
                key={i}
                className="w-full flex flex-row justify-start items-center h-13 px-5 bg-gray-200 rounded-lg shadow-[0_6px_10px_0_rgba(0,0,0,0.05)] hover:bg-primary-black/10 transition-all duration-200 ease-in-out cursor-pointer relative animate-pulse"
              />
            ))
          ) : dataSuratKeluar?.data && dataSuratKeluar?.data.length > 0 ? (
            dataSuratKeluar.data.map((item, index) => (
              <CardData
                type="suratKeluar"
                key={item.id}
                id={item.id}
                handleOpenModal={() => handleOpenModal(item.id)}
                index={index}
                nomorSurat={item.nomorSurat}
                perihal={item.perihal}
                tanggal={item.tanggalKeluar}
                status={item.status}
                pengirimOrPenerima={item.penerima}
              />
            ))
          ) : (
            <div className="w-full h-32 flex flex-col justify-center items-center">
              <p className="text-base font-medium capitalize">
                Data tidak tersedia
              </p>
            </div>
          )}
        </div>
      </div>

      {/* modal */}
      <ModalContainer
        active={isModal.active}
        handleClose={() => setIsModal({ active: false, data: undefined })}
      >
        {isModal.data ? (
          <ModalDetailSurat
            tanggal={isModal.data.tanggalKeluar}
            penerima={isModal.data.penerima}
            type="suratKeluar"
            data={isModal.data ?? undefined}
            handleClose={() => setIsModal({ active: false, data: undefined })}
          />
        ) : (
          <p className="w-full text-center">Tidak ada data</p>
        )}
      </ModalContainer>
    </div>
  );
};

export default SuratKeluarPage;
