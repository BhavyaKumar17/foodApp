import { useEffect, useState } from "react";
import { MenuApiResponse, MenuCardWrapper } from "./menuType";
import { menuDummyData } from "./menuData";

const useFetchMenu = (resId: string | undefined) => {
  if (resId === undefined) return [];
  const [menuData, setMenuData] = useState<MenuCardWrapper[]>([]);

  const MENU_URL = `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=32.7363&lng=74.8651&restaurantId=${resId}&catalog_qa=undefined&submitAction=ENTER`;

  useEffect(() => {
    fetchMenu();
    fetch(MENU_URL).then((a) => console.log(a));
  }, []);

  const fetchDummyData = (): Promise<MenuApiResponse> => {
    return Promise.resolve(menuDummyData);
  };

  const fetchMenu = async () => {
    try {
      await fetchDummyData().then((response) => {
        console.log(response?.data?.cards);
        if (response && response.data && response.data.cards) {
          setMenuData(response.data.cards);
        }
      });
    } catch (err) {
      console.error(err);
    }
  };

  return menuData;
};

export default useFetchMenu;
