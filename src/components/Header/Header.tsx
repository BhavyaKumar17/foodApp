import logo from "../../assets/images/logo_hungryyy.png";
import "./Header.css";
import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import UserContext from "../../utils/UserContext";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store";

const Header = () => {
  const { loggedInUser } = useContext(UserContext);

  const [loginButtonText, setLoginButtonText] = useState("Login");

  const cartItemsCount = useSelector(
    (store: RootState) => store.cart.items.length,
  );

  const handleButtonText = () => {
    setLoginButtonText(loginButtonText === "Login" ? "Logout" : "Login");
  };
  return (
    <div
      className="
        app-header
      "
    >
      <div
        className="
          app-header-content
        "
      >
        <Link to="/">
          <div style={{ display: "flex", height: "3rem" }}>
            <img src={logo} alt="Logo" />
          </div>
        </Link>
        <div>Location</div>
      </div>
      <div style={{ display: "flex", gap: "2rem" }}>
        <div>Offers</div>
        <Link to="/help">Help</Link>
        <Link to="/contact">Contact Us</Link>
        <div>{loggedInUser}</div>
        <button onClick={() => handleButtonText()}>{loginButtonText}</button>
        <div>Cart ({cartItemsCount})</div>
      </div>
    </div>
  );
};

export default Header;
