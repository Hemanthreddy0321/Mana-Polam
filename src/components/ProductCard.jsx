import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import {Link} from "react-router-dom";




function ProductCard({id, category, name, price, image}){
    const { cart, setCart } = useContext(CartContext);
    

    const cartItem=cart.find((item)=>item.id===id && item.category===category);

    const quantity=cartItem? cartItem.quantity:0;

    function addToCart(){
        setCart([
            ...cart,
            {
                id:id,
                category:category,
                name:name,
                price:price,
                image:image,
                quantity:1
            }
        ]);
    }

    function increaseQuantity(){
        setCart(
            cart.map((item)=>item.id===id && item.category===category?{...item,quantity:item.quantity+1}
        :item)
        );
    }

    function decreaseQuantity(){
        setCart(
            cart
             .map((item)=>
            item.id===id && item.category===category?{...item,quantity:item.quantity-1}
        :item)
        
        .filter((item)=>item.quantity>0)

    );


    }

    return(
        <div className="product-card">
            
            <Link to={`/product/${category}/${id}`}>
            
            
             <img src={image} alt={name} />

             </Link>

    

      <h3>{name}</h3>
      <p>₹{price} / {category === "Leafy Greens" ? "bunch" : "kg"}</p>

            {quantity ==0 ?(
                <button onClick={addToCart}>Add to Cart</button>

            ):(
                <div className="quantity-control">
                    <button onClick={decreaseQuantity}>-</button>

                    <span>{quantity}</span>
                    <button onClick={increaseQuantity}>+</button>

                    </div>
            )
        
        }
        </div>
    )

}


export default ProductCard;