import { useState, type FC } from "react";
import BoxSearch from "../../components/BoxSearch";
import CardData from "../../components/CardData";
import ModalContainer from "../../components/ModalContainer";
import ModalDetailSurat from "../../components/ModalDetailSurat";

const data = [
  {
    id: 1,
    nomor_surat: "SK/001/HRD/2026/SK",
    tanggal_kirim: new Date(),
    perihal:
      "undangan rapat kejaksaan agung undangan rapat kejaksaan agung undangan rapat kejaksaan agung",
    tujuan: "kejaksaan agung metro",
    status: "baru",
    jumlah_surat: 3,
  },
  {
    id: 2,
    nomor_surat: "SK/002/HRD/2026/SK",
    tanggal_kirim: new Date(),
    perihal: "undangan rapat keamanan",
    tujuan: "universitas muhammadiyah metro",
    status: "baru",
    jumlah_surat: 3,
  },
  {
    id: 3,
    nomor_surat: "SK/003/HRD/2026/SK",
    tanggal_kirim: new Date(),
    perihal: "undangan rapat wali kota metro",
    tujuan: "pemerintahan kota metro",
    status: "baru",
    jumlah_surat: 3,
  },
];

const SuratMasukPage: FC = () => {
  // state modal
  const [isModal, setIsModal] = useState<{ active: boolean; data: any }>({
    active: false,
    data: "",
  });

  // handle open modal
  const handleOpenModal = (id: number) => {
    setIsModal({
      active: true,
      data: data.find((data) => data.id === id),
    });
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
        <BoxSearch />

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
          {data.map((item, index) => (
            <CardData
              handleOpenModal={() => handleOpenModal(item.id)}
              key={item.id}
              index={index}
              nomorSurat={item.nomor_surat}
              perihal={item.perihal}
              tanggalKirim={item.tanggal_kirim}
              status={item.status}
              tujuan={item.tujuan}
            />
          ))}
        </div>
      </div>

      {/* modal */}
      <ModalContainer
        active={isModal.active}
        handleClose={() => setIsModal({ active: false, data: "" })}
      >
        <ModalDetailSurat
          data={isModal.data}
          handleClose={() => setIsModal({ active: false, data: "" })}
        />
      </ModalContainer>
    </div>
  );
};

export default SuratMasukPage;
