import { type FC } from "react";

const HomePage: FC = () => {
  return (
    <div className="w-full h-full flex flex-row justify-between items-center">
      <p className="flex-1">home</p>
      <div className="flex-1 h-12 bg-black"></div>
      <p className="flex-1">home</p>
    </div>
  );
};

export default HomePage;
