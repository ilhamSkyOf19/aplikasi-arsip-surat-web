import {
  useEffect,
  useRef,
  useState,
  type FC,
  type ReactNode,
  type RefObject,
} from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import Swal from "sweetalert2";
import HeaderPage from "../../components/HeaderPage";
import mailOut from "../../assets/icons/mail-out.png";
import mailIn from "../../assets/icons/mail.png";
import CardDashboard from "../../components/CardDashboard";
import { ChevronDown } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { InformationService } from "../../services/information.service";
import { useClickOutside } from "../../hooks/useClickOutSide";
import lamp from "../../assets/icons/light-bulb.webp";
import clsx from "clsx";
import logo from "../../assets//logo/Lambang_Polda_Lampung.webp";

// month list
const monthList: { label: string; value: number }[] = [
  {
    label: "Januari",
    value: 1,
  },
  {
    label: "Februari",
    value: 2,
  },
  {
    label: "Maret",
    value: 3,
  },
  {
    label: "April",
    value: 4,
  },
  {
    label: "Mei",
    value: 5,
  },
  {
    label: "Juni",
    value: 6,
  },
  {
    label: "Juli",
    value: 7,
  },
  {
    label: "Agustus",
    value: 8,
  },
  {
    label: "September",
    value: 9,
  },
  {
    label: "Oktober",
    value: 10,
  },
  {
    label: "November",
    value: 11,
  },
  {
    label: "Desember",
    value: 12,
  },
];

// year list
const yearList: number[] = [
  2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033, 2034, 2035,
];

const HomePage: FC = () => {
  // get location
  const location = useLocation();

  // search params
  const [searchParams, setSearchParams] = useSearchParams();

  // get value from url
  const monthParam = searchParams.get("month");
  const yearParam = searchParams.get("year");

  // month
  const month =
    monthParam !== null && !isNaN(Number(monthParam))
      ? Number(monthParam)
      : undefined;

  // month
  const year =
    yearParam !== null && !isNaN(Number(yearParam))
      ? Number(yearParam)
      : undefined;

  // handle change
  const handleFilter = (
    newValues: Partial<{ month: number; year: number }>
  ) => {
    setSearchParams((prev) => {
      // month
      if (newValues.month !== undefined) {
        if (newValues.month === 0) {
          prev.delete("month"); // reset
        } else {
          prev.set("month", newValues.month.toString());
        }
      }

      // year
      if (newValues.year !== undefined) {
        if (newValues.year === 0) {
          prev.delete("year"); // reset
        } else {
          prev.set("year", newValues.year.toString());
        }
      }

      return prev;
    });
  };

  // get query
  const { data, isLoading } = useQuery({
    queryKey: ["informationData", month, year],
    queryFn: () => InformationService.totalSurat({ month, year }),
  });

  // show alert
  useEffect(() => {
    if (location.state?.loginSuccess) {
      Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: "Login berhasil",
        showConfirmButton: false,
        timer: 1800,
        timerProgressBar: true,
      });

      window.history.replaceState({}, document.title);
    }
  }, []);

  // state modal filter bulan
  const [isModalFilterMonth, setIsModalFilterMonth] = useState<boolean>(false);
  const [isModalFilterYear, setIsModalFilterYear] = useState<boolean>(false);

  // ref modal filter
  const refFilterMonth = useRef<HTMLDivElement>(null);
  const refFilterYear = useRef<HTMLDivElement>(null);
  const refButtonMonth = useRef<HTMLButtonElement>(null);
  const refButtonYear = useRef<HTMLButtonElement>(null);

  // handle out side modal month
  useClickOutside({
    refs: [refFilterMonth, refButtonMonth],
    onOutsideClick: () => setIsModalFilterMonth(false),
  });

  // handle out side modal year
  useClickOutside({
    refs: [refFilterYear, refButtonYear],
    onOutsideClick: () => setIsModalFilterYear(false),
  });

  return (
    <main className="w-full flex flex-col justify-start items-start pb-32">
      {/* header */}
      <HeaderPage
        title="Dashboard Aplikasi Arsip Surat"
        subTitle="Kepolisian Resor Metro Lampung"
        tanggal={true}
      />

      {/* filter */}
      <div className="w-full flex flex-col justify-start items-start gap-2.5 mt-12">
        <h3 className="text-base font-medium capitalize">Filter Waktu</h3>
        <div className="w-full flex flex-row justify-start items-center gap-6 relative">
          {/* filter month */}
          <ButtonFilter
            refButton={refButtonMonth}
            handleClick={() => setIsModalFilterMonth((prev) => !prev)}
            icon={<ChevronDown size={20} />}
            active={isModalFilterMonth}
            label={
              monthList.find((item) => item.value === month)?.label ??
              "Pilih Bulan"
            }
          />

          {/* filter year */}
          <ButtonFilter
            refButton={refButtonYear}
            active={isModalFilterYear}
            handleClick={() => setIsModalFilterYear((prev) => !prev)}
            icon={<ChevronDown size={20} />}
            label={
              yearList.find((item) => item === year)?.toString() ??
              "Pilih Tahun"
            }
          />

          {/* modal filter */}
          <div
            ref={refFilterMonth}
            className={clsx(
              "w-50 h-64 bg-primary-white shadow-[0_0_10px_1px_rgba(0,0,0,0.05)] rounded-md absolute top-[110%] z-20 flex flex-col justify-start items-center overflow-hidden overflow-y-auto scrollbar-hidden transition-all duration-300 ease-in-out",
              isModalFilterMonth ? "max-h-64" : "max-h-0 shadow-none"
            )}
          >
            {
              // month list
              monthList.map((item, index) => (
                <ModalFilter
                  active={item.value === month}
                  key={index}
                  label={item.label}
                  handleClick={() => {
                    handleFilter({ month: item.value }),
                      setIsModalFilterMonth(false);
                  }}
                />
              ))
            }
          </div>

          {/* modal year */}
          <div
            ref={refFilterYear}
            className={clsx(
              "w-50 h-64 bg-primary-white shadow-[0_0_10px_1px_rgba(0,0,0,0.05)] rounded-md absolute top-[110%] z-20 flex flex-col justify-start items-center overflow-hidden overflow-y-auto scrollbar-hidden transition-all duration-300 ease-in-out left-34",
              isModalFilterYear ? "max-h-64" : "max-h-0 shadow-none"
            )}
          >
            {
              // month list
              yearList.map((item, index) => (
                <ModalFilter
                  active={item === year}
                  key={index}
                  label={item.toString()}
                  handleClick={() => {
                    handleFilter({ year: item }), setIsModalFilterYear(false);
                  }}
                />
              ))
            }
          </div>
        </div>
      </div>

      {/* information */}
      <div className="w-full flex flex-row justify-evenly items-center mt-8 gap-8">
        {/* card surat masuk */}
        <CardDashboard
          color="bg-primary-blue"
          icon={mailIn}
          label="surat masuk"
          month={monthList.find((item) => item.value === month)?.label}
          year={year}
          value={isLoading ? 0 : data?.data?.totalSuratMasuk || 0}
        />

        {/* card surat keluar */}
        <CardDashboard
          color="bg-primary-green"
          icon={mailOut}
          label="surat keluar"
          month={monthList.find((item) => item.value === month)?.label}
          year={year}
          value={isLoading ? 0 : data?.data?.totalSuratKeluar || 0}
        />
      </div>

      {/* deskripsi */}
      <div className="w-full flex flex-row justify-start items-start rounded-2xl  bg-white shadow-[0_4px_10px_2px_rgba(0,0,0,0.05)] mt-12 pt-4 pb-8 px-6">
        <div className="flex-3 flex flex-col justify-start items-start">
          <div className="w-full flex flex-row justify-start items-center gap-2">
            <h3 className="flex font-semibold text-2xl">Tentang Aplikasi</h3>
            <img src={lamp} alt="lamp" className="w-10" />
          </div>

          {/* deskripsi */}
          <div className="w-full flex flex-col justify-start items-start gap-2 mt-2">
            <p className="first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-1 text-base">
              <span className="text-primary-brown">A</span>
              <span className="bg-primary-brown text-white px-1">
                plikasi Arsip Surat Masuk dan Surat Keluar
              </span>{" "}
              merupakan sebuah sistem informasi berbasis web yang dirancang
              untuk membantu{" "}
              <span className="bg-primary-brown text-white px-1">
                Instansi Polres Metro Lampung
              </span>{" "}
              dalam mengelola, menyimpan, dan memantau data surat secara
              terstruktur dan efisien. Aplikasi ini menggantikan proses
              pencatatan manual yang rawan kesalahan, kehilangan data, serta
              memastikan keamanan data surat melalui fitur{" "}
              <span className="bg-primary-brown text-white px-1">
                enkripsi dan dekripsi dokumen
              </span>
              , sehingga hanya pengguna yang berwenang yang dapat mengakses isi
              surat secara aman.
            </p>
            <p className="text-base">
              Dengan aplikasi ini, seluruh data surat masuk dan surat keluar
              dapat terdokumentasi secara{" "}
              <span className="bg-primary-brown text-white px-1">digital</span>,{" "}
              <span className="bg-primary-brown text-white px-1">aman</span>,
              dan mudah diakses kapan saja sesuai dengan kebutuhan pengguna.
            </p>
          </div>

          <div className="w-full flex flex-row justify-start items-center mt-5 gap-4">
            {/* button surat masuk */}
            <ButtonLink
              color="bg-primary-blue"
              label="surat masuk"
              link="/surat-masuk"
            />

            {/* button surat keluar */}
            <ButtonLink
              color="bg-primary-green"
              label="surat keluar"
              link="/surat-keluar"
            />

            {/* button panduan */}
            <ButtonLink color="bg-gray-400" label="panduan" link="/panduan" />
          </div>
        </div>

        {/* logo */}
        <div className="flex-1 h-full flex flex-col justify-center items-center overflow-hidden">
          <img src={logo} alt="logo polisi" className="w-38" />
        </div>
      </div>
    </main>
  );
};

// modal filter
type ModalFilterProps = {
  label: string;
  handleClick: () => void;
  active: boolean;
};

const ModalFilter: FC<ModalFilterProps> = ({ label, handleClick, active }) => {
  return (
    <button
      onClick={() => handleClick()}
      type="button"
      className={clsx(
        "px-4 py-3 font-medium text-sm hover:bg-primary-black/10 w-full transition-all duration-200 ease-in-out",
        active && "bg-primary-black/10"
      )}
    >
      {label}
    </button>
  );
};

// button filter
type ButtonFilterProps = {
  refButton: RefObject<HTMLButtonElement | null>;
  label: string;
  icon: ReactNode;
  handleClick: () => void;
  active: boolean;
};
const ButtonFilter: FC<ButtonFilterProps> = ({
  icon,
  label,
  refButton,
  handleClick,
  active,
}) => {
  return (
    <button
      ref={refButton}
      onClick={() => handleClick()}
      type="button"
      className={clsx(
        "py-3 px-5.5 bg-primary-white shadow-[0_4px_8px_2px_rgba(0,0,0,0.05)] rounded-md flex flex-row justify-between items-center gap-1 border transition-all duration-200 ease-in-out",
        active && "-translate-y-1"
      )}
    >
      {/* label */}
      <span className="text-sm capitalize font-medium">{label}</span>

      {/* arrow down */}
      {icon}
    </button>
  );
};

// button
type ButtonLinkProps = {
  link: string;
  color: string;
  label: string;
};
const ButtonLink: FC<ButtonLinkProps> = ({ color, label, link }) => {
  return (
    <Link
      to={link}
      className={clsx(
        "py-2 px-4 text-white font-medium rounded-md text-sm capitalize hover:-translate-y-1 transition-all duration-300 ease-in-out shadow-[0_4px_10px_1px_rgba(0,0,0,0.1)] hover:shadow-[0_4px_10px_1px_rgba(0,0,0,0.2)]",
        color
      )}
    >
      {label}
    </Link>
  );
};

export default HomePage;
