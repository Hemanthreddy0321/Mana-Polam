
import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="foot">

            <div className="foot01">
                <h2>🌱 Mana-Polam</h2>
                <p>Freshness from farm to your family.</p>
            </div>

            <div className="foot02">

                <div className="link">
                    <h3>Quick Links</h3>
                    <Link to="/">Home</Link>
                    <Link to="/products">Products</Link>
                    <Link to="/#about">About Us</Link>
                    <Link to="/cart">Cart</Link>
                    <Link to="/orders">My Orders</Link>
                </div>

                <div className="link1">
                    <h3>Contact Us</h3>
                    <p>Email: contact@manapolam.com</p>
                    <p>Phone: +91 XXXXX XXXXX</p>
                </div>

            </div>

            <div className="copyright">
                <p>© 2026 Mana-Polam. All rights reserved.</p>
            </div>

        </footer>
    );
}

export default Footer;
