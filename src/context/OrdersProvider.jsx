import { useState } from "react";
import { OrdersContext } from "./OrdersContext";

export function OrdersProvider({ children }) {
    const [orders, setOrders] = useState([]);

    return (
        <OrdersContext.Provider value={{ orders, setOrders }}>
            {children}
        </OrdersContext.Provider>
    );
}