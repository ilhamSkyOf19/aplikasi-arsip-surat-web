import { useState, type FC, type ReactNode } from "react";
import HeaderPage from "../../components/HeaderPage";
import dashboard from "../../assets/screenshot/dashboard.png";
import {
  File,
  LayoutDashboard,
  ListCollapse,
  Pencil,
  Plus,
  TextAlignStart,
} from "lucide-react";
import suratMasukPage from "../../assets/screenshot/surat-masuk.png";
import modalDetailSuratMasuk from "../../assets/screenshot/modal-detail-surat-masuk.png";
import clsx from "clsx";
import tambahSurat from "../../assets/screenshot/tambah-surat.png";
import updateSurat from "../../assets/screenshot/update-surat.png";

const PandunganPage: FC = () => {
  // state active section
  const [activeSection, setActiveSection] = useState<string>("dashboard");

  return (
    <main className="w-full flex flex-col justify-start items-start relative pb-32 font-medium text-primary-black/95">
      {/* header */}
      <HeaderPage
        title="Panduan Aplikasi"
        subTitle="Panduan penggunaan aplikasi arsip surat"
      />

      {/* content */}
      <div className="w-full flex flex-row justify-between items-start gap-14 mt-8">
        {/* panduan */}
        <div className="flex-4 flex flex-col justify-start items-start gap-32">
          {/* dashboard */}
          <section
            id="dashboard"
            className="w-full flex flex-col justify-start items-start"
          >
            <Title
              label="Halaman Dashboard"
              icon={<LayoutDashboard size={40} />}
            />

            <div className="w-full flex flex-col justify-start items-start gap-2 mt-4">
              {/* deskripsi */}
              <p className="text-base">
                Halaman Dashboard merupakan halaman utama aplikasi yang
                menampilkan ringkasan informasi, meliputi:
              </p>

              {/* list */}
              <ul className="mt-2 list-disc list-inside ml-4 space-y-2">
                <li className="text-base">Tanggal hari ini</li>
                <li className="text-base">Jumlah Surat Masuk</li>
                <li className="text-base">Jumlah Surat Keluar</li>
                <li className="text-base">Filter berdasarkan Bulan</li>
                <li className="text-base">Filter berdasarkan Tahun</li>
              </ul>

              <p className="mt-2 text-base">
                Informasi ini membantu pengguna untuk melihat kondisi arsip
                surat secara cepat dan ringkas.
              </p>

              {/* img */}
              <div className="w-[90%] h-auto p-6t bg-white shadow-[0_2px_10px_1px_rgba(0,0,0,0.05)] rounded-xl mt-4 p-6">
                <img
                  src={dashboard}
                  alt="gambar halaman dashboard"
                  className="rounded-xl"
                />
              </div>
            </div>
          </section>

          {/* halaman surat */}
          <section
            id="surat"
            className="w-full flex flex-col justify-start items-start"
          >
            <Title label="Halaman Surat" icon={<File size={40} />} />

            <div className="w-full flex flex-col justify-start items-start gap-2 mt-4">
              {/* deskripsi */}
              <p className="text-base">
                Halaman Surat digunakan untuk mengelola dan memantau data surat
                masuk maupun surat keluar.
              </p>
              <p className="text-base">Fitur yang tersedia:</p>

              {/* list */}
              <ul className="mt-2 list-disc list-inside ml-4 space-y-2 text-base">
                <li>
                  Pencarian data
                  <ul className="list-disc list-inside ml-6 mt-1 space-y-1">
                    <li>Nomor Surat</li>
                    <li>Perihal</li>
                    <li>Pengirim / Penerima</li>
                  </ul>
                </li>

                <li>
                  Filter data
                  <ul className="list-disc list-inside ml-6 mt-1 space-y-1">
                    <li>Rentang tanggal (dari – sampai)</li>
                  </ul>
                </li>

                <li>
                  Tombol tambah data
                  <ul className="list-disc list-inside ml-6 mt-1 space-y-1">
                    <li>Menambahkan data surat baru</li>
                  </ul>
                </li>

                <li>
                  Informasi yang ditampilkan
                  <ul className="list-disc list-inside ml-6 mt-1 space-y-1">
                    <li>Nomor Surat</li>
                    <li>Tanggal Masuk</li>
                    <li>Perihal</li>
                    <li>Pengirim / Penerima</li>
                  </ul>
                </li>

                <li>
                  Status surat
                  <ul className="list-disc list-inside ml-6 mt-1 space-y-1">
                    <li>Baru</li>
                    <li>Selesai</li>
                  </ul>
                </li>

                <li>
                  Aksi data
                  <ul className="list-disc list-inside ml-6 mt-1 space-y-1">
                    <li>Ubah</li>
                    <li>Hapus</li>
                  </ul>
                </li>

                <li>
                  Navigasi halaman data
                  <ul className="list-disc list-inside ml-6 mt-1 space-y-1">
                    <li>Pagination / nomor halaman</li>
                  </ul>
                </li>
              </ul>

              {/* img */}
              <div className="w-[90%] h-auto p-6t bg-white shadow-[0_2px_10px_1px_rgba(0,0,0,0.05)] rounded-xl mt-4 p-6">
                <img
                  src={suratMasukPage}
                  alt="gambar halaman surat masuk"
                  className="rounded-xl"
                />
              </div>
            </div>
          </section>

          <section
            id="detail-surat"
            className="flex flex-col justify-start items-start gap-2"
          >
            <Title icon={<ListCollapse size={40} />} label="Detail Surat" />

            <p className="mt-2 text-base text-muted-foreground">
              Saat data surat diklik, sistem akan menampilkan jendela detail
              (modal) yang berisi informasi surat secara lebih lengkap.
            </p>

            <ul className="mt-2 list-disc list-inside ml-4 space-y-1 text-base">
              <li>Menampilkan informasi detail surat</li>
              <li>
                Tersedia tombol aksi:
                <ul className="list-disc list-inside ml-6 mt-1 space-y-1 ">
                  <li>Edit data surat</li>
                  <li>Unduh (Download) file surat</li>
                  <li>Hapus data surat</li>
                </ul>
              </li>
            </ul>
            {/* img */}
            <div className="w-[90%] h-auto p-6t bg-white shadow-[0_2px_10px_1px_rgba(0,0,0,0.05)] rounded-xl mt-4 p-6">
              <img
                src={modalDetailSuratMasuk}
                alt="gambar modal detail surat masuk"
                className="rounded-xl"
              />
            </div>
          </section>

          {/* tambah surat  */}
          <section
            id="tambah-surat"
            className="w-full flex flex-col justify-start items-start"
          >
            <Title label="Halaman Tambah Surat" icon={<Plus size={40} />} />

            {/* content */}
            <div className="mt-4 flex flex-col justify-start items-start gap-2">
              <p className="mt-2 text-base">
                Halaman Tambah Surat digunakan untuk menambahkan data surat baru
                ke dalam sistem.
              </p>

              <ul className="mt-2 list-disc list-inside ml-4 space-y-2 text-base">
                <li>
                  Input data surat
                  <ul className="list-disc list-inside ml-6 mt-1 space-y-1">
                    <li>Input teks</li>
                    <li>Input tanggal</li>
                  </ul>
                </li>

                <li>
                  Input file dokumen
                  <ul className="list-disc list-inside ml-6 mt-1 space-y-1">
                    <li>Maksimal 5 dokumen</li>
                    <li>Ukuran maksimal 4 MB per dokumen</li>
                  </ul>
                </li>

                <li>
                  Aksi halaman
                  <ul className="list-disc list-inside ml-6 mt-1 space-y-1">
                    <li>Tombol Submit untuk menyimpan data</li>
                    <li>Tombol Kembali ke halaman sebelumnya</li>
                  </ul>
                </li>
              </ul>

              {/* img */}
              <div className="w-[90%] h-auto p-6t bg-white shadow-[0_2px_10px_1px_rgba(0,0,0,0.05)] rounded-xl mt-4 p-6">
                <img
                  src={tambahSurat}
                  alt="gambar halaman surat masuk"
                  className="rounded-xl"
                />
              </div>
            </div>
          </section>

          {/* update surat */}
          <section
            id="update-surat"
            className="flex flex-col justify-start items-start gap-2"
          >
            <Title label="Halaman Update Surat" icon={<Pencil size={40} />} />

            <p className="mt-2 text-sm text-muted-foreground">
              Halaman Update Surat digunakan untuk memperbarui data surat yang
              sudah tersimpan. Seluruh input akan otomatis terisi dengan data
              sebelumnya dan dapat diubah sesuai kebutuhan.
            </p>

            <ul className="mt-2 list-disc list-inside ml-4 space-y-2 text-base">
              <li>
                Input data surat
                <ul className="list-disc list-inside ml-6 mt-1 space-y-1">
                  <li>Input teks (terisi otomatis dari data lama)</li>
                  <li>Input tanggal (terisi otomatis dari data lama)</li>
                </ul>
              </li>

              <li>
                Input file dokumen
                <ul className="list-disc list-inside ml-6 mt-1 space-y-1">
                  <li>Mendukung pembaruan file dokumen</li>
                  <li>Maksimal 5 dokumen</li>
                  <li>Ukuran maksimal 4 MB per dokumen</li>
                </ul>
              </li>

              <li>
                Aksi halaman
                <ul className="list-disc list-inside ml-6 mt-1 space-y-1">
                  <li>Tombol Simpan untuk memperbarui data</li>
                  <li>Tombol Kembali ke halaman sebelumnya</li>
                </ul>
              </li>
            </ul>

            <p className="text-red-600 mt-4">
              Peringatan: Dokumen lama akan otomatis tergantikan seluruhnya
              dengan dokumen baru yang diunggah.
            </p>

            {/* img */}
            <div className="w-[90%] h-auto p-6t bg-white shadow-[0_2px_10px_1px_rgba(0,0,0,0.05)] rounded-xl mt-4 p-6">
              <img
                src={updateSurat}
                alt="gambar halaman surat masuk"
                className="rounded-xl"
              />
            </div>
          </section>
        </div>

        <div className="flex-1" />

        <div className="fixed w-60 h-[60vh] flex flex-col justify-start items-start right-0">
          {/* title */}
          <div className="w-full flex flex-row justify-start items-center gap-3">
            {/* icon */}
            <TextAlignStart size={30} />

            {/* label */}
            <h2 className="text-lg font-medium">Di halaman ini</h2>
          </div>

          {/* list */}
          <div className="w-full flex flex-col justify-start items-start mt-6 border-l h-screen gap-4">
            <ButtonNavigasi
              id="dashboard"
              label="Dashboard"
              handleClick={() => setActiveSection("dashboard")}
              active={activeSection === "dashboard"}
            />
            <ButtonNavigasi
              id="surat"
              label="Surat"
              handleClick={() => setActiveSection("surat")}
              active={activeSection === "surat"}
            />
            <ButtonNavigasi
              id="detail-surat"
              label="Detail Surat"
              handleClick={() => setActiveSection("detail-surat")}
              active={activeSection === "detail-surat"}
            />
            <ButtonNavigasi
              id="tambah-surat"
              label="Tambah Surat"
              handleClick={() => setActiveSection("tambah-surat")}
              active={activeSection === "tambah-surat"}
            />
            <ButtonNavigasi
              id="update-surat"
              label="Update Surat"
              handleClick={() => setActiveSection("update-surat")}
              active={activeSection === "update-surat"}
            />
          </div>
        </div>
      </div>
    </main>
  );
};

// title
type TitleProps = {
  icon: ReactNode;
  label: string;
};
const Title: FC<TitleProps> = ({ icon, label }) => {
  return (
    <div className="w-full flex flex-row justify-start items-center gap-4 border-b border-primary-black/50">
      {/* icon */}
      {icon}
      {/* label */}
      <h2 className="text-2xl font-semibold py-2">{label}</h2>
    </div>
  );
};

// button navigasi
type ButtonNavigasiProps = {
  id: string;
  label: string;
  handleClick: () => void;
  active: boolean;
};
const ButtonNavigasi: FC<ButtonNavigasiProps> = ({
  id,
  label,
  handleClick,
  active,
}) => {
  return (
    <a
      href={`#${id}`}
      onClick={() => handleClick()}
      className={clsx(
        "text-base text-primary-black/80 hover:text-primary-black hover:underline transition-all duration-200 ease-in-out  pl-4 relative before:content-[''] before:absolute before:left-0 before:h-full before:w-0.5 before:bg-primary-brown before:scale-y-0 before:origin-center before:transition-all before:duration-200 before:ease-in-out",
        active && "text-primary-black underline before:scale-y-100"
      )}
    >
      {label}
    </a>
  );
};
export default PandunganPage;
