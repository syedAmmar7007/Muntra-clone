import { Link } from "react-router-dom";
import { IoLogoFacebook, IoLogoTwitter } from "react-icons/io";
import { TiSocialYoutube } from "react-icons/ti";
import { ImInstagram } from "react-icons/im";


const Footer = () => {
  return (
    <footer>
      <div className="footer-container">
        <div className="footer-coulmn">
          <h3 className="footer-heading">ONLINE SHOPING</h3>
          <Link to="/collection/men">Men</Link>
          <Link to="/collection/women">Women</Link>
          <Link to="/collection/kids">Kids</Link>
          <Link to="/">Home</Link>
          <Link to="/collection/beauty">Beauty</Link>
          <Link to="/collection/genz">Genz</Link>
          <a href="#">Gift Cards</a>
          <a href="#">Myntra Insider</a>
        </div>
        <div className="footer-coulmn">
          <h3 className="footer-heading">CUSTOMER POLICIES</h3>
          <a href="#">Contact Us</a>
          <a href="#">FAQ</a>
          <a href="#">T&C</a>
          <a href="#">Term Of Use </a>
          <a href="#">Track Orders</a>
          <a href="#">Shipping</a>
          <a href="#">Cancellation</a>
          <a href="#">Returns</a>
        </div>
        <div className="footer-coulmn">
          <h3 className="footer-heading">EXPERIENCE MYNTRA APP ON MOBILE</h3>
          <div className="download">
            <img src="/img/play-store.png" alt="" width={260} height={60} />
          </div>
          <h3 className="footer-heading">KEEP IN TOUCH</h3>
          <div className="social-icons d-flex gap-3  align-items-center text-secondary">
            <IoLogoFacebook size={23} />
            <IoLogoTwitter size={23} />
            <TiSocialYoutube size={30} />
            <ImInstagram size={19} />
          </div>
        </div>
      </div>
      <hr />
      <div className="copyright">
        © 2025 www.myntra.com. All rights reserved.
      </div>
    </footer>
  );
};
export default Footer;
