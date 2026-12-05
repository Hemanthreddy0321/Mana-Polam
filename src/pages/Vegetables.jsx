import {vegetables} from "../data/productsData";
import ProductCard from "../components/ProductCard";





function Vegetables(){
    return(
        <div className="vegetables-contanier">
            <h1>Fresh Vegetables</h1>
            <div className="product-veg">
                {vegetables.map((veg)=>{
                    return (
                        <ProductCard
                        key={veg.id}
                        id={veg.id}
                        category="Vegetables"
                        name={veg.name}
                        price={veg.price}
                        image={veg.image}
                        />
                            
                    );

                    })}

            </div>

            </div>

        
    );
}

export default Vegetables;