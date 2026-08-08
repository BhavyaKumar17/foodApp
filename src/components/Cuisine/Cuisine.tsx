import { ImageGridCard } from "../../utils/type";
import CuisineCard from "../Cards/CuisineCard/CuisineCard";

type CuisinesProps = {
  cuisines: ImageGridCard[];
};

const Cuisine = ({ cuisines }: CuisinesProps) => {
  return (
    <>
      {cuisines.map((item: ImageGridCard) => {
        if (item.imageId && item.id)
          return <CuisineCard cuisineImg={item.imageId} key={item.id} />;
      })}
    </>
  );
};
export default Cuisine;
