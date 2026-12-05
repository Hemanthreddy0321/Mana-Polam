
import { feature } from "../data/featuredProducts";
import ProductCard from "./ProductCard";

function ProductSection() {
    return (
        <section className="feature">
            <h2>Featured Products</h2>

            <p className="feature-deserption">
                Fresh picks from our farm
            </p>

            <div className="product">
                {feature.map((item) => (
                    <ProductCard
                        key={item.id}
                        id={item.id}
                        category="Featured"
                        name={item.name}
                        price={item.price}
                        image={item.image}
                    />
                ))}
            </div>
        </section>
    );
}

export default ProductSection;
