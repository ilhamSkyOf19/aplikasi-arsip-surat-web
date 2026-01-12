import { type FC } from "react";
import { useNavigate } from "react-router-dom";

// props
type Props = {
  link: string;
  from: string;
};

const ButtonUpdateText: FC<Props> = ({ link, from }) => {
  // navigate
  const navigate = useNavigate();

  return (
    <button
      onClick={() => {
        navigate(link, { state: { from: from } });
      }}
      type="button"
      className="py-2 px-8 bg-primary-blue/80 rounded-sm hover:bg-primary-blue transition-all duration-200 ease-in-out border border-primary-blue"
    >
      <span className="uppercase text-sm text-white font-semibold">update</span>
    </button>
  );
};

export default ButtonUpdateText;
