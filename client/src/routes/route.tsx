import { createBrowserRouter } from "react-router-dom";
import LoginPage from "../pages/LoginPage";

const route = createBrowserRouter([
  {
    path: "/",
    element: <LoginPage />,
  },
]);

// export
export default route;
