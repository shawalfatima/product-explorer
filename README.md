# Product Explorer App

React Web Development Assignment 2. A mini e-commerce product explorer using the DummyJSON public API, React Router, Context API, useReducer and localStorage.

## Setup

1. Install Node.js 22 LTS (or a compatible Node.js version) from https://nodejs.org/.
2. Open this folder in VS Code.
3. Open the integrated terminal and run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). Internet access is required to fetch the product catalog and images.

To create a production build, run `npm run build`. To preview that build, run `npm run preview`.

## Features

- Product cards with images, prices and loading/error messages.
- Search by product title with a custom 500ms debounce hook.
- Category filtering, combined with search.
- Dynamic product details at `/product/:id` using React Router.
- Cart using Context API and useReducer (add, remove and update quantity).
- Navbar displays total quantities, not just distinct products.
- Cart persists in browser localStorage.
- Responsive plain CSS styling.

## Structure

```text
src/
  components/
    Navbar.jsx
    ProductCard.jsx
  hooks/
    useDebounce.js
    useFetch.js
  context/
    CartContext.jsx
    cartReducer.js
  pages/
    Products.jsx
    ProductDetail.jsx
    Cart.jsx
  App.jsx
  main.jsx
  style.css
```



## Screenshots

### Product Listing
![Product Listing](screenshots/products.png)

### Search Results
![Search Results](screenshots/search.png)

### Category Filter
![Category Filter](screenshots/filter.png)

### Product Details
![Product Details](screenshots/details.png)

### Shopping Cart
![Shopping Cart](screenshots/cart.png)

## Manual testing checklist

- Open the home page and check the product cards load.
- Type a product name; verify results change after about 500ms.
- Select a category and check that search and category work together.
- Open a product card's details and verify the URL contains its ID.
- Add the same product twice and verify the cart count increases to 2.
- Increase and decrease quantity; check the total price and navbar count.
- Refresh the browser and check the cart is still saved.
- Remove the product and verify the empty cart message.
- Disable network access and reload to check the error message.

## GitHub submission

Create an empty repository on GitHub named `product-explorer`, then run the following from this project folder (replace YOUR-USERNAME with your own username):

```bash
git init
git add .
git commit -m "Complete React product explorer assignment"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/product-explorer.git
git push -u origin main
```

Submit the repository URL. Optional: import the repository into Vercel or Netlify, use `npm run build` as the build command and `dist` as the output directory. The included routing configurations support refreshing detail and cart URLs.

## Viva notes

- `useState` stores search and selected category values.
- `useEffect` fetches API data, manages the debounce timer and saves cart changes.
- `useDebounce` cancels its old timer whenever the input changes; the value updates 500ms after typing stops.
- `useParams` reads the `id` from the current URL.
- `createContext` and `useContext` share the cart with the navbar and pages.
- `useReducer` calls a reducer to compute new cart state based on an action.
- `localStorage` stores JSON text. `JSON.stringify` saves the array and `JSON.parse` reads it back.
- `filter` selects matching items, `map` renders cards or updates an item, and `reduce` calculates total quantity and price.
