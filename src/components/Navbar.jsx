import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav>
            <div className="logo">
                <h1>🌱 Mana-Polam</h1>
            </div>

            <div className="link-logo">
                <Link to="/">Home</Link>
                <Link to="/products">Products</Link>
                <Link to="/orders">Orders</Link>
                <Link to="/cart">Cart</Link>
               <Link to="/login">Login</Link>

            </div>
        </nav>
    );
}

export default Navbar;
