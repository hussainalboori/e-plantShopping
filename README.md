# Paradise Nursery Shopping Application

**Paradise Nursery** is a dynamic e-commerce shopping cart web application for an online houseplant shop, built with **React**, **Redux Toolkit**, and **Vite**.

## Features

- **Landing Page**: Welcomes visitors to Paradise Nursery with a full-bleed background image, company introduction (`AboutUs`), and a **Get Started** button.
- **Product Listing Page (`ProductList`)**:
  - Organizes **18 unique houseplants** into **3 categories** (6 unique plants per category):
    - Air Purifying Plants
    - Aromatic Fragrant Plants
    - Insect Repellent Plants
  - Displays each plant's thumbnail image, name, description, and price.
  - Interactive **Add to Cart** buttons that add items to the Redux store, update the cart badge count dynamically, and become disabled (`Added to Cart`) once added.
- **Shared Navigation Bar**: Appears on both the Product Listing and Shopping Cart pages with links to **Home**, **Plants**, and **Cart**, including a dynamic total item count icon.
- **Shopping Cart Page (`CartItem`)**:
  - Displays each cart item with thumbnail, name, unit price, and calculated item subtotal.
  - Shows the total cart amount for all selected plants.
  - Increment (`+`) and decrement (`-`) quantity controls that update totals in real time (removing an item if its quantity drops below 1).
  - **Delete** button to remove any item from the cart.
  - **Continue Shopping** button to return to the product listing page.
  - **Checkout** button displaying a "Coming Soon" message.

## Tech Stack

- React 18
- Redux Toolkit & React Redux
- Vite
- CSS3

## Getting Started

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
```

## Project Structure

- `README.md` — Project overview and documentation
- `src/App.jsx` — Paradise Nursery landing page and navigation controller
- `src/App.css` — Landing page styling including background image
- `src/AboutUs.jsx` — Company overview and mission details
- `src/CartSlice.jsx` — Redux Toolkit slice managing cart state (`addItem`, `removeItem`, `updateQuantity`)
- `src/store.js` — Redux store configuration
- `src/ProductList.jsx` — Navbar, categorized plant catalog, and Add to Cart functionality
- `src/CartItem.jsx` — Shopping cart display, quantity management, delete, continue shopping, and checkout actions
