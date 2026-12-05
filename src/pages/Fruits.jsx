import { fruits } from "../data/productsData";
import ProductCard from "../components/ProductCard"; 




function Fruits(){
    return(
        <div className="fruits-contanier">
            <h1>Fresh Fruits</h1>
            <div className="product-grid">
                {fruits.map((fruit)=>{
                    return (
                        <ProductCard
                          key={fruit.id}
                          id={fruit.id}
                          category="Fruits"
                          name={fruit.name}
                          price={fruit.price}
                          image={fruit.image}
                          />


                      

                    );
                }) }
               
            </div>
        </div>
    );
}

export default Fruits;