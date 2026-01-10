import { type FC } from "react";
import { Outlet } from "react-router-dom";

const DashboardLayout: FC = () => {
  return (
    <div className="w-screen h-screen ">
      <Outlet />
    </div>
  );
};

export default DashboardLayout;
