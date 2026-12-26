import React from "react";

function ProductCard({ product, addToCart }) {
  return (
    <div className="card">
      <img src={product.image} alt="" />

      <div className="card-body">
        <h3>{product.name}</h3>
        <p className="price">₹{product.price}</p>

        <button
          className="add-btn"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;