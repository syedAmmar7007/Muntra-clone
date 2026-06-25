import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { ItemList } from "../store/itemsList";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoPersonOutline } from "react-icons/io5";
import { IoMdHeartEmpty } from "react-icons/io";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { GoSearch } from "react-icons/go";





const Header = () => {

  const { bagItems } = useContext(ItemList);
  const totalCount = bagItems.reduce(
    (sum, item) => sum + (item.quantity || 1),
    0
  );
const [open, setOpen] = useState(false);
    return (
      <>
        <header>
          <button className="hamburger" onClick={() => setOpen(!open)}>
            <RxHamburgerMenu size={15} />
          </button>
          <div className="logo">
            <Link to="/">
              <img src="../img/Myntra-logo.png" className="myntra-Home" />
            </Link>
          </div>
          <div className={`nav-bar ${open ? "show" : ""}`}>
            <Link to="/collection/men">Men</Link>
            <Link to="/collection/women">Women</Link>
            <Link to="/collection/kids">Kids</Link>
            <Link to="/">Home</Link>
            <Link to="/collection/beauty">Beauty</Link>
            <Link to="/collection/genz">Genz</Link>
            <Link to="/collection/studio">
              Studio <sup>NEW</sup>
            </Link>
          </div>

          <div className="search-bar">
            <button onClick={() => console.log("clicked")}>
              <GoSearch className="icon" />
            </button>
            <input
              type="text"
              className="search-input"
              placeholder="Search for products,brands and more"
            />
          </div>
          {/* <SearchBar></SearchBar> */}
          <div className="action-bar">
            <div className="action-container profile">
              <IoPersonOutline className="icons" />
              <span className="name">Profile</span>
            </div>
            <div className="action-container ">
              <IoMdHeartEmpty className="icons" />
              <span className="name">Whishlist</span>
            </div>

            <Link className="action-container " to="/bag">
              <HiOutlineShoppingBag className="icons" />
              <span className="name">Bag</span>
              <span
                className={`bag-count ${bagItems.length > 0 ? "show" : "hide"}`}
              >
                {bagItems.length}
              </span>
            </Link>
          </div>
        </header>
      </>
    );}
export default Header;
