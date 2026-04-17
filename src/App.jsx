/** @format */

import { useState } from "react";
import Header from "./Header.jsx";
import ProductList from "./ProductList.jsx";
import "./App.css";

const products = [
  { id: 1, name: "Laptop", price: 1200 },
  { id: 2, name: "Phone", price: 800 },
  { id: 3, name: "Headphones", price: 200 },
];

function App() {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = () => {
    setCartCount((count) => count + 1);
  };

  return (
    <div className="app-shell">
      <Header cartCount={cartCount} />
      <ProductList products={products} onAddToCart={handleAddToCart} />
    </div>
  );
}

export default App;
