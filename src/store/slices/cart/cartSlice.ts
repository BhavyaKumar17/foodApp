import { createSlice } from "@reduxjs/toolkit";
import { DishInfo } from "../../../utils/menuType";

// 2. Define the state interface using the item type
interface CartState {
  items: DishInfo[];
  loading: boolean;
  error: boolean;
}

const initialState: CartState = {
  items: [],
  loading: false,
  error: false,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, action) => {
      console.log(action);
      state.items.push(action.payload);
    },
    removeItem: (state, action) => {
      state.items.pop();
    },
    clearCart: (state, action) => {
      state.items.length = 0;
    },
  },
});

export const { addItem, removeItem, clearCart } = cartSlice.actions;

export default cartSlice.reducer;
