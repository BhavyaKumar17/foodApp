import { RegularMenuCard } from "../../../utils/menuType";
import DishCard from "../DishCard/DishCard";

type MenuCardCategoriesProps = {
  categories: RegularMenuCard[];
};

const MenuCardCategories = ({ categories }: MenuCardCategoriesProps) => {
  return (
    <>
      {categories.map((category, index) => {
        console.log(category);
        return (
          <div
            key={`MenuCardCategories_${category?.card?.card?.categoryId}_${index}`}
            className="
              flex flex-col
              gap-4
            "
          >
            {category.card?.card?.itemCards && (
              <>
                <span
                  className="
                    mt-2
                    font-extrabold
                  "
                  key={`CategoryTitle_${category.card.card.title}_${category.card.card.itemCards.length}_${index}`}
                >
                  {category.card.card.title} (
                  {category.card.card.itemCards.length})
                </span>
                <DishCard
                  items={category.card.card.itemCards}
                  key={`DishCard_${category.card.card.title}_${category.card.card.categoryId}_${index}`}
                />
              </>
            )}
          </div>
        );
      })}
    </>
  );
};
export default MenuCardCategories;
