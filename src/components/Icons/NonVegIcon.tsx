import nonVeg from "url:../../assets/icons/nonveg.svg";

type NonVegIconProps = {
  size?: number;
  className?: string;
};

const NonVegIcon = ({ size = 20, className = "" }: NonVegIconProps) => {
  return (
    <img
      src={nonVeg}
      width={size}
      height={size}
      className={className}
      alt="non vegetarian"
    />
  );
};

export default NonVegIcon;
