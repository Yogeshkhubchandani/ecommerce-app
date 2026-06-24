import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.name} loading="lazy" />
      </Link>
      <div className="body">
        <span className="product-category">{product.category}</span>
        <Link to={`/product/${product.id}`}>
          <p className="product-name">{product.name}</p>
        </Link>
        <div className="product-rating">
          <span className="stars">★★★★★</span> {product.rating}
        </div>
        <div className="product-price-row">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <button
            className="btn btn-primary"
            onClick={() => addToCart(product, 1)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
