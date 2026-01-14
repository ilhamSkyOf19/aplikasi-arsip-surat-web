import { useState, type FC } from "react";
import { Outlet } from "react-router-dom";
import SideBar from "../../components/SideBar";
import clsx from "clsx";

const DashboardLayout: FC = () => {
  // state sidebar
  const [isSideBarSmal, setIsSideBarSmal] = useState<boolean>(false);

  // handle side bar smal
  const handelSideBarSmall = () => {
    setIsSideBarSmal((prev) => !prev);
  };

  return (
    <div className="w-screen h-screen relative ">
      {/* side bar */}
      <SideBar handleSideBarSmall={handelSideBarSmall} />

      <div
        className={clsx(
          "w-full h-full flex flex-col justify-start items-start transition-all duration-300 ease-in-out pt-6 pr-6 relative overflow-y-scroll scrollbar-hidden scroll-smooth",
          isSideBarSmal ? "pl-26" : "pl-76"
        )}
      >
        <Outlet />

        {/* copyright */}
        <footer
          className={clsx(
            "fixed w-full h-8 border-t bg-primary-white border-primary-black/15 bottom-0 transition-all duration-300 ease-in-out px-3 flex flex-row justify-start items-center",
            isSideBarSmal ? "left-20" : "left-70"
          )}
        >
          <p className="text-xs">
            Copyright &copy; 2026 Polres Metro. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default DashboardLayout;
