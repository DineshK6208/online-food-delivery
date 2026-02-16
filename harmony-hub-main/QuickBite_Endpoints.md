# QuickBite – Application Endpoints Documentation

> **Version:** 1.0  
> **Date:** 2026-02-13  
> **Stack:** React + Vite + TypeScript + Tailwind CSS

---

## Customer-Facing Routes

| # | Route | Page | Description |
|---|-------|------|-------------|
| 1 | `/` | Home | Hero banner, search bar, offer cards, category grid, top restaurants |
| 2 | `/restaurants` | Restaurant Listing | Browse all restaurants with rating, delivery time, distance, and offer badges |
| 3 | `/restaurant/:id` | Restaurant Detail | View menu by category, add/remove items to cart, see restaurant info |
| 4 | `/cart` | Cart | Review cart items, modify quantities, view price breakdown (subtotal, tax, delivery fee, total) |
| 5 | `/search` | Search | Search restaurants and dishes by keyword |
| 6 | `*` | 404 Not Found | Fallback page for unmatched routes |

---

## Component Map

| Component | Location | Purpose |
|-----------|----------|---------|
| `Navbar` | `src/components/Navbar.tsx` | Top navigation bar + mobile bottom nav with cart badge |
| `RestaurantCard` | `src/components/RestaurantCard.tsx` | Reusable card displaying restaurant info with animations |
| `NavLink` | `src/components/NavLink.tsx` | Navigation link helper |

---

## Data Models

### Restaurant
| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Unique identifier |
| `name` | string | Restaurant name |
| `image` | string | Cover image URL |
| `cuisine` | string[] | Cuisine tags |
| `rating` | number | Average rating (1–5) |
| `reviewCount` | number | Total reviews |
| `deliveryTime` | string | Estimated delivery time |
| `deliveryFee` | number | Delivery charge (₹) |
| `distance` | string | Distance from user |
| `isVeg` | boolean | Pure-veg flag |
| `isOpen` | boolean | Currently accepting orders |
| `priceForTwo` | number | Approx. cost for two (₹) |
| `offers` | string[] | Active offer labels |

### MenuItem
| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Unique identifier |
| `name` | string | Dish name |
| `description` | string | Short description |
| `price` | number | Price (₹) |
| `image` | string | Dish image URL |
| `category` | string | Menu category |
| `isVeg` | boolean | Vegetarian flag |
| `rating` | number | Dish rating |
| `isPopular` | boolean? | Popular badge |

### CartItem (extends MenuItem)
| Field | Type | Description |
|-------|------|-------------|
| `quantity` | number | Items in cart |
| `restaurantId` | string | Source restaurant |
| `restaurantName` | string | Restaurant display name |

---

## State Management

| Context | Location | Exposed Values |
|---------|----------|----------------|
| `CartContext` | `src/contexts/CartContext.tsx` | `items`, `addItem()`, `removeItem()`, `updateQuantity()`, `clearCart()`, `totalItems`, `subtotal` |

---

## Planned Endpoints (Not Yet Implemented)

| # | Route | Page | Status |
|---|-------|------|--------|
| 1 | `/login` | Unified Login | 🔲 Planned |
| 2 | `/register` | Registration | 🔲 Planned |
| 3 | `/checkout` | Checkout & Payment | 🔲 Planned |
| 4 | `/order/:id` | Order Tracking | 🔲 Planned |
| 5 | `/review/:orderId` | Ratings & Review | 🔲 Planned |
| 6 | `/profile` | User Profile | 🔲 Planned |
| 7 | `/admin/dashboard` | Admin Dashboard | 🔲 Planned |
| 8 | `/restaurant/dashboard` | Manager Dashboard | 🔲 Planned |
| 9 | `/delivery/dashboard` | Delivery Dashboard | 🔲 Planned |

---

*Generated for QuickBite Food Delivery Platform*
