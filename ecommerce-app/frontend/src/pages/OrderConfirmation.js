import React from "react";
import { useLocation, Link, Navigate } from "react-router-dom";

export default function OrderConfirmation() {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return <Navigate to="/" replace />;
  }

  return (
    <section className="page-section">
      <div className="container">
        <div className="confirmation">
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: 28 }}>
            Thanks{order.customer?.name ? `, ${order.customer.name}` : ""} — your order is confirmed!
          </h2>
          <p>We've received your order and it's being processed.</p>
          <div className="ref">{order.orderReference || `Order #${order.id}`}</div>
          <p>
            Status: <strong>{order.status}</strong>
          </p>
          <p>
            Total charged: <strong>${order.total}</strong>
          </p>
          <Link to="/" className="btn btn-primary" style={{ marginTop: 20, display: "inline-block" }}>
            Continue Shopping
          </Link>
        </div>
      </div>
    </section>
  );
}
