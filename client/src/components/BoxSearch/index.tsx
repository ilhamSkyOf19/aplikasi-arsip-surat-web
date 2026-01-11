import clsx from "clsx";
import { Calendar, ChevronDown, Search } from "lucide-react";
import { useEffect, useRef, useState, type FC, type RefObject } from "react";
import { formatDateNumber, getTodayLocal } from "../../utils/utils";

// time
const timeList: string[] = ["today", "yesterday", "this month"];

const BoxSearch: FC = () => {
  // state modal filter
  const [isModalFilterDate, setIsModalFilterDate] = useState<boolean>(false);
  // state date
  const [isDateFilter, setIsDateFilter] = useState<{
    from: string;
    to: string;
  }>({
    from: getTodayLocal(),
    to: getTodayLocal(),
  });

  // state filter time
  const [isTime, setIsTime] = useState<string>("today");

  // handle close modal filter
  const handleOpenModalFilterDate = () => {
    setIsModalFilterDate((prev) => !prev);
  };

  // ref input
  const refInputDateFrom = useRef<HTMLInputElement>(null);
  const refInputDateTo = useRef<HTMLInputElement>(null);

  // ref modal filter any date
  const refFilterAnyDate = useRef<HTMLDivElement>(null);
  const refButtonAnyDate = useRef<HTMLButtonElement>(null);

  // handle set date from
  const handleSetDate = (type: "from" | "to", value: string) =>
    setIsDateFilter((prev) => ({
      ...prev,
      [type]: value,
    }));

  // handle reset filter
  const handleResetFilter = () => {
    // set is date
    setIsDateFilter({
      from: getTodayLocal(),
      to: getTodayLocal(),
    });

    // set is time
    setIsTime("today");

    // close modal
    setIsModalFilterDate(false);
  };

  // handle apply filter
  const handleApplyFilter = () => {
    setIsModalFilterDate(false);
  };

  // handle any date out side
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        refFilterAnyDate.current &&
        !refFilterAnyDate.current.contains(event.target as Node) &&
        refButtonAnyDate.current &&
        !refButtonAnyDate.current.contains(event.target as Node)
      ) {
        setIsModalFilterDate(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="w-full h-12 flex flex-row justify-between items-center gap-4">
      {/* search */}
      <div className="flex-1 h-full flex flex-row justify-start items-center px-4 bg-primary-white rounded-lg gap-3 border border-primary-black/15 transition-all duration-300 ease-in-out focus-within:shadow-[0_2px_10px_1px_rgba(0,0,0,0.05)] focus-within:-translate-y-1">
        {/* icon */}
        <Search />
        {/* input */}
        <input
          type="text"
          name={"search"}
          id="search"
          placeholder={"Cari data ..."}
          className="w-full h-full border-none outline-none text-base placeholder:text-sm font-medium"
        />
      </div>

      {/* filter */}
      <div className="flex-1 h-full flex flex-row justify-start items-center gap-2 relative">
        {/* filter any date  */}
        <button
          ref={refButtonAnyDate}
          onClick={() => handleOpenModalFilterDate()}
          type="button"
          className="px-4 h-full flex flex-row justify-start items-center bg-white shadow-[0_2px_10px_1px_rgba(0,0,0,0.05)] rounded-lg gap-2"
        >
          <Calendar size={24} />
          <span className="text-sm font-medium">Any Date</span>

          <ChevronDown
            size={24}
            className={clsx(
              "transition-transform duration-200 ease-in-out",
              isModalFilterDate ? "-rotate-180" : "rotate-0"
            )}
          />
        </button>

        {/* modal filter */}
        <div
          ref={refFilterAnyDate}
          className={clsx(
            "w-80 h-80 bg-white shadow-[0_0_20px_2px_rgba(0,0,0,0.1)] flex flex-col justify-start items-start absolute top-[110%] z-40 rounded-md transition-all duration-300 ease-in-out overflow-hidden overflow-y-scroll scrollbar-hidden",
            isModalFilterDate ? "max-h-80" : "max-h-0 shadow-none"
          )}
        >
          <div className="w-full h-full flex flex-col justify-start items-center py-4 px-4 gap-2">
            {/* date */}
            <div className="w-full flex flex-row justify-start items-center gap-1">
              {/* date from */}
              <BoxInputDate
                type="from"
                refInput={refInputDateFrom}
                handleDate={handleSetDate}
                label={isDateFilter.from}
                to={isDateFilter.to}
              />
              <BoxInputDate
                type="to"
                refInput={refInputDateTo}
                handleDate={handleSetDate}
                label={isDateFilter.to}
                from={isDateFilter.from}
              />
            </div>

            {/* time */}
            {timeList.map((item, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setIsTime(item)}
                className={clsx(
                  "w-full py-2 rounded-sm border border-primary-brown transition-all duration-200 ease-in-out ",
                  item === isTime
                    ? "bg-primary-brown text-white"
                    : "bg-white border hover:bg-primary-black/10"
                )}
              >
                <span className="text-sm font-medium capitalize">{item}</span>
              </button>
            ))}

            {/* button action */}
            <div className="w-full flex flex-row justify-between items-center gap-3 mt-4">
              {/* reset */}
              <button
                onClick={() => handleResetFilter()}
                type="button"
                className="py-2 flex-1 border border-primary-brown rounded-sm hover:bg-primary-black/10 transition-all duration-200 ease-in-out"
              >
                <span className="text-sm font-medium capitalize">reset</span>
              </button>

              {/* apply */}
              <button
                onClick={() => handleApplyFilter()}
                type="button"
                className="py-2 flex-1 border border-primary-brown rounded-sm bg-primary-brown hover:bg-primary-dark-brown transition-all duration-200 ease-in-out"
              >
                <span className="text-sm font-medium capitalize text-white">
                  apply
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// box input date
type BoxInputDateProps = {
  type: "from" | "to";
  refInput: RefObject<HTMLInputElement | null>;
  handleDate: (type: "from" | "to", date: string) => void;
  label: string;
  to?: string;
  from?: string;
};
const BoxInputDate: FC<BoxInputDateProps> = ({
  handleDate,
  label,
  refInput,
  type,
  to,
  from,
}) => {
  return (
    <div className="w-full flex flex-col justify-start items-start gap-1">
      <span className="flex-1 font-medium text-sm capitalize">{type}</span>
      {/* input date */}
      <div className="w-full h-8 border border-primary-brown flex items-center px-2 gap-2 py-5 rounded-sm relative">
        <input
          ref={refInput}
          type="date"
          className="absolute opacity-0"
          onChange={(e) => {
            const value = e.target.value;
            if (!value) return;
            handleDate(type, getTodayLocal(new Date(value)));
          }}
          max={to && to}
          min={from && from}
        />

        {/* icon */}
        <button
          type="button"
          onClick={() => refInput.current?.showPicker()}
          className="z-20"
        >
          <Calendar size={18} />
        </button>

        {/* label */}
        <div className="flex-1 h-8 z-20 flex flex-row justify-start items-center">
          <span className="text-xs font-medium z-20">
            {formatDateNumber(new Date(label))}
          </span>
        </div>
      </div>
    </div>
  );
};

export default BoxSearch;
