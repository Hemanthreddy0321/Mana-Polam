import { useContext } from "react";
import { useParams } from "react-router-dom";
import {fruits,vegetables,leafyGreens} from "../data/productsData";
import { CartContext } from "../context/CartContext";
import {feature} from "../data/featuredProducts";

function ProductDetails() {


    const { cart, setCart } = useContext(CartContext);

    
    const { category, id } = useParams();

    const categoryProducts =
        category === "Fruits"
            ? fruits
            : category === "Vegetables"
            ? vegetables
            : category === "Leafy Greens"
            ? leafyGreens
            :category =="Featured"
            ? feature
            : [];

   
    const product = categoryProducts.find(
        (item) => item.id === Number(id)
    );

  
    const cartItem = product
        ? cart.find(
            (item) =>
                item.id === product.id &&
                item.category === category
        )
        : null;

  
    function addToCart() {
        setCart([
            ...cart,
            {
                id: product.id,
                category: category,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            }
        ]);
    }

  
    function increaseQuantity() {
        setCart(
            cart.map((item) =>
                item.id === product.id &&
                item.category === category
                    ? {
                        ...item,
                        quantity: item.quantity + 1
                    }
                    : item
            )
        );
    }

   
    function decreaseQuantity() {
        setCart(
            cart
                .map((item) =>
                    item.id === product.id &&
                    item.category === category
                        ? {
                            ...item,
                            quantity: item.quantity - 1
                        }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    }

    return (
        <div className="product-details-container">

            {!product ? (
                <p className="product-not-found">
                    Product Not Found
                </p>
            ) : (

                <div className="product-details-content">

                  
                    <div className="product-details-image">
                        <img
                            src={product.image}
                            alt={product.name}
                        />
                    </div>

                
                    <div className="product-details-info">

                        <h2>{product.name}</h2>

                        <p className="product-price">
                             Price: ₹{product.price} / {
        category === "Leafy Greens" ? "bunch" : "kg"
    }
                        </p>

                      
                        {!cartItem ? (

                            <button
                                className="add-to-cart-btn"
                                onClick={addToCart}
                            >
                                Add to Cart
                            </button>

                        ) : (

                            <div className="quantity-control">

                                <button onClick={decreaseQuantity}>
                                    -
                                </button>

                                <span>{cartItem.quantity}</span>

                                <button onClick={increaseQuantity}>
                                    +
                                </button>

                            </div>
                        )}

                       
                        <p className="product-description">
                            {product.description}
                        </p>

                    </div>

                </div>
            )}

        </div>
    );
}

export default ProductDetails;
