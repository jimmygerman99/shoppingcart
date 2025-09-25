import { Link } from "react-router";
import "../Styles/NavBar.css";
import { useCart } from "./CartContext";
export default function NavBar() {
    const { cart } = useCart();
    return (
        <div className="container">
            <nav className="navbar">
                <Link to="/" className="nav-link">
                    Home
                </Link>
                <Link to="/shop" className="nav-link">
                    Shop
                </Link>
                <Link to="/cart" className="nav-link">
                    Cart
                </Link>
                <p>Cart is {cart.size}</p>
            </nav>
        </div>
    );
}
