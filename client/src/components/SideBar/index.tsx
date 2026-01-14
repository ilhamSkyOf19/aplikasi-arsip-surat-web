import { useState, type FC } from "react";
import logo from "../../assets/logo/Lambang_Polda_Lampung.webp";
import {
  FileInput,
  FileOutput,
  Info,
  LayoutDashboard,
  LogOut,
  Menu,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import clsx from "clsx";
import { useMutation } from "@tanstack/react-query";
import { UserService } from "../../services/user.service";

// navigation
const navigationList: { label: string; link: string }[] = [
  {
    label: "dashboard",
    link: "/",
  },
  {
    label: "surat masuk",
    link: "/surat-masuk",
  },
  {
    label: "surat keluar",
    link: "/surat-keluar",
  },
  {
    label: "panduan",
    link: "/panduan",
  },
];

type Props = {
  handleSideBarSmall: () => void;
};

const SideBar: FC<Props> = ({ handleSideBarSmall }) => {
  // state close side bar
  const [isCloseSideBar, setIsCloseSideBar] = useState<boolean>(false);
  const [isDisplayElement, setIsDisplayElement] = useState<boolean>(true);

  // handle close sidebar
  const handleCloseSideBar = () => {
    handleSideBarSmall();
    setIsCloseSideBar((prev) => {
      if (prev) {
        setTimeout(() => setIsDisplayElement(true), 300);
      } else {
        setIsDisplayElement(false);
      }

      return !prev; // toggle state
    });
  };

  // get pathname
  const pathname = useLocation().pathname;

  // use mutation
  const { mutateAsync } = useMutation({
    mutationFn: async () => UserService.logout(),
    onSuccess: () => {
      window.location.href = "/login";
    },
    onError: () => {
      window.location.href = "/login";
    },
  });

  return (
    <div
      className={clsx(
        "h-screen fixed left-0 bg-primary-dark-brown z-50 flex flex-col justify-start items-start pt-6 transition-all duration-300 ease-in-out",
        isCloseSideBar ? "w-20" : "w-70"
      )}
    >
      {/* logo */}
      <div
        className={clsx(
          "w-full flex flex-row items-center px-4 relative pb-4 before:content-[''] before:absolute before:left-4 before:right-4 before:bottom-0 before:h-px before:bg-primary-white/10 h-12",
          isCloseSideBar ? "justify-center" : "justify-end"
        )}
      >
        <div
          className={clsx(
            "w-full flex flex-row justify-start items-center gap-2",
            isDisplayElement ? "animate-fade-in" : "hidden"
          )}
        >
          {/* logo */}
          <img src={logo} alt="logo polisi" className="w-10 mb-2" />

          {/* heading */}
          <h2 className="text-primary-white font-medium">
            Aplikasi Arsip Surat
          </h2>
        </div>

        {/* button bar */}
        <button
          type="button"
          onClick={() => handleCloseSideBar()}
          className="h-full px-1.5"
        >
          <Menu className="text-primary-white" />
        </button>
      </div>

      {/* navigation */}
      <div className="mt-8 w-full flex flex-col justify-start items-start">
        {/* button navigation */}
        {navigationList.map((item, index) => (
          <ButtonNavigation
            closeSideBar={isCloseSideBar}
            displayElement={isDisplayElement}
            key={index}
            label={item.label}
            link={item.link}
            line={index === navigationList.length - 2}
            active={
              item.link === "/"
                ? pathname === "/"
                : pathname.startsWith(item.link) && pathname !== "/"
            }
          />
        ))}

        {/* button logout */}
        <button
          type="button"
          onClick={() => mutateAsync()}
          className={clsx(
            "w-full flex flex-row items-center gap-4 py-6 px-7 transition-all duration-200 ease-in-out hover:bg-primary-brown",
            isCloseSideBar ? "justify-start" : " justify-start"
          )}
        >
          <LogOut size={24} className="text-primary-white" />

          {/* label */}
          <span
            className={clsx(
              "text-primary-white text-base uppercase",
              isCloseSideBar
                ? "hidden"
                : isDisplayElement
                ? "animate-fade-in"
                : "hidden"
            )}
          >
            Logout
          </span>
        </button>
      </div>
    </div>
  );
};

// button navigatin
type ButtonNavigationProps = {
  label: string;
  link: string;
  active: boolean;
  closeSideBar: boolean;
  displayElement: boolean;
  line: boolean;
};

const ButtonNavigation: FC<ButtonNavigationProps> = ({
  label,
  link,
  active,
  closeSideBar,
  displayElement,
  line,
}) => {
  return (
    <Link
      to={link}
      className={clsx(
        "w-full flex flex-row items-center gap-4 py-6 px-7 transition-all duration-200 ease-in-out",
        active ? "bg-primary-brown" : "hover:bg-primary-brown",
        closeSideBar ? "justify-start" : " justify-start",
        line && "border-b border-primary-white/20"
      )}
    >
      {/* icon */}
      {label === "dashboard" && (
        <LayoutDashboard size={24} className="text-primary-white" />
      )}
      {label === "surat masuk" && (
        <FileInput size={24} className="text-primary-white" />
      )}
      {label === "surat keluar" && (
        <FileOutput size={24} className="text-primary-white" />
      )}
      {label === "panduan" && <Info size={24} className="text-primary-white" />}

      {/* label */}
      <span
        className={clsx(
          "text-primary-white text-base uppercase",
          closeSideBar
            ? "hidden"
            : displayElement
            ? "animate-fade-in"
            : "hidden"
        )}
      >
        {label}
      </span>
    </Link>
  );
};

export default SideBar;
