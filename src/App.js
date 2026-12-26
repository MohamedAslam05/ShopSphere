import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Checkout from "./pages/Checkout";
import Profile from "./pages/Profile";

import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState("");

  // load cart
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("cart"));
    if (Array.isArray(stored)) setCart(stored);
  }, []);

  // save cart
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // toast auto hide
  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => setToast(""), 2000);
      return () => clearTimeout(t);
    }
  }, [toast]);

  // cart logic
  const addToCart = (product) => {
    const exist = cart.find(i => i.id === product.id);

    if (exist) {
      setCart(cart.map(i =>
        i.id === product.id ? { ...i, qty: i.qty + 1 } : i
      ));
      setToast("Item quantity updated in cart");
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
      setToast("Item successfully added to cart");
    }
  };

  const increaseQty = (id) => {
    setCart(cart.map(i =>
      i.id === id ? { ...i, qty: i.qty + 1 } : i
    ));
    setToast("Item quantity increased");
  };

  const decreaseQty = (id) => {
    setCart(cart.map(i =>
      i.id === id && i.qty > 1
        ? { ...i, qty: i.qty - 1 }
        : i
    ));
    setToast("Item quantity decreased");
  };

  const removeItem = (id) => {
    setCart(cart.filter(i => i.id !== id));
    setToast("Item removed from cart");
  };

  return (
    <div>
      {!user ? (
        <Login setUser={setUser} />
      ) : (
        <BrowserRouter>
          <Navbar setUser={setUser} />

          <Routes>
            <Route path="/" element={<Home addToCart={addToCart} />} />

            <Route
              path="/cart"
              element={
                <Cart
                  cart={cart}
                  increaseQty={increaseQty}
                  decreaseQty={decreaseQty}
                  removeItem={removeItem}
                />
              }
            />

            <Route path="/checkout" element={<Checkout />} />
            <Route path="/profile" element={<Profile />} />

            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </BrowserRouter>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

export default App;