# Paradise Nursery 🌿

A React + Redux shopping application for browsing and purchasing house plants.

## Project Name
**Paradise Nursery** — Where Green Meets Serenity

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm

### Installation

```bash
npm install
npm start
```

The app will open at `http://localhost:3000`.

## Project Structure

```
src/
├── components/
│   ├── AboutUs.jsx          # About the company
│   ├── CartItem.jsx         # Shopping cart page
│   └── ProductList.jsx      # Plant catalog grouped by category
├── store/
│   └── CartSlice.jsx        # Redux slice for shopping cart
├── App.css                  # Background image for landing page
└── App.jsx                  # Landing page with company name & Get Started button
```

## Features

- **Landing page** with company name, about info, and Get Started button
- **About Us** section with company description
- **Product listing** grouped into 3+ categories (6+ plants each)
- **Add to Cart** — button disables and shows "Added to Cart" when item is in cart
- **Cart icon** in navbar updates live with total item count
- **Navbar** with Home, Plants, and Cart links on all pages
- **Shopping cart** with per-item quantity controls (+ / −)
- **Delete** removes item from cart
- **Total cost** shown per item and overall
- **Continue Shopping** returns to product listing
- **Checkout** shows "Coming Soon" message

## Tech Stack

- React 18
- Redux Toolkit
- React Redux
