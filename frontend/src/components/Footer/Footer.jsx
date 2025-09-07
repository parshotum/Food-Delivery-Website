import { Facebook, Instagram, Twitter } from "lucide-react";
import { assets } from "../../assets/frontend_assets/assets";
import "./Footer.css";

const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
          <img src={assets.logo} alt="" />
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores ut
            repellat consequatur? Aperiam adipisci veniam ipsum assumenda
            laboriosam illum sint necessitatibus natus optio beatae vero nemo,
            exercitationem ex, cum blanditiis.
          </p>
          <div className="footer-social-icon">
            <Facebook className="icon" />
            <Instagram className="icon" />
            <Twitter className="icon" />
          </div>
        </div>
        <div className="footer-content-center">
          <h2>COMPANY</h2>
          <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        <div className="footer-content-right">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li>0314-7267462</li>
            <li>pashudulhani@gmail.com</li>
          </ul>
        </div>
      </div>
      <hr />
      <p className="footer-copyright">
        Copyright 2025 &copy; Tomato.com - All Rights Reserved.
      </p>
    </div>
  );
};

export default Footer;
