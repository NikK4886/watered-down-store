# Watered Down — SEG 3125 Assignment 4

A simplified React/Vite e-commerce prototype for athletic water bottles. The layout borrows the idea of a horizontal visual category rail from IKEA, while the black-and-white campaign presentation, large type, and high-impact hero treatment are inspired by Nike. All photographs are intentionally represented by labelled placeholders.

## What is implemented

- Responsive home page with a campaign hero, visual category rail, product cards, and promotion.
- Functional faceted search using category, maximum price, brand, colour, size, and minimum rating.
- Search input that removes unsupported special characters and explains what happened.
- Shopping cart with quantity editing, item removal, total, tax, and visible feedback.
- Four-step checkout: Information → Payment → Review → Confirmation.
- Form validation with specific recovery instructions.
- Optional post-purchase survey.
- Help and documentation page.
- GitHub Pages-safe hash navigation and relative Vite asset paths.
- Accessible labels, keyboard focus states, live feedback, and responsive layouts.

## Project structure

```text
watered-down-store/
├── index.html                  # Vite HTML entry point
├── package.json                # Scripts and dependencies
├── vite.config.js              # React plugin and GitHub Pages-safe base path
├── README.md                   # Setup, structure, and deployment instructions
├── ASSIGNMENT_MAPPING.md       # Requirement-by-requirement design explanation
└── src/
    ├── main.jsx                # Starts React and wraps the app in StoreProvider
    ├── App.jsx                 # Hash-based page selection and shared layout
    ├── styles.css              # Complete visual system and responsive CSS
    ├── components/
    │   ├── AnnouncementBar.jsx # Promotional “incite to action” language
    │   ├── CategoryRail.jsx    # IKEA-inspired visual category navigation
    │   ├── CheckoutStepper.jsx # Current/completed/remaining checkout feedback
    │   ├── FilterPanel.jsx     # Faceted-search controls
    │   ├── Footer.jsx          # Secondary navigation and prototype notice
    │   ├── Header.jsx          # Navigation, sanitized search, and cart status
    │   ├── ImagePlaceholder.jsx# Reusable replacement for every photograph
    │   ├── ProductCard.jsx     # Consistent product information and cart action
    │   └── Toast.jsx           # Blue feedback and red error messages
    ├── context/
    │   └── StoreContext.jsx    # Cart, search, totals, localStorage, and notices
    ├── data/
    │   └── products.js         # Product catalogue and filter values
    ├── hooks/
    │   └── useHashRoute.js     # GitHub Pages-compatible navigation
    └── pages/
        ├── HomePage.jsx        # Campaign-led landing page
        ├── ShopPage.jsx        # Search, filters, sort, and product grid
        ├── CartPage.jsx        # Cart review and editing
        ├── CheckoutPage.jsx    # Guided simulated purchase process
        ├── SurveyPage.jsx      # Optional communication process
        └── HelpPage.jsx        # Help and documentation heuristic
```

## Run locally

Use Node.js 20.19 or newer for the included Vite version.

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

## Build-test before submitting

```bash
npm run build
npm run preview
```

Test the production build, not only the development server.

## Deploy to GitHub Pages

1. Create a new empty GitHub repository, for example `watered-down-store`.
2. In this project folder, run:

```bash
git init
git add .
git commit -m "Create Watered Down e-commerce prototype"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/watered-down-store.git
git push -u origin main
```

3. Deploy the built site:

```bash
npm run deploy
```

4. In the repository, open **Settings → Pages**.
5. Set the source to **Deploy from a branch**, choose `gh-pages`, choose `/ (root)`, and save.
6. Wait briefly, then open the published URL GitHub displays.

The project uses `base: './'` and hash navigation, so refreshing internal sections does not create the common GitHub Pages 404 problem.

## Replace photo placeholders later

Every placeholder is created by `src/components/ImagePlaceholder.jsx`. Replace the component content with an `<img>` element or change individual component calls. Keep meaningful `alt` text for accessibility.

## Recommended screenshots for the report

1. Home page hero and visual category rail.
2. Shop page with several filters selected and result count visible.
3. Blue add-to-cart feedback message.
4. Red validation message in checkout.
5. Checkout progress indicator.
6. Review step with Edit links.
7. Confirmation page with optional survey button.
8. Help page instructions.
