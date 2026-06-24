import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../CartContext";

export default function Cart() {
  const { items, removeFromCart, updateQuantity, totalPrice } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="empty-state">
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added anything yet.</p>
            <Link to="/" className="btn btn-primary" style={{ marginTop: 16, display: "inline-block" }}>
              Start Shopping
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const shipping = totalPrice > 50 ? 0 : 4.99;
  const tax = totalPrice * 0.08;
  const grandTotal = totalPrice + shipping + tax;

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-heading">
          <h2>Your Cart</h2>
          <span>{items.length} item{items.length !== 1 ? "s" : ""}</span>
        </div>

        <div className="cart-layout">
          <div>
            {items.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div className="info">
                  <span className="cat">{item.category}</span>
                  <h3>{item.name}</h3>
                  <div className="qty-control">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="price-col">
                  <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                  <button
                    className="remove-link"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="summary-card">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="summary-row">
              <span>Estimated tax</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>${grandTotal.toFixed(2)}</span>
            </div>
            <button
              className="btn btn-amber btn-block"
              style={{ marginTop: 14 }}
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
