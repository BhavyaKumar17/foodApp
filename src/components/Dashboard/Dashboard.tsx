import { useContext, useEffect } from "react";
import Footer from "../Footer/Footer";
import Header from "../Header/Header";
import Section from "../Section/Section";
import "./Dashboard.css";
import { Outlet } from "react-router-dom";
import UserContext from "../../utils/UserContext";

const Dashboard = () => {
  const { loggedInUser, setLoggedInUser } = useContext(UserContext);
  // useEffect(() => {
  //   fetch(RESTAURANT_API_URL)
  //     .then((response) => response.json())
  //     .then((data) => {
  //       if (data.data.data.cards.length > 0) {
  //         const cardsRef = [...data.data.data.cards];
  //         for (let i = 0; i < cardsRef.length; i++) {
  //           if (
  //             cardsRef[i]?.card?.card?.gridElements?.infoWithStyle?.restaurants
  //               .length > 0
  //           ) {
  //             console.log(
  //               cardsRef[i].card.card.gridElements.infoWithStyle.restaurants,
  //             );
  //           }
  //         }
  //       }
  //     });
  // }, []);

  return (
    <div
      className="
        dashboard
      "
    >
      <label>Enter Your Name</label>
      <input
        value={loggedInUser}
        onChange={(e) => {
          console.log(e);
          setLoggedInUser(e.target.value);
        }}
      />
      <Section />
      <Footer />
    </div>
  );
};

export default Dashboard;
