import { LuSquareDot } from "react-icons/lu";
import "./DishCard.css";
import veg from "url:../../../assets/icons/veg.svg";
import nonVeg from "url:../../../assets/icons/nonveg.svg";
import VegIcon from "../../Icons/VegIcon";
import { FaStar } from "react-icons/fa";
import { ItemCard, DishInfo } from "../../../utils/menuType";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../../../store/slices/cart/cartSlice";

interface DishCardProps {
  items: ItemCard[];
}

const DishCard = ({ items }: DishCardProps) => {
  const dispatch = useDispatch();

  const handleAddItem = (dish: ItemCard) => {
    if (dish.card?.info) dispatch(addItem(dish.card.info));
  };

  return (
    <>
      {items.map((item) => {
        const imgUrl = `https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/${item.card?.info?.imageId}`;
        return (
          <div key={item?.card?.info?.id}>
            {item?.card?.info?.name && (
              <>
                <div
                  className="
                    flex flex-row
                    w-200
                    align-top
                    gap-7
                  "
                >
                  <div
                    className="
                      flex flex-col overflow-hidden
                      w-400 h-40
                    "
                  >
                    <VegIcon />
                    <div
                      className="
                        font-bold text-[#02060cbf]
                      "
                    >
                      {item.card.info.name}
                    </div>
                    <div
                      className="
                        text-[15px] font-bold
                      "
                    >
                      ₹{item.card.info.price ? item.card.info.price / 100 : 0}
                    </div>
                    <div
                      className="
                        flex flex-row items-center
                        gap-1
                      "
                    >
                      <FaStar color="#218341" size={15} />
                      <div>
                        <span style={{ color: "#218341" }}>
                          {item.card.info.ratings?.aggregatedRating?.rating}
                        </span>
                        <span
                          className="
                            text-gray-500
                          "
                        >
                          (
                          {
                            item.card.info.ratings?.aggregatedRating
                              ?.ratingCountV2
                          }
                          )
                        </span>
                      </div>
                    </div>
                    <div
                      className="
                        overflow-hidden
                        min-h-16
                        text-gray-500
                        cursor-pointer
                      "
                    >
                      {item.card.info.description}
                    </div>
                  </div>
                  <div
                    className="
                      dish-card-container
                    "
                  >
                    <img
                      src={imgUrl}
                      alt="Restaurant"
                      className="
                        dish-card-image
                      "
                    />
                    <div
                      className="
                        dish-card-btn-wrapper
                      "
                    >
                      <button
                        className="
                          add-btn
                        "
                        onClick={() => handleAddItem(item)}
                      >
                        ADD
                      </button>
                    </div>
                  </div>
                  {/* <div className={"dish-card-container"}>
                    <img
                      src={imgUrl}
                      alt="Restaurant"
                      className={"dish-card-image"}
                    />
                    <span>
                      <button>+</button>Add<button>-</button>
                    </span>
                  </div> */}
                </div>
              </>
            )}
          </div>
        );
      })}
    </>
  );
};

export default DishCard;
