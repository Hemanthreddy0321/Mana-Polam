import {Link} from "react-router-dom";
import { useContext } from "react";
import { OrdersContext } from "../context/OrdersContext";

function Orders() {
    const { orders,setOrders } = useContext(OrdersContext);

    function handleCancelOrder(orderId) {
    const updatedOrders = orders.filter(
        (order) => order.id !== orderId
    );

    setOrders(updatedOrders);
}

    return (
        <div className="orders-container">
            <h1>My Orders</h1>

            {orders.length === 0 ? (
                <p className="no-orders">No orders placed yet.</p>
            ) : (
                <div className="orders-list">
                    {orders.map((order) => (
                        <div className="order-card" key={order.id}>
                            <h3>Order ID: {order.id}</h3>
                            <p className="order-date">
                                Order Date: {order.orderDate}
                            </p>

                            <div className="order-products">
                                {order.items.map((item) => (
                                    <div
                                        className="order-product"
                                        key={`${item.category}-${item.id}`}
                                    >
                                        <Link to={`/product/${item.category}/${item.id}`}>
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                        />

                                        </Link>

                                        <div className="order-product-details">
                                            <h4>{item.name}</h4>
                                            <p>
                                                {item.quantity} × ₹{item.price}
                                            </p>
                                            <p>
                                                Subtotal: ₹{item.quantity * item.price}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div>



                            <h3 className="order-total">
                                Total Amount: ₹{order.totalPrice}
                            </h3>

                            <button className="cancel-order"  onClick={() => handleCancelOrder(order.id)}>Cancel Order</button>

                            </div>
                        </div>
                
                            
                    ))}
                </div>
            )}
        </div>
    );
}

export default Orders;


