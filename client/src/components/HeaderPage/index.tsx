import { type FC } from "react";

type Props = {
  title: string;
  subTitle: string;
};
const HeaderPage: FC<Props> = ({ title, subTitle }) => {
  return (
    <div className="w-full flex flex-row justify-between items-center">
      {/* title */}
      <div className="w-full flex flex-col justify-start items-start">
        <h2 className="capitalize text-primary-black text-4xl font-semibold">
          {title}
        </h2>

        {/* count data */}
        <span className="text-primary-black/80 text-sm font-medium">
          {subTitle}
        </span>
      </div>
    </div>
  );
};

export default HeaderPage;
