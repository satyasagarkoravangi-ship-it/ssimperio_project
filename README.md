# SS IMPERIO — THE ART OF ROYAL FASHION

A modern, international luxury fashion e-commerce platform built with **HTML5**, **CSS3**, **Vanilla JavaScript**, and a full **Firebase** integration bridge (`firebase-config.js`) for **Firebase Authentication**, **Cloud Firestore**, **Firebase Storage**, and **Firebase Hosting** / **Netlify** (with automatic `localStorage` demo fallback before live Firebase keys are added).

## 1. Brand & Design System

- **Brand Name:** SS IMPERIO
- **Tagline:** THE ART OF ROYAL FASHION
- **Primary Color:** Deep Black (`#101010`)
- **Secondary Color:** Champagne Gold (`#C6A15B`)
- **Background:** Ivory (`#F8F6F0`) & Crisp White (`#FFFFFF`)
- **Typography:** `Playfair Display` (luxury editorial headings) & `Inter` (clean modern UI & body)

## 2. Complete Folder Structure

```text
ss/
├── index.html               # Homepage (Animated Hero, Men/Women, Trending, New Arrivals, Best Sellers, Premium, Seasonal, Promos, Reviews, Newsletter)
├── style.css                # Complete luxury design system, animations, Cart Drawer & responsive breakpoints
├── products.js              # 71 curated products across Men, Women, Accessories, Kids, Home & Beauty + 22 Collections
├── firebase-config.js       # Dynamic Firebase v10 Compat SDK loader & Auth / Firestore / Storage bridge
├── script.js                # Navigation, Search, Filters, Sort, Cart Drawer, Zoom, Auth, Checkout, Tracking & Admin Reports
├── firebase.json            # Firebase Hosting, Firestore & Storage configuration
├── firestore.rules          # Role-based Cloud Firestore security rules (admin custom claim protected)
├── storage.rules            # Firebase Storage security rules for admin product image uploads
├── README.md                # Architecture, Firebase setup & deployment guide
├── pages/
│   ├── men.html             # Men's Collection (Oversized & Premium Tees, Polos, Shirts, Jeans, Trousers, Hoodies, Blazers, Jackets, Ethnic)
│   ├── women.html           # Women's Collection (Tops, Dresses, Co-ord Sets, Ethnic Wear, Kurtis, Jeans, Trousers, Party & Premium)
│   ├── accessories.html     # Accessories (Watches, Handbags, Wallets, Shoes, Sneakers, Belts, Sunglasses)
│   ├── collections.html     # All 11+ Trending, Seasonal (Summer/Winter/Festive) & Budget Collections
│   ├── product.html         # Product Details (Gallery, Pointer-Tracking Image Zoom, Size Guide, Reviews, Related & Recently Viewed)
│   ├── wishlist.html        # Saved Wishlist
│   ├── cart.html            # Shopping Bag & Promo Coupons
│   ├── checkout.html        # Checkout Flow with Delivery Validation & Payment Gateway Placeholder Notice
│   ├── login.html           # Customer Sign In & Forgot/Reset Password
│   ├── register.html        # Customer Account Registration
│   ├── profile.html         # Customer Profile, IMPERIO Rewards, Saved Addresses & Logout
│   ├── orders.html          # Order History
│   ├── tracking.html        # Live Order Tracking Timeline
│   ├── admin.html           # Admin Dashboard (Analytics & CSV Sales Reports, Products & Image Upload, Categories, Inventory, Orders, Customers, Coupons, Banners, Reviews)
│   ├── contact.html         # Contact Us, Shipping Info & Interactive FAQ
│   └── (plus about.html, shop.html, sarees.html, kids.html, watches.html, shoes.html, home-needs.html, beauty.html, user.html, collection.html, new-arrivals.html, trending.html, royal.html, privacy-policy.html, return-policy.html, terms.html)
└── assets/images/           # Optimized campaign, product, saree, kids, watch, shoe, beauty & accessory imagery
```

## 3. Core JavaScript Capabilities (`script.js` & `firebase-config.js`)

- **Catalogue & Filtering (`products.js`, `script.js`):** 71 products synced to `localStorage` (`ss_imperio_catalog_v5`), multi-axis filters (Gender, Category + umbrella category aliases, Brand, Price including Under ₹499 & Under ₹999, Size `XS–XXL`, Color swatches), Search with Trending toggle, and 7-mode Sort.
- **Shopping Experience & Animations (`style.css`, `script.js`):** Slide-over Shopping Cart Drawer (`#cart-drawer`), add-to-cart badge pop & toast notifications, interactive hover/click Product Image Zoom (`#pdp-main-wrap`), Quick View modal, Side-by-Side Compare tray, Related & Recently Viewed Products, and lightweight `IntersectionObserver` scroll reveals (`initScrollReveal`).
- **Authentication (`initAuthPage`, `initProfilePage`, `SS_FIREBASE_BRIDGE`):** Customer Registration, Sign In, Logout, Profile Management, and Forgot / Reset Password connected to Firebase Authentication when configured (falling back cleanly to LocalStorage Demo mode otherwise).
- **Admin Dashboard (`initAdminPage`):** Revenue Analytics & downloadable CSV Sales / Orders Reports, Product Add/Edit/Delete with Firebase Storage / DataURL Image Upload, Inventory stock steppers, Custom Category management, Order status updates, Customer directory, Discount coupon manager, Homepage Banner editor, and Review moderation.

## 4. Firebase Configuration & Step-by-Step Setup

### Security Best Practices
- **Never** commit Firebase Admin SDK private keys (`serviceAccountKey.json`), admin passwords, or secret API tokens to frontend files.
- Public Firebase Web App keys only identify your project; real write protection is enforced server-side via [`firestore.rules`](firestore.rules), [`storage.rules`](storage.rules), and Firebase **Custom Claims** (`admin: true`).

### Step-by-Step Setup
1. **Create a Firebase Project:** Go to [console.firebase.google.com](https://console.firebase.google.com/) and create a new project (e.g. `ss-imperio`).
2. **Enable Services:**
   - **Authentication:** Go to *Build → Authentication → Sign-in method* and enable **Email/Password**.
   - **Cloud Firestore:** Go to *Build → Firestore Database → Create database* (choose your preferred region).
   - **Firebase Storage:** Go to *Build → Storage → Get started*.
3. **Register Web App & Paste Config:**
   - Open *Project Settings → Your apps → Web (`</>`)*.
   - Copy the `firebaseConfig` object into `FIREBASE_CONFIG` inside `firebase-config.js` (`apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`).
   - Once valid keys are present, `firebase-config.js` automatically loads Firebase v10 Compat SDKs (`app`, `auth`, `firestore`, `storage`) across every page.
4. **Deploy Security Rules:**
   ```bash
   npm install -g firebase-tools
   firebase login
   firebase use <your-project-id>
   firebase deploy --only firestore:rules,storage
   ```
5. **Grant Admin Role via Firebase Admin SDK (Server/CLI Only — never frontend):**
   Run a one-off local Node script using your server-side service account outside this repository to set `{ admin: true }` custom claims on your admin user UID (`admin.auth().setCustomUserClaims(uid, { admin: true })`).

## 5. Local Testing & Hosting Deployment

### Run Locally
1. Open `c:\Users\ACER\Desktop\ss` in VS Code and run **Live Server** (`index.html`), or serve via any static HTTP server (`npx serve .` or `firebase serve`).
2. Open pages across **Home**, **Men**, **Women**, **Product Details** (test pointer zoom), **Cart Drawer**, **Login / Register / Forgot Password**, **Profile**, and **Admin Dashboard** (test product upload & CSV Sales Report export).

### Deploy to Firebase Hosting
```bash
firebase deploy
```

### Deploy to Netlify
- Drag-and-drop `c:\Users\ACER\Desktop\ss` into **Netlify Drop**, or connect the Git repository with build command *(none)* and publish directory `.`.
