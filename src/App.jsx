import { BrowserRouter,Routes,Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Fruits from "./pages/Fruits";
import Vegetables from "./pages/Vegetables";
import LeafyGreen from "./pages/LeafyGreen";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import './App.css';
import { CartProvider } from "./context/CartProvider";
import Orders from "./pages/Orders"; 
import { OrdersProvider } from "./context/OrdersProvider";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";


function App(){
  return(
    <OrdersProvider>
    <CartProvider>
    <BrowserRouter>

<Navbar/>

<Routes>
  <Route path="/" element={<Home/>}/>
  <Route path="/category/fruits" element={<Fruits/>}/>
  <Route path="/category/vegetables" element={<Vegetables/>}/>
  <Route path="/category/leafy-greens" element={<LeafyGreen/>}/>
  <Route path="/products" element={<Products/>}/>
  <Route path="/orders" element={<Orders />} />
  <Route path="/cart" element={<Cart/>}/>
  <Route path="/product/:category/:id" element={<ProductDetails/>}/>
  <Route path="/login" element={<Login />} />
</Routes>
    </BrowserRouter>

    </CartProvider>

    </OrdersProvider>


   
      
  
      
   
  
     
  
  )
}

export default App;
