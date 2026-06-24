# ShopHaven — Dummy E-Commerce Application

A full-stack demo e-commerce app (Amazon-style) with two parts:

```
ecommerce-app/
├── backend/    Spring Boot API (products, categories, orders)
└── frontend/   React app (storefront UI)
```

## Architecture

- **React frontend** — browse products, view details, manage cart, checkout.
- **Spring Boot backend** — serves product catalog & categories, validates stock,
  processes orders, and generates unique order reference numbers.

```
React (port 3000) → Spring Boot (port 5000)
```

## 1. Run the Spring Boot backend

Requires Java 17+ and Maven.

```bash
cd backend
mvn spring-boot:run
```

Runs on **http://localhost:5000**. Key endpoints:

- `GET /api/health` — health check
- `GET /api/products` — list all products (optional `?category=` or `?search=`)
- `GET /api/products/:id` — single product
- `GET /api/categories` — list of categories
- `POST /api/orders` — place an order `{ items: [{id, quantity}], customer: {name, email, address} }`
- `GET /api/orders` — list placed orders (in-memory)
- `GET /api/orders/:id` — single order by id

## 2. Run the React frontend

Requires Node.js 18+.

```bash
cd frontend
npm install
npm start
```

Runs on **http://localhost:3000** and talks to the backend at
`http://localhost:5000/api` by default. To point at a different backend URL,
create a `.env` file in `frontend/`:

```
REACT_APP_API_URL=http://localhost:5000/api
```

## Features

- Product catalog with categories, search, and product detail pages
- Shopping cart (persisted in session storage)
- Checkout flow with shipping form
- Order placed via Spring Boot backend → validated and confirmed → order
  reference returned and shown on a confirmation page
- Order history page

## Notes

This is a **dummy/demo application** — data is in-memory (resets on server
restart), there's no authentication, and payments are not processed.
