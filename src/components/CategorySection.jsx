import fruitImage from "../assets/fruits.png";
import vegImage from "../assets/Vegetables.png";
import leafImage from "../assets/green-leaf.png";
import {Link} from "react-router-dom";

function CategorySection(){
    return(
        <section className="cart">
            <h1 className="shop">Shop By Category</h1>
            <Link to="/category/fruits">
            <div className="cart01">
            <img src={fruitImage} alt="Fruits"/>
            <p>Fruits</p>
             </div>
             </Link>

             <Link to="/category/vegetables">
             
             <div className="cart02">
                <img src={vegImage} alt="Vegetables"/>
                <p>Vegetables</p>

             </div>

             </Link>

             <Link to="/category/leafy-greens">
             
             <div className="cart03">
                 <img src={leafImage} alt="Leaf"/>
                 <p>Leafy Greens</p>

             </div>

             </Link>

            
           

       
        </section>
        
    )
}

export default CategorySection;