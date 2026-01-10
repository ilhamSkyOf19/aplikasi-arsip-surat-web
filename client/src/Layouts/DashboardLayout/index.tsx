import { type FC } from "react";
import { Outlet } from "react-router-dom";
import SideBar from "../../components/SideBar";

const DashboardLayout: FC = () => {
  return (
    <div className="w-screen h-screen relative">
      {/* side bar */}
      <SideBar />

      <Outlet />
    </div>
  );
};

export default DashboardLayout;
