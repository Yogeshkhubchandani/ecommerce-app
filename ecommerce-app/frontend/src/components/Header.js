import React, { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useCart } from "../CartContext";
import { api } from "../api";

export default function Header() {
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("search") || "");
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    api.getCategories().then(setCategories).catch(() => setCategories([]));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/?search=${encodeURIComponent(query.trim())}`);
    } else {
      navigate("/");
    }
  };

  const activeCategory = searchParams.get("category");

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="logo">
          Shop<span className="dot">Haven</span>
        </Link>

        <form className="search-bar" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        <div className="header-links">
          <Link to="/orders">Orders</Link>
          <Link to="/cart" className="cart-link">
            Cart
            <span className="cart-badge">{totalItems}</span>
          </Link>
        </div>
      </div>

      <nav className="category-bar">
        <div className="container">
          <Link to="/" className={!activeCategory ? "active" : ""}>
            All
          </Link>
          {categories.map((c) => (
            <Link
              key={c}
              to={`/?category=${encodeURIComponent(c)}`}
              className={activeCategory === c ? "active" : ""}
            >
              {c}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
