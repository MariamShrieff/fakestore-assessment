# Fake Store – Frontend Technical Assessment (Next.js + Tailwind)

React/Next.js app built for the *Frontend Technical Assessment* using **Fake Store API**.

## ✅ Features implemented

### 1) Product Listing
- Fetches products from `GET /products`
- Shows image, title, price, category
- Client-side sorting:
  - Price (asc/desc)
  - Category (filter)
- Pagination (10 items/page)
- Loading + error + empty states
- Add to Cart from listing

### 2) Product Details
- `GET /products/:id`
- Shows full product info + Back button
- Add to Cart from details

### 3) Create Product
- Protected route (requires login)
- Form with validation:
  - title, description, price (positive), category, image URL
- Categories fetched from `GET /products/categories`
- Submits with `POST /products`
- Submission loading + success toast + error state

### Bonus
#### Cart
- Protected route
- Quantity update, remove item, total price

#### Authentication
- Login uses `POST /auth/login` (Fake Store API)
- Signup is **mocked locally** (Fake Store API doesn’t provide a real signup endpoint):
  - creates a local user record and then allows login screen
- Auth + cart are persisted to localStorage
- Header shows logged-in username + logout

---

## Tech Stack
- **Next.js (App Router)** + **TypeScript**
- **TailwindCSS**
- **Zustand** for state (auth + cart) with persistence
- **Axios** for API calls
- **react-hook-form + zod** for form validation
- **next/image** for performance

---

## Project Structure (Architecture)

```
app/
  layout.tsx
  page.tsx
  products/
    page.tsx               # server: fetch products
    ProductsClient.tsx     # client: sorting/pagination/cart actions
    [id]/page.tsx          # server: fetch product details
  cart/page.tsx            # client + protected
  create-product/page.tsx  # client + protected
  login/page.tsx
  signup/page.tsx
components/
  Header.tsx
  ProductCard.tsx
  Pagination.tsx
  SortBar.tsx
  ui/ (small reusable UI pieces)
lib/
  api.ts
  types.ts
  utils.ts
store/
  auth.ts
  cart.ts
```

**Why this architecture?**
- Data fetching for listing/details is done on the server where possible (faster first render, good SEO).
- Interactions (sorting, pagination, cart, forms) are client components.
- State is centralized with Zustand, persisted for good UX.

---

## Performance / SEO / Accessibility
- Uses `next/image` (lazy loading + optimized images)
- Semantic HTML + accessible labels
- Focus-visible styles
- `metadata` in pages and meaningful titles
- Avoids unnecessary re-renders with memoization where useful (cart calculations, derived lists)

---

## Getting Started

### 1) Install
```bash
npm install
```

### 2) Run
```bash
npm run dev
```

Open: http://localhost:3000

### 3) Build
```bash
npm run build
npm run start
```

---

## Notes about Fake Store API auth
- The API login expects specific demo credentials to work reliably (per their docs/examples).  
- This project stores the returned `token` and treats it as authenticated state.

If the API is down / rate limited, you’ll still see graceful error messages.

---

## Possible improvements (if more time)
- Real server-side route protection using cookies + middleware
- React Query/SWR for client caching
- Skeleton loaders
- Unit tests for store and utils



### Animations
- Uses **Framer Motion** for page entrance + card stagger animations.


### Offline fallback
- If FakeStore API is unreachable, the app falls back to local mock products and still supports adding products via Dashboard (saved in localStorage).

### Pages
- /products (list)
- /products/[id] (details)
- /login, /signup
- /cart (protected)
- /dashboard (protected, add products locally)
- /user (protected profile)


### Images fallback
- Remote images may be blocked by network/proxy. The UI uses a SafeImage component that falls back to `/placeholder.svg` on load errors.


### Note
- `SafeImage` uses native `<img>` to avoid Next.js remote image host restrictions (some networks block/alter external images).


### Dashboard management
- Dashboard supports deleting a single custom product or deleting all custom products.
