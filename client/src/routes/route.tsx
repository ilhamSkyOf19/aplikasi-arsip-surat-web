import { createBrowserRouter } from "react-router-dom";
import LoginPage from "../pages/LoginPage";
import HomePage from "../pages/HomePage";
import { UserService } from "../services/user.service";
import DashboardLayout from "../layouts/DashboardLayout";
import SuratMasukPage from "../pages/SuratMasukPage";
import InputSuratMasukPage from "../pages/InputSuratMasukPage";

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
        element: <HomePage />,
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
