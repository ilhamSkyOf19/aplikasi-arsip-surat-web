import { createBrowserRouter } from "react-router-dom";
import LoginPage from "../pages/LoginPage";
import HomePage from "../pages/HomePage";
import { UserService } from "../services/user.service";
import DashboardLayout from "../layouts/DashboardLayout";
import SuratMasukPage from "../pages/SuratMasukPage";
import InputSuratMasukPage from "../pages/InputSuratMasukPage";
import SuratKeluarPage from "../pages/SuratKeluarPage";
import InputSuratKeluarPage from "../pages/InputSuratKeluarPage";
import PandunganPage from "../pages/PanduanPage";

const route = createBrowserRouter([
  {
    path: "/",
    loader: async () => {
      return await UserService.checkUser();
    },
    element: <DashboardLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "/surat-masuk",
        element: <SuratMasukPage />,
      },
      {
        path: "/surat-masuk/tambah",
        element: <InputSuratMasukPage />,
      },
      {
        path: "/surat-masuk/update/:id",
        element: <InputSuratMasukPage />,
      },
      {
        path: "/surat-keluar",
        element: <SuratKeluarPage />,
      },
      {
        path: "/surat-keluar/tambah",
        element: <InputSuratKeluarPage />,
      },
      {
        path: "/surat-keluar/update/:id",
        element: <InputSuratKeluarPage />,
      },
      {
        path: "/panduan",
        element: <PandunganPage />,
      },
    ],
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
]);

// export
export default route;
