# Knappens Garnaffär

A small, made-up Swedish yarn shop built as Project 4 in the frontend module of Lexicon's .NET developer course. The shop is named after Knappen, a tuxedo cat. All brands and products are invented, no real purchases are made, and there is no backend.

## Features

- Pages with React Router: Home, Products (`/produkter`), Cart (`/varukorg`) and Terms (`/kopvillkor`)
- Navbar with a cart counter, and a footer on every page
- Nine invented yarns in three categories: cotton, wool and sock yarn (75% wool, 25% nylon)
- Product popup with facts, quantity picker and a buy button (close with ×, Escape or a click outside)
- Cart with line totals, total sum, remove buttons and a "complete purchase" popup
- Responsive layout (CSS Grid and Flexbox) for desktop, tablet and mobile
- All UI text in Swedish, prices in SEK

## Technologies

- React 19 (JavaScript) with Vite
- React Router
- Plain CSS, one file per component, with a shared color palette (`src/styles/colors.css`)

## Project structure

```
src/
  assets/      images (Knappen and the generic yarn ball)
  components/  Navbar, Footer, Layout, Modal, ProductCard, ProductDetail, QuantityPicker
  context/     cart state (React Context + useReducer)
  data/        hardcoded categories and products
  pages/       Home, ProductOverview, Cart, Terms, NotFound
  styles/      color palette and global styles
  utils/       price formatting
```

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build in dist/
npm run preview  # preview the production build
npm run lint     # lint with oxlint
```

# Knappens Garnaffär

A small, made-up Swedish yarn shop built as Project 4 in the frontend module of Lexicon's .NET developer course. The shop is named after Knappen, a tuxedo cat. All brands and products are invented, no real purchases are made, and there is no backend.

## Features

- Pages with React Router: Home, Products (`/produkter`), Cart (`/varukorg`) and Terms (`/kopvillkor`)
- Navbar with a cart counter, and a footer on every page
- Nine invented yarns in three categories: cotton, wool and sock yarn (75% wool, 25% nylon)
- Product popup with facts, quantity picker and a buy button (close with ×, Escape or a click outside)
- Cart with line totals, total sum, remove buttons and a "complete purchase" popup
- Responsive layout (CSS Grid and Flexbox) for desktop, tablet and mobile
- All UI text in Swedish, prices in SEK

## Technologies

- React 19 (JavaScript) with Vite
- React Router
- Plain CSS, one file per component, with a shared color palette (`src/styles/colors.css`)

## Project structure

```
src/
  assets/      images (Knappen and the generic yarn ball)
  components/  Navbar, Footer, Layout, Modal, ProductCard, ProductDetail, QuantityPicker
  context/     cart state (React Context + useReducer)
  data/        hardcoded categories and products
  pages/       Home, ProductOverview, Cart, Terms, NotFound
  styles/      color palette and global styles
  utils/       price formatting
```

## Getting started

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build in dist/
npm run preview  # preview the production build
npm run lint     # lint with ESLint
```

## Deployment

The site is hosted on Azure Static Web Apps (Free plan), built from GitHub by a GitHub Actions workflow that Azure creates.

- App location: the folder that holds `package.json` (`/` or `client`)
- Output location: `dist`
- `public/staticwebapp.config.json` sends every page URL to `index.html`, so React Router routes like `/varukorg` work on reload.
