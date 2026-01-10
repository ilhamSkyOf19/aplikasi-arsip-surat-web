import { Search } from "lucide-react";
import { type FC } from "react";
import { formatDateID, sliceText } from "../../utils/utils";

const data = {
  id: 1,
  nomor_surat: "SK/001/HRD/2026/SK",
  tanggal_kirim: new Date(),
  perihal: "undangan rapat kejaksaan agung",
  tujuan: "kejaksaan agung metro",
  status: "baru",
  action: "aksi",
};

const SuratMasukPage: FC = () => {
  return (
    <div className="w-full flex flex-col justify-start items-start">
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
        <div className="w-full flex flex-row justify-start items-center px-4 py-4 bg-primary-white rounded-lg gap-3 border border-primary-black/15 transition-all duration-300 ease-in-out focus-within:shadow-[0_2px_10px_1px_rgba(0,0,0,0.05)] focus-within:-translate-y-1">
          {/* icon */}
          <Search />
          {/* input */}
          <input
            type="text"
            name={"search"}
            id="search"
            placeholder={"Cari data ..."}
            className="w-full h-full border-none outline-none text-base placeholder:text-sm font-medium"
          />
        </div>

        {/* header data */}
        <div className="w-full flex flex-row justify-start items-center py-3 px-5 bg-primary-black/10 mt-4 rounded-lg">
          <h3 className="flex-1 text-base font-semibold">No</h3>
          <h3 className="flex-6 text-base font-semibold">No Surat</h3>
          <h3 className="flex-6 text-base font-semibold">Tanggal Kirim</h3>
          <h3 className="flex-6 text-base font-semibold">Perihal</h3>
          <h3 className="flex-6 text-base font-semibold">Tujuan</h3>
          <h3 className="flex-4 text-base font-semibold">Status</h3>
          <h3 className="flex-1 text-base font-semibold">Action</h3>
        </div>

        {/* card data */}
        <div className="w-full flex flex-col justify-start items-start gap-3 mt-3">
          <div className="w-full flex flex-row justify-start items-center py-4 px-5 bg-white rounded-lg shadow-[0_6px_10px_0_rgba(0,0,0,0.05)] hover:bg-primary-black/10 transition-all duration-200 ease-in-out cursor-pointer">
            <h3 className="flex-1 text-sm font-semibold">1</h3>
            <h3 className="flex-6 text-sm font-medium">
              {sliceText(data.nomor_surat, 14)}
            </h3>
            <h3 className="flex-6 text-sm font-medium">
              {formatDateID(data.tanggal_kirim)}
            </h3>
            <h3 className="flex-6 text-sm font-medium">
              {sliceText(data.perihal, 14)}
            </h3>
            <h3 className="flex-6 text-sm font-medium">
              {sliceText(data.tujuan, 14)}
            </h3>
            <h3 className="flex-4 text-sm font-medium">{data.status}</h3>
            <h3 className="flex-1 text-sm font-medium">{data.action}</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuratMasukPage;
