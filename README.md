# Mongo Ecom

Mongo Ecom is a small Next.js marketplace app for browsing products, searching with AI, adding items to cart, and placing orders.

## What this app does

- Shows a product catalog from MongoDB
- Lets you open a product detail page
- Lets you search products with Gemini embeddings and MongoDB vector search
- Stores the cart in the browser using localStorage
- Collects checkout details and saves orders in MongoDB
- Includes a seed route to load sample products with embeddings

## Technologies used

- Next.js 16
- React 19
- MongoDB
- Mongoose
- Google Gemini API with `@google/genai`
- MongoDB vector search
- Tailwind CSS
- NextAuth is installed in the project
- localStorage for cart persistence

## Main pages

- Home: `/`
- Product details: `/product/[id]`
- Cart: `/cart`
- Checkout: `/checkout`
- About: `/about`

## API routes

- `GET /api/products` returns all products
- `POST /api/ai-search` searches products with AI embeddings
- `GET /api/seed` clears the products collection and inserts sample data
- `POST /api/orders` saves a checkout order

## Project setup

1. Install dependencies.

```bash
npm install
```

2. Create a `.env.local` file in the project root.

```bash
MONGO_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
```

3. Start the app.

```bash
npm run dev
```

4. Open the app in your browser.

```bash
http://localhost:3000
```

## Seed the database

Open this route once after the app is running:

```bash
http://localhost:3000/api/seed
```

This removes old products and inserts sample products with embeddings.

## Important note for AI search

The AI search route uses MongoDB vector search. That means your MongoDB database needs a vector index named `vector_index` on the `embedding` field of the `Product` collection.

## Project files worth remembering

- `app/page.js` handles the main product list and search UI
- `app/product/[id]/page.js` shows one product
- `app/cart/page.js` shows the cart
- `app/checkout/page.js` places orders
- `app/api/seed/route.js` inserts sample products and embeddings
- `app/api/ai-search/route.js` searches products with embeddings
- `models/Product.js` defines the product schema
- `models/Order.js` defines saved orders

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Short summary

This project is a local marketplace for Noida society residents. You can browse products, search by meaning instead of exact words, add items to the cart, and place an order with delivery details.