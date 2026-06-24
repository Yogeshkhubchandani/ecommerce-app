import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../api";
import { useCart } from "../CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setLoading(true);
    setAdded(false);
    api
      .getProduct(id)
      .then(setProduct)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="loading">Loading product...</div>;
  if (error) return <div className="error-msg">Couldn't load product: {error}</div>;
  if (!product) return null;

  const handleAdd = () => {
    addToCart(product, quantity);
    setAdded(true);
  };

  return (
    <section className="page-section">
      <div className="container">
        <div className="breadcrumb">
          <Link to="/">Home</Link> /{" "}
          <Link to={`/?category=${encodeURIComponent(product.category)}`}>
            {product.category}
          </Link>{" "}
          / {product.name}
        </div>

        <div className="product-detail">
          <img src={product.image} alt={product.name} />

          <div>
            <span className="product-category">{product.category}</span>
            <h1>{product.name}</h1>
            <div className="product-rating">
              <span className="stars">★★★★★</span> {product.rating} rating
            </div>
            <div className="price">${product.price.toFixed(2)}</div>

            <div className="stock-pill">
              {product.stock > 0
                ? `In stock — ${product.stock} available`
                : "Out of stock"}
            </div>

            <p className="desc">{product.description}</p>

            <div className="qty-row">
              <div className="qty-control">
                <button onClick={() => setQuantity((q) => Math.max(1, q - 1))}>
                  −
                </button>
                <span>{quantity}</span>
                <button
                  onClick={() =>
                    setQuantity((q) => Math.min(product.stock, q + 1))
                  }
                >
                  +
                </button>
              </div>
              <button
                className="btn btn-amber"
                onClick={handleAdd}
                disabled={product.stock === 0}
              >
                {added ? "Added ✓" : "Add to Cart"}
              </button>
            </div>

            {added && (
              <Link to="/cart" className="btn btn-outline">
                View Cart
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
