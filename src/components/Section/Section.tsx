import { useEffect, useState } from "react";
import dummyData from "../../utils/data.json";
import { CardContent, CardWrapper, RestaurantCard } from "../../utils/type";
import Cuisine from "../Cuisine/Cuisine";
import LayoutHeader from "../LayoutHeader/LayoutHeader";
import LayoutRestaurants from "../LayoutRestaurants/LayoutRestaurants";
import RestaurantCardShimmer from "../Shimmer/RestaurantCardShimmer";
import CategoryShimmer from "../Shimmer/CategoryShimmer";
import useOnlineStatus from "../../utils/useOnlineStatus";
// import RestaurantCardShimmer from "../Shimmer/RestaurantCardShimmer";

const API_URL =
  "https://www.swiggy.com/dapi/restaurants/list/v5?lat=32.7363&lng=74.8651&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING";

const Section = () => {
  const [cards, setCards] = useState<CardWrapper[]>([]);
  const [filteredRestaurants, setRestaurants] = useState<RestaurantCard[]>([]);
  const [searchString, setSearchString] = useState<string>("");

  const getDynamicData: CardWrapper[] = [...dummyData.cards];

  const onlineStatus = useOnlineStatus();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    fetch(API_URL)
      .then((response) => response.json())
      .then((response) => setCards(response.data.cards))
      .catch((err) => console.error("caught error", err));
  };

  if (!onlineStatus) {
    return (
      <h2>
        You are not connected to internet. Please check your connection and try
        again!
      </h2>
    );
  }

  return cards.length === 0 ? (
    <>
      <CategoryShimmer />
      <RestaurantCardShimmer />
    </>
  ) : (
    <div>
      <div
        className="
           flex justify-end
           mt-5
         "
      >
        <input
          className="
                    flex
                    h-11 w-100
                    p-3
                    text-right
                    border border-black rounded-2xl
                  "
          placeholder="Search"
          value={searchString}
          onChange={(e) => setSearchString(e.target.value)}
        />
      </div>
      {cards
        .filter((section) => section.card?.card)
        .map((section, index) => {
          const innerCard = section.card!.card!;
          const uniqueId =
            innerCard.title && innerCard.id
              ? `${innerCard.title}-${innerCard.id}`
              : (innerCard.id ?? `section-${index}`);
          const sectionTitle = innerCard.header?.title ?? innerCard.title ?? "";
          return (
            <div key={uniqueId}>
              {!!sectionTitle && <LayoutHeader title={sectionTitle} />}
              {!!innerCard?.imageGridCards?.info?.length && (
                <div
                  className="
                    flex flex-row overflow-x-auto
                    no-scrollbar
                  "
                >
                  <Cuisine cuisines={innerCard.imageGridCards.info} />
                </div>
              )}
              {!!innerCard?.gridElements?.infoWithStyle?.restaurants
                ?.length && (
                <LayoutRestaurants
                  restaurants={innerCard.gridElements.infoWithStyle.restaurants}
                  filterStr={searchString}
                ></LayoutRestaurants>
              )}
            </div>
          );
        })}
      {/* })} */}
    </div>
  );
};
export default Section;
