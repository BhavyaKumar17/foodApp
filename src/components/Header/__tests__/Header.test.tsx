import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import Header from "../Header";
import cartReducer from "../../../store/slices/cart/cartSlice";
import UserContext from "../../../utils/UserContext";

it("should render Header component on screen", () => {
  const store = configureStore({ reducer: { cart: cartReducer } });

  render(
    <Provider store={store}>
      <UserContext.Provider
        value={{ loggedInUser: "Test User", setLoggedInUser: () => {} }}
      >
        <MemoryRouter>
          <Header />
        </MemoryRouter>
      </UserContext.Provider>
    </Provider>,
  );

  const loginButton = screen.getByRole("button", { name: /login/i });
  expect(loginButton).toBeInTheDocument();
});
