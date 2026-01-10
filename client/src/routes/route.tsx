import { createBrowserRouter } from "react-router-dom";
import LoginPage from "../pages/LoginPage";
import HomePage from "../pages/HomePage";
import { UserService } from "../services/user.service";
import DashboardLayout from "../Layouts/DashboardLayout";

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
    ],
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
]);

// export
export default route;
