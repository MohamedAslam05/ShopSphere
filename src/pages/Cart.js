import React from "react";

function Cart({ cart, increaseQty, decreaseQty, removeItem }) {
  return (
    <div>
      <h2>Cart</h2>

      {cart.map(item => (
        <div className="cart-item" key={item.id}>
          <img src={item.image} alt="" />
          <h4>{item.name}</h4>

          <div className="qty">
            <button onClick={()=>decreaseQty(item.id)}>-</button>
            {item.qty}
            <button onClick={()=>increaseQty(item.id)}>+</button>
          </div>

          <button onClick={()=>removeItem(item.id)}>Remove</button>
        </div>
      ))}
    </div>
  );
}

export default Cart;