import framImage from "../assets/home-page.png";
import CategorySection from '../components/CategorySection';
import ProductSection from '../components/ProductSection';
import WhyChooseUs from '../components/WhyChooseUs';
import AboutSection from '../components/AboutSection';
import Footer from '../components/Footer';
import {Link} from "react-router-dom";

function Home(){
    return(
        <>

        <div className="home">
            <div className="home-view">
                <h1>Welcome to Mana-Polam</h1>
            <p>Get the Fresh Fruits and Vegetables  from the farm</p>
           <Link to="/products" className="explore-btn">
    Explore
</Link>


            </div>

            <div className="fresh-image">
                <img src={framImage} alt="Products"/>
                
            </div>
            
        </div>

        <CategorySection/>
      <ProductSection/>
      <WhyChooseUs/>
      <AboutSection/>

      <Footer/>


      </>
    )
}

export default Home;