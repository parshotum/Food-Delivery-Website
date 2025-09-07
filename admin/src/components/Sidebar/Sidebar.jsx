import React from "react";
import "./Sidebar.css";
import { assets } from "../../assets/admin_assets/assets";
import { Package, Plus, ScrollText } from "lucide-react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-options">
        <NavLink to="/add">
          <div className="sidebar-option">
            <Plus />
            <p>Add Items</p>
          </div>
        </NavLink>

        <NavLink to="/list">
          <div className="sidebar-option">
            <ScrollText />
            <p>List Items</p>
          </div>
        </NavLink>

        <NavLink to="/orders">
          <div className="sidebar-option">
            <Package />
            <p>Orders</p>
          </div>
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
