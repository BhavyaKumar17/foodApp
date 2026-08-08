import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import "./styles/global.css";
import { StrictMode } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import About from "./components/About/About";
import Contact from "./components/Contact/Contact";
import Layout from "./components/Layout/Layout";
import Dashboard from "./components/Dashboard/Dashboard";
import RestaurantMenu from "./components/RestaurantMenu/RestaurantMenu";
import ErrorComponent from "./components/ErrorComponent/ErrorComponent";

const container = document.getElementById("root");

if (!container) {
  throw new Error("Root element not found");
}

const root = createRoot(container);

const routeConfig = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact name="Krsna" place="mathura" /> },
      { path: "restaurants/:resId", element: <RestaurantMenu /> },
    ],
    errorElement: <ErrorComponent />,
  },
  { path: "/layout", element: <Layout /> },
]);

root.render(
  <StrictMode>
    <RouterProvider router={routeConfig} />
  </StrictMode>,
);
