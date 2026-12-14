# Bharat Vastra — Indian Traditional & Contemporary Fashion Store

**Bharat Vastra** is a responsive, frontend-only static fashion e-commerce web application built with **React**, **Vite**, **React Router**, and a centralized **CSS3** design and typography system.

## Brand & Color Palette

| Color | HEX Code | CSS Variable | Usage |
|---|---|---|---|
| **Sindoor Red** | `#B32632` | `--color-primary` | Primary buttons, active navigation links, headings, brand identity |
| **Saffron** | `#E68A23` | `--color-secondary` | Secondary buttons, special offers, product badges, hover states |
| **Turmeric Yellow** | `#E7B83D` | `--color-highlight` | Discount highlights, festival promotions, rating stars |
| **Royal Purple** | `#57345C` | `--color-accent` | Secondary headings, promotional banners, supporting elements |
| **Soft Cream** | `#FFF4DF` | `--color-background` | Main website background, section & card surfaces |
| **Dark Charcoal** | `#292522` | `--color-text` | Primary text, descriptions, navigation text, footer background |

## Key Features

- **Complete Homepage**: Hero Section with floating animation, Category-Wise Product Sections (Men's, Women's, Kids' — 8 products each), Festive Offers Section with interactive coupon codes, Customer Reviews Section (6+ testimonials), About Bharat Vastra Section, Contact Section with client-side validation, and 4-Column Footer.
- **24 Unique Static Products**: 8 Men's, 8 Women's, and 8 Kids' outfits with local SVG lookbook artwork, ratings, discounts, sizes, and colors.
- **Dedicated Pages**:
  - `/` — Homepage
  - `/collections` — Complete catalog with category tabs, search, price/size/color/rating filters, and sorting
  - `/mens` — Men's Collection page
  - `/womens` — Women's Collection page
  - `/kids` — Kids' Collection page
  - `/offers` — Festive Offers & Deals page
  - `/product/:id` — Product Details page with related products
  - `/cart` — Shopping Cart with quantity controls, coupon calculation, and demo checkout
  - `/wishlist` — Saved Wishlist items persisted in `localStorage`

## Running the Application

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server** (runs on port `3000`):
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```
