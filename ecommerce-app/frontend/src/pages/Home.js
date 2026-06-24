import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { api } from "../api";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const category = searchParams.get("category") || "";
  const search = searchParams.get("search") || "";

  useEffect(() => {
    setLoading(true);
    setError(null);
    const params = {};
    if (category) params.category = category;
    if (search) params.search = search;

    api
      .getProducts(params)
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [category, search]);

  const heading = search
    ? `Results for "${search}"`
    : category
    ? category
    : "Today's picks";

  return (
    <>
      {!category && !search && (
        <section className="hero">
          <div className="container">
            <span className="hero-eyebrow">Free returns · Fast shipping</span>
            <h1>Everything you didn't know you needed, in one cart.</h1>
            <p>
              Browse electronics, home goods, books, and more — all in one
              place. New deals added every day.
            </p>
          </div>
        </section>
      )}

      <section className="page-section">
        <div className="container">
          <div className="section-heading">
            <h2>{heading}</h2>
            <span>{products.length} item{products.length !== 1 ? "s" : ""}</span>
          </div>

          {loading && <div className="loading">Loading products...</div>}
          {error && (
            <div className="error-msg">
              Couldn't load products: {error}. Make sure the Spring Boot
              backend is running on port 5000.
            </div>
          )}

          {!loading && !error && products.length === 0 && (
            <div className="empty-state">
              <h2>No products found</h2>
              <p>Try a different search term or category.</p>
            </div>
          )}

          {!loading && !error && products.length > 0 && (
            <div className="product-grid">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
