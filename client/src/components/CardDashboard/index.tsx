import clsx from "clsx";
import { type FC } from "react";
import { getMonthNow } from "../../utils/utils";

// Props
type Props = {
  label: string;
  value: number;
  icon: string;
  color: string;
  month?: string;
  year?: number;
};

const CardDashboard: FC<Props> = ({
  icon,
  label,
  value,
  color,
  month,
  year,
}) => {
  return (
    <div
      className={clsx(
        "flex-1 h-52 flex flex-row justify-start items-center rounded-2xl px-12 shadow-[0_4px_10px_2px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-transform duration-300 ease-in-out gap-6 py-8",
        color ? color : "bg-primary-white"
      )}
    >
      <div className="flex-1 h-full flex flex-col justify-center items-start gap-2">
        <div className="w-full flex flex-row justify-between items-center">
          <div className="w-full flex flex-col justify-start items-start">
            {/* title */}
            <span className="text-3xl text-primary-white font-semibold capitalize">
              {label}
            </span>

            {/* sub title */}
            <span className="text-sm text-primary-white font-medium capitalize">
              Bulan {month ?? getMonthNow} {year ?? new Date().getFullYear()}
            </span>
          </div>
          {/* icon */}
          <img src={icon} className="w-12" />
        </div>

        {/* line */}
        <div className="h-0.5 rounded-full w-full bg-primary-white" />

        {/* total */}
        <div className="w-full flex flex-row justify-start items-start gap-3">
          <span className="text-xl text-primary-white font-semibold capitalize">
            total surat :
          </span>
          <span className="text-5xl text-primary-white font-semibold">
            {value}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CardDashboard;
