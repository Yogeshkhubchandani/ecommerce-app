import React, { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { useCart } from "../CartContext";
import { api } from "../api";

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", address: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  if (items.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  const shipping = totalPrice > 50 ? 0 : 4.99;
  const tax = totalPrice * 0.08;
  const grandTotal = totalPrice + shipping + tax;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const order = await api.placeOrder({
        items: items.map((i) => ({ id: i.id, quantity: i.quantity })),
        customer: form,
      });
      clearCart();
      navigate("/order-confirmation", { state: { order } });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-heading">
          <h2>Checkout</h2>
        </div>

        <div className="checkout-grid">
          <form className="form-card" onSubmit={handleSubmit}>
            <h2>Shipping Details</h2>

            <div className="form-group">
              <label htmlFor="name">Full name</label>
              <input
                id="name"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Jane Doe"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="jane@example.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="address">Shipping address</label>
              <input
                id="address"
                name="address"
                required
                value={form.address}
                onChange={handleChange}
                placeholder="123 Main St, Springfield"
              />
            </div>

            {error && <div className="error-msg" style={{ padding: "0 0 14px" }}>{error}</div>}

            <button className="btn btn-amber btn-block" type="submit" disabled={submitting}>
              {submitting ? "Placing order..." : `Place Order — $${grandTotal.toFixed(2)}`}
            </button>
          </form>

          <div className="summary-card">
            <h3>Order Summary</h3>
            {items.map((item) => (
              <div className="summary-row" key={item.id}>
                <span>{item.name} × {item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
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
          </div>
        </div>
      </div>
    </section>
  );
}
