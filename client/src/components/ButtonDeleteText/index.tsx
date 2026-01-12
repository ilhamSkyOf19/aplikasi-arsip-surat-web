import { type FC } from "react";

type Props = {
  handleDelete: () => void;
};
const ButtonDeleteText: FC<Props> = ({ handleDelete }) => {
  return (
    <button
      onClick={() => handleDelete()}
      type="button"
      className="py-2 px-8 bg-primary-red/80 rounded-sm hover:bg-primary-red transition-all duration-200 ease-in-out border border-primary-red"
    >
      <span className="uppercase text-sm text-white font-semibold">delete</span>
    </button>
  );
};

export default ButtonDeleteText;
