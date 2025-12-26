import { Link } from "react-router-dom";
import "../styles/header.css";

function Header() {
  return (
    <header className="header">
      <h2 className="logo">PinkFashion</h2>

      <nav>
        <Link to="/category/tshirts">T-Shirts</Link>
        <Link to="/category/pants">Pants</Link>
        <Link to="/category/traditional">Traditional</Link>
        <Link to="/category/accessories">Accessories</Link>
      </nav>

      <div className="actions">
        <Link to="/signin">Sign In</Link>
        <Link to="/orders">My Orders</Link>
        <Link to="/cart">Cart</Link>
      </div>
    </header>
  );
}

export default Header;
