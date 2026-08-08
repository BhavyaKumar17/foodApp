import { useEffect, useState } from "react";
import { RestaurantCard } from "../../utils/type";
import RestaurantCardComponent from "../Cards/RestaurantCardComponent/RestaurantCardComponent";
import { Link } from "react-router-dom";

type LayoutRestaurantsProps = {
  restaurants: RestaurantCard[];
  filterStr: string;
};

const LayoutRestaurants = ({
  restaurants,
  filterStr,
}: LayoutRestaurantsProps) => {
  const [filteredRestaurants, setFilteredRestaurants] = useState<
    RestaurantCard[]
  >([]);

  useEffect(() => {
    console.log("here", filterStr);
    filterRestaurants();
  }, [filterStr]);

  const filterRestaurants = () => {
    const filtered: RestaurantCard[] = restaurants.filter((restaurant) =>
      restaurant.info?.name
        ?.toLowerCase()
        .includes(filterStr.toLowerCase().trim()),
    );
    setFilteredRestaurants(filtered);
  };

  return (
    <div
      className="
        flex flex-row overflow-x-auto
        border-gray-200 
        no-scrollbar gap-1
      "
    >
      {filteredRestaurants.map((restaurant) => {
        if (!!restaurant?.info?.id) {
          return (
            <Link
              to={`/restaurants/${restaurant.info.id}`}
              key={restaurant.info.id}
            >
              <RestaurantCardComponent
                restaurant={restaurant}
                key={restaurant.info.id}
              />
            </Link>
          );
        }
      })}
    </div>
  );
};

export default LayoutRestaurants;
