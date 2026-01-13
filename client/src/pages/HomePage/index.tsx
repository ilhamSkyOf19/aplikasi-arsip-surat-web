import { useEffect, type FC } from "react";
import { useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import HeaderPage from "../../components/HeaderPage";
import mailOut from "../../assets/icons/mail-out.png";
import mailIn from "../../assets/icons/mail.png";
import CardDashboard from "../../components/CardDashboard";

const HomePage: FC = () => {
  // get location
  const location = useLocation();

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

  return (
    <main className="w-full h-full flex flex-col justify-start items-start">
      {/* header */}
      <HeaderPage
        title="Dashboard Aplikasi Arsip Surat"
        subTitle="Kepolisian Resor Metro Lampung"
      />

      {/* information */}
      <div className="w-full flex flex-row justify-evenly items-center mt-20 gap-8">
        {/* card surat masuk */}
        <CardDashboard
          color="bg-primary-blue"
          icon={mailIn}
          label="surat masuk"
          value="234"
        />

        {/* card surat keluar */}
        <CardDashboard
          color="bg-primary-green"
          icon={mailOut}
          label="surat keluar"
          value="234"
        />
      </div>

      {/* deskripsi */}
      <div className="w-full flex flex-col justify-start items-start rounded-2xl h-70 bg-white shadow-[0_4px_10px_2px_rgba(0,0,0,0.05)] mt-12"></div>
    </main>
  );
};

export default HomePage;
