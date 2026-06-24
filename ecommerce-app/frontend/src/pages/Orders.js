import React, { useEffect, useState } from "react";

const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${API_BASE}/orders`)
      .then((res) => res.json())
      .then(setOrders)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-heading">
          <h2>Order History</h2>
        </div>

        {loading && <div className="loading">Loading orders...</div>}
        {error && <div className="error-msg">Couldn't load orders: {error}</div>}

        {!loading && !error && orders.length === 0 && (
          <div className="empty-state">
            <h2>No orders yet</h2>
            <p>Orders you place will show up here.</p>
          </div>
        )}

        {!loading && orders.length > 0 && (
          <div className="form-card">
            {orders
              .slice()
              .reverse()
              .map((order) => (
                <div className="cart-item" key={order.id}>
                  <div className="info">
                    <h3>Order #{order.id}</h3>
                    <span className="cat">{order.orderReference}</span>
                    <p style={{ fontSize: 13, color: "var(--muted)", margin: "4px 0 0" }}>
                      {new Date(order.createdAt).toLocaleString()} · {order.items.length} item(s) · {order.status}
                    </p>
                  </div>
                  <div className="price-col">
                    <strong>${order.total}</strong>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </section>
  );
}
