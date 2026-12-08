import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="nav">
      <Link to="/">Home</Link>
      <a href="#about">About Us</a>
      <Link to="/#products">Products</Link>
      <Link to="/form">Form</Link>
      <a href="#order">Order</a>
      <a href="#contact">Contact Us</a>

      <div className="icons">
        <Link to="/cart" aria-label="Shopping cart" title="Shopping cart">
          <span className="material-symbols-outlined">shopping_cart</span>
        </Link>
        <span className="material-symbols-outlined" title="Account">person</span>

      </div>
    </div>
  );
}

export default Navbar;
