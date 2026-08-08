import { MdStars } from "react-icons/md";
import { cousineImageURLPrefix } from "../../../utils/constants";
import { RestaurantMenuInfo } from "../../../utils/menuType";

type MenuCardProps = {
  info: RestaurantMenuInfo;
};
const MenuCard = ({ info }: MenuCardProps) => {
  const imgUrl = cousineImageURLPrefix + info.cloudinaryImageId;
  return (
    <div key={info.id}>
      <div
        className="
          overflow-hidden
          w-200 h-72
          rounded-3xl
        "
      >
        <img
          src={imgUrl}
          alt="Pizza"
          className="
            object-cover
            w-full h-full
          "
        />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
        <MdStars color="#218341" size={22} />
        <span>
          {info.avgRating} • {info.costForTwoMessage}
        </span>
      </div>
      <div
        className="
          text-gray-500
        "
      >
        {info.cuisines?.join(", ")}
      </div>
      <div
        className="
          text-gray-500
        "
      >
        {info.timingsInfo?.status}
        {info.timingsInfo?.message}
      </div>
      <div
        className="
          text-gray-500
        "
      >
        {info.areaName} • {info.sla?.slaString}
      </div>
    </div>
  );
};
export default MenuCard;
