import React from "react";

function Checkout() {
  return (
    <div className="main">
      <h2>Your Orders</h2>

      <div className="order-box">
        <p>✔ Order #12345</p>
        <p>Status: Delivered</p>
      </div>

      <div className="order-box">
        <p>✔ Order #12346</p>
        <p>Status: Processing</p>
      </div>
    </div>
  );
}

export default Checkout;