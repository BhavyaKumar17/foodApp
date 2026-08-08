import veg from "../../assets/icons/veg.svg";

type VegIconProps = {
  size?: number;
  className?: string;
};

const VegIcon = ({ size = 20, className = "" }: VegIconProps) => {
  return (
    <img
      src={veg}
      width={size}
      height={size}
      className={className}
      alt="vegetarian"
    />
  );
};

export default VegIcon;
