
import { useState } from "react";

import {
    fruits,
    vegetables,
    leafyGreens
} from "../data/productsData";

import { feature } from "../data/featuredProducts";

import ProductCard from "../components/ProductCard";

const allProducts = [
    ...fruits.map(product => ({
        ...product,
        category: "Fruits"
    })),

    ...vegetables.map(product => ({
        ...product,
        category: "Vegetables"
    })),

    ...leafyGreens.map(product => ({
        ...product,
        category: "Leafy Greens"
    })),

    ...feature.map(product => ({
        ...product,
        category: "Featured"
    }))
];

function Products() {

    const [selectedCategory, setSelectedCategory] = useState("All");

    const [searchTerm, setSearchTerm] = useState("");

  
    const categoryProducts = selectedCategory === "All"
        ? allProducts
        : allProducts.filter(
            product => product.category === selectedCategory
        );

   
    const filteredProducts = categoryProducts.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="products-container">

            <h1>All Products</h1>

           
            <div className="product-search">
                <input
                    type="text"
                    placeholder="Search fruits, vegetables..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            
            <div className="category-filter">

                <button onClick={() => setSelectedCategory("All")}>
                    All
                </button>

                <button onClick={() => setSelectedCategory("Fruits")}>
                    Fruits
                </button>

                <button onClick={() => setSelectedCategory("Vegetables")}>
                    Vegetables
                </button>

                <button onClick={() => setSelectedCategory("Leafy Greens")}>
                    Leafy Greens
                </button>

                <button onClick={() => setSelectedCategory("Featured")}>
                    Featured
                </button>

            </div>

        
            <div className="product-grid">

                {filteredProducts.length === 0 ? (
                    <p className="no-products">
                        No products found!
                    </p>
                ) : (
                    filteredProducts.map(product => (
                        <ProductCard
                            key={`${product.category}-${product.id}`}
                            id={product.id}
                            category={product.category}
                            name={product.name}
                            price={product.price}
                            image={product.image}
                        />
                    ))
                )}

            </div>

        </div>
    );
}

export default Products;
