import { type FC } from "react";

type Props = {
  label: string;
};
const ButtonSubmit: FC<Props> = ({ label }) => {
  return (
    <button
      type="button"
      className="w-full h-11 bg-primary-brown text-white text-center rounded-lg hover:bg-secondary-dark-brown transition-all duration-200 ease-in-out "
    >
      {label}
    </button>
  );
};

export default ButtonSubmit;
