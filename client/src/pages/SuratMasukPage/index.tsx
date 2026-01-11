import { useState, type FC } from "react";
import BoxSearch from "../../components/BoxSearch";
import CardData from "../../components/CardData";
import ModalContainer from "../../components/ModalContainer";
import ModalDetailSurat from "../../components/ModalDetailSurat";
import { useQuery } from "@tanstack/react-query";
import { SuratMasukService } from "../../services/suratMasuk.service";
import type {
  FilterData,
  SuratMasukResponseType,
} from "../../models/suratMasuk-model";

const SuratMasukPage: FC = () => {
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
    data: SuratMasukResponseType | undefined;
  }>({
    active: false,
    data: undefined,
  });

  // query
  const { data: dataSuratMasuk, isLoading } = useQuery({
    queryKey: ["suratMasuk", isFilter],
    queryFn: () => SuratMasukService.readAll(isFilter),
  });

  // handle open modal
  const handleOpenModal = (id: number) => {
    if (dataSuratMasuk?.data && dataSuratMasuk.data.length > 0) {
      setIsModal({
        active: true,
        data: dataSuratMasuk?.data.find((data) => data.id === id),
      });
    }
  };

  return (
    <div className="w-full flex flex-col justify-start items-start relative">
      {/* header */}
      <div className="w-full flex flex-row justify-between items-center">
        {/* title */}
        <div className="w-full flex flex-col justify-start items-start">
          <h2 className="text-primary-black text-4xl font-semibold">
            Surat Masuk
          </h2>

          {/* count data */}
          <span className="text-primary-black/80 text-sm font-medium">
            10 data ditemukan
          </span>
        </div>
      </div>

      {/* button tambah */}
      <div className="mt-6">
        <button
          type="button"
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
          <h3 className="basis-[20%] text-base font-semibold">Tanggal Kirim</h3>
          <h3 className="basis-[20%] text-base font-semibold">Perihal</h3>
          <h3 className="basis-[20%] text-base font-semibold">Tujuan</h3>
          <h3 className="basis-[10%] text-base font-semibold">Status</h3>
          <h3 className="basis-[5%] text-base font-semibold">Action</h3>
        </div>

        {/* card data */}
        <div className="w-full flex flex-col justify-start items-start gap-3 mt-3">
          {isLoading ? (
            <div>loading</div>
          ) : dataSuratMasuk?.data && dataSuratMasuk?.data.length > 0 ? (
            dataSuratMasuk.data.map((item, index) => (
              <CardData
                handleOpenModal={() => handleOpenModal(item.id)}
                key={item.id}
                index={index}
                nomorSurat={item.nomorSurat}
                perihal={item.perihal}
                tanggalKirim={item.tanggalKirim}
                status={item.status}
                tujuan={item.tujuan}
              />
            ))
          ) : (
            <p>tidak ada data</p>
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

export default SuratMasukPage;
