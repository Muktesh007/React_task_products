import React, { useEffect, useState } from "react";
import "./App.css";

const App = () => {
  const [product, setProduct] = useState([]);
  const [category, setCategory] = useState("all");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => setProduct(data));
  }, []);
  const filterproducts= category ==="all"?product:product.filter((item)=> item.category===category);
  return (
    <div>
      <h1 className="heading">Products</h1>
      <select onChange={(e)=>setCategory(e.target.value)}>
        <option value="all">All</option>
        <option value="men's clothing">Men's Clothing</option>
        <option value="women's clothing">Women's Clothing</option>
        <option value="electronics">Electronics</option>
        <option value="jewelery">Jewellery</option>
      </select>
     <div className="container">
        {filterproducts.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.image} alt={item.title} />

            <h3>{item.title}</h3>

            <h4>₹ {item.price}</h4>

            <p>{item.category}</p>

          </div>
        ))}
      </div>
    </div>
  );
};

export default App;