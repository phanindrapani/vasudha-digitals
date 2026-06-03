import { useState } from "react";
import { FaBars, FaChevronRight } from "react-icons/fa";
import "./CategoryMenu.css";

const CategoryMenu = () => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className="category-wrapper">

      {/* TOP RED NAVBAR */}
      <div className="top-menu">

        {/* MENU BUTTON */}
        <div
          className="menu-button"
          onMouseEnter={() => setShowMenu(true)}
        >
          <FaBars />
          <span>Menu</span>
        </div>

        {/* NAV ITEMS */}
        <div
          className="nav-item"
          onMouseEnter={() => setShowMenu(true)}
        >
          TV & Audio
        </div>

        <div
          className="nav-item"
          onMouseEnter={() => setShowMenu(true)}
        >
          Appliances
        </div>

        <div
          className="nav-item"
          onMouseEnter={() => setShowMenu(true)}
        >
          Mobiles & Wearables
        </div>

        <div
          className="nav-item"
          onMouseEnter={() => setShowMenu(true)}
        >
          Kitchen Appliances
        </div>

        <div
          className="nav-item"
          onMouseEnter={() => setShowMenu(true)}
        >
          Utility Appliances
        </div>

        <div
          className="nav-item"
          onMouseEnter={() => setShowMenu(true)}
        >
          Loyalty
        </div>

      </div>

      {/* SIDEBAR MENU */}
      {showMenu && (
        <div
          className="sidebar-menu"
          onMouseLeave={() => setShowMenu(false)}
        >

          <p className="title">ONLY AT SRIVASUDHA</p>

          <div className="menu-row">
            <span>Brands</span>
            <FaChevronRight />
          </div>

          <div className="menu-row">
            <span>Deals</span>
          </div>

          <div className="menu-row">
            <span>Open Box</span>
          </div>

          <p className="title">SHOP BY CATEGORY</p>

          <div className="menu-row">
            <span>TV & Audio</span>
            <FaChevronRight />
          </div>

          <div className="menu-row">
            <span>Appliances</span>
            <FaChevronRight />
          </div>

          <div className="menu-row">
            <span>Mobiles & Wearables</span>
            <FaChevronRight />
          </div>

          <div className="menu-row">
            <span>Kitchen Appliances</span>
            <FaChevronRight />
          </div>

          <div className="menu-row">
            <span>Utility Appliances</span>
            <FaChevronRight />
          </div>

          <div className="menu-row">
            <span>Laptop, Tablet & Accessories</span>
            <FaChevronRight />
          </div>

          <div className="menu-row">
            <span>Gadgets & Gaming</span>
          </div>

          <div className="menu-row">
            <span>Personal Care</span>
            <FaChevronRight />
          </div>

        </div>
      )}

    </div>
  );
};

export default CategoryMenu;