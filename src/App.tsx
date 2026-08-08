import { Outlet } from "react-router-dom";
import Dashboard from "./components/Dashboard/Dashboard";
import Header from "./components/Header/Header";
import UserContext from "./utils/UserContext";
import { useEffect, useState } from "react";
import store from "./store/store";
import { Provider } from "react-redux";

function App() {
  const [loggedInUser, setLoggedInUser] = useState("");

  useEffect(() => {
    // made api call and got user data, assigned userData to state
    setLoggedInUser("Bhavya");
  }, []);

  return (
    <Provider store={store}>
      <UserContext.Provider value={{ loggedInUser, setLoggedInUser }}>
        <Header />
        <Outlet />
      </UserContext.Provider>
    </Provider>
  );
}

export default App;

/* structure
 - footer
 - header
 - containers
 - dish card
 - restaurant card
 - items
 - menu
 - restaurant view
 - search bar
 - login with google
 - location
*/
