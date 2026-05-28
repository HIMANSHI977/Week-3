
import { Link, Route, Routes } from "react-router";
import { createContext, useState } from "react";

import Home from "./Components/Home";
import Products from "./Components/Products";
import Login from "./Components/Login";
import ProductDetails from "./Components/ProductDetails";
import ProtectedRoute from "./Components/ProtectedRoute";


export const CartContext = createContext();

function App() {
  const [cart, setCart] = useState([]);

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <CartContext.Provider value={{ cart, setCart }}>
      <nav className="navbar">
        <h2 className="logo">ShopZone</h2>

        <div className="nav-links">
          <Link className="link" to="/">
            Home
          </Link>

          <Link className="link" to="/products">
            Products
          </Link>

          <Link className="link" to="/login">
            Login
          </Link>
        </div>

        <p className="cart">Cart : {cart.length}</p>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/login"
          element={<Login setIsLoggedIn={setIsLoggedIn} />}
        />

        <Route
          path="/products"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Products />
            </ProtectedRoute>
          }
        />

        <Route
          path="/product/:id"
          element={<ProductDetails />}
        />
      </Routes>
    </CartContext.Provider>
  );
}

export default App;





