# 🛒 ShopZen — React E-Commerce Project

A full-featured React e-commerce app built for interview preparation.

## ✅ React Concepts Used

| Concept | Where Used |
|---|---|
| `useState` | Search, filters, quantity, form |
| `useEffect` | Navbar scroll effect |
| `useContext` | Cart & Wishlist across all pages |
| `useReducer` | Cart state management |
| `useMemo` | Filtered & sorted product list |
| `useParams` | Product detail page |
| `useNavigate` | Redirect after order |
| `useSearchParams` | Category filter from URL |
| React Router v6 | All page routing |
| Custom Hooks | `useCart`, `useWishlist` |
| Context API | `CartContext`, `WishlistContext` |

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.js       # Sticky nav with cart badge
│   ├── Footer.js       # Footer
│   └── ProductCard.js  # Reusable product card
├── context/
│   ├── CartContext.js     # Cart state (useReducer)
│   └── WishlistContext.js # Wishlist state
├── data/
│   └── products.js     # Mock product data
├── pages/
│   ├── Home.js         # Hero, categories, featured
│   ├── Shop.js         # Filter, search, sort
│   ├── ProductDetail.js # Single product page
│   ├── Cart.js         # Cart with quantity control
│   └── Checkout.js     # Multi-step form + validation
└── App.js              # Routes setup
```

## 🚀 Getting Started

```bash
# 1. Extract the zip file
# 2. Open terminal in the project folder

npm install
npm start
```

App runs at: http://localhost:3000

## 🔥 Features

- 🏠 Home page with hero, categories, featured products
- 🛍️ Shop page with search, category filter, price range slider, sort
- 📦 Product detail page with quantity selector & wishlist
- 🛒 Cart with quantity update, remove, price summary
- 💳 Multi-step checkout with form validation
- ❤️ Wishlist toggle on every product
- 📱 Fully responsive (mobile-friendly)
- 🎨 Modern design with smooth animations

## 💡 Interview Talking Points

1. **Context API** — used for global state (cart, wishlist) without Redux
2. **useReducer** — for complex cart state with multiple actions
3. **useMemo** — for performance optimization on product filtering
4. **React Router v6** — nested routes, useParams, useNavigate, useSearchParams
5. **Component reusability** — ProductCard used in 3 different pages
6. **Custom hooks** — `useCart` and `useWishlist` for clean code

Good luck in your interview! 🚀
