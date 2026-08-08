import "./CuisineCard.css";
import { cousineImageURLPrefix } from "../../../utils/constants";

type CuisineCardProps = {
  cuisineImg: string;
};

const CuisineCard = ({ cuisineImg }: CuisineCardProps) => {
  const newUrl = cousineImageURLPrefix + cuisineImg;
  return (
    <div
      className="
        cuisine-card-container
      "
    >
      <img
        className="
          cuisine-card-image
        "
        src={newUrl}
      />
    </div>
  );
};

export default CuisineCard;
