const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

async function handle(res) {
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `Request failed with ${res.status}`);
  }
  return res.json();
}

export const api = {
  getProducts: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetch(`${API_BASE}/products${query ? `?${query}` : ""}`).then(handle);
  },
  getProduct: (id) => fetch(`${API_BASE}/products/${id}`).then(handle),
  getCategories: () => fetch(`${API_BASE}/categories`).then(handle),
  placeOrder: (payload) =>
    fetch(`${API_BASE}/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).then(handle),
};
