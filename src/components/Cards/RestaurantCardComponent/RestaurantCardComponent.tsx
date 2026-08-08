import "./RestaurantCardComponent.css";
import { MdStars } from "react-icons/md";
import { RestaurantCard } from "../../../utils/type";
import { cousineImageURLPrefix } from "../../../utils/constants";

type RestaurantCardProps = {
  restaurant: RestaurantCard;
};

const RestaurantCardComponent = ({ restaurant }: RestaurantCardProps) => {
  if (!restaurant.info) return null;
  const {
    id,
    cloudinaryImageId,
    aggregatedDiscountInfoV3,
    name,
    avgRating,
    sla,
    cuisines,
    locality,
  } = restaurant?.info;

  if (id) {
    const imgUrl = cousineImageURLPrefix + cloudinaryImageId;
    return (
      <div
        className="
          flex flex-col
          m-3
          gap-1
        "
      >
        <div className={"card-container"}>
          <img src={imgUrl} alt="Restaurant" className={"card-image"} />
          <div className={"card-overlay"}>
            <h3 className={"card-text"}>{aggregatedDiscountInfoV3?.header}</h3>
          </div>
        </div>
        <div className={"card-details"}>
          <div
            className="
              font-extrabold
            "
          >
            {name}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <MdStars color="#218341" size={22} />
            <span>
              {avgRating} • {sla?.slaString}
            </span>
          </div>
          <div
            className="
              text-gray-500
            "
          >
            {cuisines?.join(", ")}
          </div>
          <div
            className="
              text-gray-500
            "
          >
            {locality}
          </div>
        </div>
      </div>
    );
  }
};

export default RestaurantCardComponent;
