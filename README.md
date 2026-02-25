# Chuks Kitchen — Frontend Deliverable

LIVE-DEMO: https://bennyhill-w.github.io/TrueMinds-frontend-deliverable/

**Project Overview**

This repository contains a responsive frontend implementation of the Figma food-ordering UI provided for the TrueMinds deliverable. It includes a single-page hero (`index.html`) and multiple supporting screens that replicate the Figma screens (home, food list, details, cart, payment, order-completion, signin, signup, summary, loading).

**Tech Stack Used**

- HTML5 (semantic elements)
- CSS3 (vanilla; separate stylesheet per page + global `css/style.css`)
- JavaScript (vanilla) — `js/script.js` for small UI behaviors
- Google Fonts for typography
- Static assets: `assets/img/` and `assets/svg/` (Figma-exported images)

**Responsive Strategy**

The project was built using a desktop-first approach. Media queries were added to adapt layouts for tablet and mobile breakpoints. Layout shifts were handled using Flexbox and Grid adjustments rather than duplicating components.

**Screens Implemented**

1. Landing (index)
2. Home
3. Food List
4. Food Details
5. Cart
6. Payment
7. Order Completion
8. Sign In
9. Sign Up
10. Order Summary
11. Loading Screen

**Project Structure**

- `index.html` — Landing / hero page
- `home.html`, `foodlist.html`, `details.html`, `cart.html`, `payment.html`, `order-completion.html`, `signin.html`, `signup.html`, `summary.html`, `loading.html` — additional screens
- `css/` — page-specific CSS files and `style.css` for shared rules
- `js/script.js` — small interactive behaviors
- `assets/img/`, `assets/svg/` — exported assets from the Figma file

Open the files directly in a browser to preview, or serve the folder with a simple HTTP server (example commands below).

**Design Interpretation & Implementation Notes**

- Layout: Figma layouts were translated using CSS Grid and Flexbox. Breakpoints use simple media queries to switch between stacked (mobile) and split/grid (tablet/desktop) layouts.
- Components: headers, hero, feature grid, CTAs, and footer are implemented using semantic tags (`header`, `main`, `footer`, `picture`).
- Typography: Google Fonts were used to approximate the Figma fonts; exact font weights were chosen when available.
- Images: Figma-exported images are placed in `assets/img/`. Where the Figma design was unclear (exact spacing / responsive cutoffs), I made conservative, readable choices to preserve hierarchy and accessibility.

**Known Issues & Assumptions**

- `index.html` originally referenced image paths with `../assets/...` which breaks when opening from the project root; paths should be `assets/...`. Check other HTML files for similar relative-path issues.
- No backend or APIs are required per the brief — the project is intentionally static.
- Accessibility: basic semantic markup is present; more ARIA attributes and keyboard focus management would improve accessibility.

**Limitations & Improvements**

**Current Limitations**

- The project is fully static as required by the brief. There is no backend, database, or API integration.
- Authentication pages (Sign In / Sign Up) are UI-only and do not perform real validation.
- Cart, payment, and order-completion pages visually represent functionality but do not process or store real data.
- Navigation between screens is handled using standard anchor links; there is no dynamic routing.
- State management (e.g., cart updates, user sessions) is not implemented.
- Accessibility enhancements such as ARIA attributes and advanced keyboard interaction could be improved.

**What I Would Improve**

- Implement proper client-side form validation for authentication and checkout forms.
- Improve accessibility by adding ARIA labels, better focus states, and improved keyboard navigation.
- Ensure more precise spacing alignment across all screens to match the Figma design even more closely.
- Refactor repeated layout sections (such as headers and footers) into reusable components if migrating to a framework like React.
- Add clearer UI feedback states (e.g., empty cart, invalid input, loading states).

**What I Would Optimize**

- Optimize image assets using modern formats (e.g., WebP) and implement responsive srcset.
- Reduce CSS duplication by consolidating shared styles into reusable utility classes.
- Minify CSS and JavaScript for production deployment.
- Implement lazy-loading for non-critical images to improve performance.
- Conduct a full responsiveness audit across more device sizes.

**Features I Would Add (If Extended Beyond the Brief)**

- Backend integration for authentication and user management.
- Functional cart system with dynamic total calculation and item quantity updates.
- Payment gateway integration (e.g., Paystack or Stripe).
- Order tracking system with real-time status updates.
- User dashboard with order history.
- Admin dashboard for meal management.
- Search and filtering functionality for browsing meals.

**How to Preview Locally**

1. Open `index.html` in your browser (double-click or use your editor Preview).
2. Or serve the folder and open http://http://127.0.0.1:5500/:


**Notes for the Next Developer**

- Start by reviewing `css/style.css` for global rules and the per-page CSS files for page-specific overrides.
- If you clone this repo into a subfolder, verify all image paths in HTML files — they expect `assets/...` at the project root.


