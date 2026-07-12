import React, { useState, useEffect } from 'react';
import Shopping from './Shopping';
import './App.css'; // Add your CSS here

const Home = () => {
  const [products, setProducts] = useState([]);
  const [basket, setBasket] = useState([]);

  // Fetch data using the Fetch API
  useEffect(() => {
    fetch('https://fakestoreapi.com')
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(error));
  }, []);

  const addToBasket = (product) => {
    setBasket([...basket, product]);
  };

  return (
    <div className="home-container">
      <header>
        <h1>Our Shop</h1>
        <button className="basket-indicator">Items in Basket: {basket.length}</button>
      </header>
      
      <div className="product-grid">
        {products.map((item) => (
          <div key={item.id} className="card">
            <img src={item.image} alt={item.title} className="card-image" />
            <h3 className="card-title">{item.title.slice(0, 20)}...</h3>
            <p className="card-price">${item.price}</p>
            <button onClick={() => addToBasket(item)}>Add to Basket</button>
          </div>
        ))}
      </div>
      
      {/* Pass basket data and function via Props */}
      <Shopping basketItems={basket} />
    </div>
  );
};

export default Home;
