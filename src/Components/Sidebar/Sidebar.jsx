import React from "react";
import { Link } from "react-router-dom";
import { TrendingUp, Inventory2, Dashboard as DashboardIcon } from "@mui/icons-material";
import "./Sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebarWrapper">
        <div className="sidebarMenu">
          <h3 className="sidebarTitle">Dashboard</h3>
          <ul className="sidebarList">
            <Link to="/" className="link">
              <li className="sidebarListItem">
                <TrendingUp className="sidebarIcon" />
                Analytics
              </li>
            </Link>
            <Link to="/product" className="link">
              <li className="sidebarListItem">
                <Inventory2 className="sidebarIcon" />
                Products
              </li>
            </Link>
            <Link to="/dashboard" className="link">
              <li className="sidebarListItem">
                <DashboardIcon className="sidebarIcon" />
                Dashboard
              </li>
            </Link>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
