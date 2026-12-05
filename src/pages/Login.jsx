
import { Link } from "react-router-dom";

function Login() {
    return (
        <div className="welcome-container">

            <div className="welcome-content">
                <h1>🌱 Welcome to Mana-Polam!</h1>

                <h2>Freshness from farm to your family.</h2>

                <p>
                    Discover fresh fruits, vegetables and leafy greens.
                    Shop for your daily needs with Mana-Polam.
                </p>

                <div className="welcome-buttons">
                    <Link to="/products" className="welcome-btn">
                        View Products
                    </Link>

                    <Link to="/cart" className="welcome-btn secondary">
                        View Cart
                    </Link>

                    <Link to="/orders" className="welcome-btn secondary">
                        My Orders
                    </Link>

                    <Link to="/" className="home-link">
                        Back to Home
                    </Link>
                </div>
            </div>

        </div>
    );
}

export default Login;
