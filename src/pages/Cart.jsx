import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import { OrdersContext } from "../context/OrdersContext";

function Cart() {
    const { cart, setCart } = useContext(CartContext);
    const {orders,setOrders}=useContext(OrdersContext);

    function increaseQuantity(id, category) {
        setCart(
            cart.map((item) =>
                item.id === id && item.category === category
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    }

    function decreaseQuantity(id, category) {
        setCart(
            cart
                .map((item) =>
                    item.id === id && item.category === category
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    }

    const totalPrice = cart.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0);

     function handlePlaceOrder() {
        const newOrder={
            id:Date.now(),
            items:[...cart],
            totalPrice:totalPrice,
            orderDate:new Date().toLocaleDateString()
        };

        setOrders([...orders,newOrder]);
        alert(`Order placed successfully! Total Amount: ₹${totalPrice}`);
        setCart([]); 
       
    }

    return (
        <div className="cart-container">
            <h1 className="cart-title">My Cart</h1>
            

            
            {cart.length === 0 ? (
                <div className="empty-cart-container">
                <div className="empty-cart-icon">🛒</div>
                    
                <p className="empty-cart">Your Cart is Empty</p>
                <p className="look-empty">Looks like you haven't added anything to your cart yet.</p>
               <Link to="/products" className="countinue-shopping">Countinue Shopping</Link>
               </div>

    
    
            ) : (
                <div className="cart-list">
                    {cart.map((c) => (
                        <div
                            key={`${c.category}-${c.id}`}
                            className="cart-item"
                        >
                            <Link to={`/product/${c.category}/${c.id}`}>
                            
                            <img src={c.image} alt={c.name} />

                            </Link>

                            <div className="cart-item-details">
                                <h3>{c.name}</h3>
                                <p>Price: ₹{c.price}</p>

                                <div className="cart-quantity-control">
                                    <button onClick={() => decreaseQuantity(c.id, c.category)}>
                                        -
                                    </button>

                                    <span>{c.quantity}</span>

                                    <button onClick={() => increaseQuantity(c.id, c.category)}>
                                        +
                                    </button>
                                </div>
                            </div>

                            <div className="cart-item-total">
                                <h3>₹{c.price * c.quantity}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {cart.length > 0 && (
                <div className="total">
                <div className="cart-total">
                    <h2>Total Amount: ₹{totalPrice}</h2>
                </div>

                <div className="place-order-container">
                        <button
                            className="place-order-btn"
                            onClick={handlePlaceOrder}
                        >
                            Place Order
                        </button>
                    </div>

                    </div>
            )}


        </div>
    );
}

export default Cart;
