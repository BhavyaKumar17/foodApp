import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  MenuApiResponse,
  MenuCardWrapper,
  MenuOuterCard,
} from "../../utils/menuType";
import { menuDummyData } from "../../utils/menuData";
import useFetchMenu from "../../utils/useFetchMenu";
import MenuCard from "../Cards/MenuCard/MenuCard";
import MenuCardCategories from "../Cards/MenuCardCategories/MenuCardCategories";

const RestaurantMenu = () => {
  const { resId } = useParams<{ resId: string }>();

  // 1. Fetch menu data safely
  const menuData = useFetchMenu(resId);

  // 2. Check if resId is missing in route params
  if (!resId) {
    return <div>Invalid Restaurant ID provided.</div>;
  }

  // 3. Early return for loading or empty state
  if (!menuData || menuData.length === 0) {
    return <div>Loading restaurant menu...</div>; // Or return a custom Shimmer UI
  }

  return (
    <div
      key="restaurantMenu"
      className="flex flex-col justify-self-center my-2 "
    >
      {menuData.map((menu: MenuCardWrapper, index) => {
        console.log(menu);
        return (
          <div key={`MenucardWrapper_${index}`}>
            {menu?.card?.card?.text && (
              <div
                className="font-bold text-3xl py-4 pl-2"
                key={`CategoryName_${menu.card.card.text}_${index}`}
              >
                {menu.card.card.text}
              </div>
            )}
            {menu?.card?.card?.info && (
              <MenuCard
                info={menu.card.card.info}
                key={`MenuCard_${menu.card.card.info.id}_${index}`}
              />
            )}
            {menu?.groupedCard?.cardGroupMap?.REGULAR?.cards && (
              <MenuCardCategories
                key={`MenuCardCategories_${menu.card?.card?.text}_${index}`}
                categories={menu.groupedCard.cardGroupMap.REGULAR.cards}
              />
            )}
          </div>
        );
      })}
      Hi From Restaurant Menu
    </div>
  );
};

export default RestaurantMenu;
