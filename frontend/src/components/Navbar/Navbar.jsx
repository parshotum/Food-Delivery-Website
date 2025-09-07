import "./Navbar.css";
import { assets } from "../../assets/frontend_assets/assets";
import {
  LogOut,
  SearchIcon,
  ShoppingBag,
  ShoppingBasket,
  User,
} from "lucide-react";
import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";

const Navbar = ({ setShowLogin }) => {
  const [menu, setMenu] = useState("home");
  const { getTotalCartAmount, token, setToken } = useContext(StoreContext);
  const navigate = useNavigate();

  const Logout = () => {
    localStorage.removeItem("token");
    setToken("");
  };

  return (
    <div className="navbar  ">
      <Link to="/">
        <img src={assets.logo} alt="" className="logo" />
      </Link>
      <ul className="navbar-menu">
        <Link
          to="/"
          onClick={() => setMenu("home")}
          className={menu === "home" ? "active" : ""}
        >
          home
        </Link>
        <a
          href="#explore-menu"
          onClick={() => setMenu("menu")}
          className={menu === "menu" ? "active" : ""}
        >
          menu
        </a>
        <a
          href="#app-download"
          onClick={() => setMenu("mobile-app")}
          className={menu === "mobile-app" ? "active" : ""}
        >
          mobile-app
        </a>
        <a
          href="#footer"
          onClick={() => setMenu("contact-us")}
          className={menu === "contact-us" ? "active" : ""}
        >
          contact us
        </a>
      </ul>
      <div className="navbar-right">
        {/* <SearchIcon className="icon" /> */}
        <div className="navbar-basket-icon">
          <Link to="/cart">
            <ShoppingBasket className="icon" />
          </Link>
          <div className={getTotalCartAmount() === 0 ? "" : "dot"}></div>
        </div>
        {!token ? (
          <button onClick={() => setShowLogin(true)} className="">
            sign in
          </button>
        ) : (
          <div className="navbar-profile">
            <User />
            <ul className="nav-profile-dropdown">
              <li onClick={() => navigate("/myorders")}>
                <ShoppingBag />
                <p>Orders</p>
              </li>
              <hr />
              <li onClick={Logout}>
                <LogOut />
                <p>Logout</p>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
