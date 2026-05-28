# T-Shirt Shop — Next.js + Stripe + Netlify

A simple storefront for selling a single T-shirt in multiple sizes, with Stripe Checkout for payments and shipping collection. Typography: IBM Plex Mono throughout.

---

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Stripe

1. Log in to your [Stripe Dashboard](https://dashboard.stripe.com)
2. Go to **Products** → **Add Product**
3. Name it (e.g. "Classic Tee"), add a description and image
4. Add a **Price** for each size (XS, S, M, L) — same amount each, e.g. $29.99
5. Copy each **Price ID** (starts with `price_...`)

### 3. Configure environment variables

```bash
cp .env.example .env.local
```

Fill in `.env.local`:

```
STRIPE_SECRET_KEY=sk_live_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_PRICE_XS=price_...
STRIPE_PRICE_SM=price_...
STRIPE_PRICE_MD=price_...
STRIPE_PRICE_LG=price_...
NEXT_PUBLIC_URL=http://localhost:3000
```

### 4. Add your shirt image

Place a photo of your shirt at `public/shirt.png`.

### 5. Run locally

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

---

## Updating Inventory

Stock counts live in `lib/inventory.js`. Update the `stock` values as you sell shirts.

---

## Deploying to Netlify

1. Push this repo to GitHub
2. Log in to [Netlify](https://app.netlify.com) → **Add new site** → **Import from Git**
3. Go to **Site settings → Environment variables** and add all variables from `.env.example`
4. Set `NEXT_PUBLIC_URL` to your Netlify URL
5. Deploy!

---

## Project Structure

```
├── lib/
│   ├── inventory.js     # Product config & stock counts
│   └── stripe.js        # Stripe client
├── pages/
│   ├── api/
│   │   ├── checkout.js  # Creates Stripe Checkout Session
│   │   └── order.js     # Retrieves order for success page
│   ├── _app.js
│   ├── index.js         # Shop / product page
│   └── success.js       # Post-purchase confirmation
├── public/
│   └── shirt.png        # Your shirt photo (add this!)
├── styles/
│   └── globals.css      # IBM Plex Mono import + Tailwind
├── .env.example
├── netlify.toml
└── tailwind.config.js
```
