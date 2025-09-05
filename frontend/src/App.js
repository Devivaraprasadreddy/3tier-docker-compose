import React from "react";
import Signup from "./components/Signup";
import Login from "./components/Login";
import ProductList from "./components/ProductList";

function App() {
  return (
    <div>
      <h1>E-Commerce App</h1>
      <Signup />
      <Login />
      <ProductList />
    </div>
  );
}

export default App;
