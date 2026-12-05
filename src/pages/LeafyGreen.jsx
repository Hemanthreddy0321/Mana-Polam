import {leafyGreens} from "../data/productsData";
import ProductCard from "../components/ProductCard";


function LeafyGreen(){
    return(
        <div className="leaf-contanier">
            <h1>Fresh LeafyGreens</h1>
            <div className="leaf-grid">
                {leafyGreens.map((leaf)=>{
                    return(
                        <ProductCard
                        key={leaf.id}
                        id={leaf.id}
                        category="Leafy Greens"
                        name={leaf.name}
                        image={leaf.image}
                        price={leaf.price}
                        />
                        
                    );

                })}

            

                </div>
            </div>


        
    );
}

export default LeafyGreen;