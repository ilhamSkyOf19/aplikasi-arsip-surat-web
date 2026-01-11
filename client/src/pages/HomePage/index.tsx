import { useEffect, type FC } from "react";
import { useLocation } from "react-router-dom";
import Swal from "sweetalert2";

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
    <div className="w-full h-full flex flex-row justify-between items-center">
      <p className="flex-1">home</p>
      <div className="flex-1 h-12 bg-black"></div>
      <p className="flex-1">home</p>
    </div>
  );
};

export default HomePage;
