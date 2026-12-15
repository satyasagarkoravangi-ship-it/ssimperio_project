/* ==========================================================================
   SS IMPERIO — THE ART OF ROYAL FASHION
   Unified Storefront, AI Style Assistant, Compare, Rewards, Orders & Admin JS
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- LocalStorage Keys ---------- */
  const STORAGE_KEYS = {
    CART: 'ss_imperio_cart',
    WISHLIST: 'ss_imperio_wishlist',
    COMPARE: 'ss_imperio_compare',
    COUPON: 'ss_imperio_coupon',
    COUPONS_LIST: 'ss_imperio_coupons',
    CATALOG: 'ss_imperio_catalog_v7',
    CUSTOM_CATS: 'ss_imperio_custom_cats',
    USERS: 'ss_imperio_users',
    SESSION: 'ss_imperio_session',
    ADDRESSES: 'ss_imperio_addresses',
    NEWSLETTER: 'ss_imperio_newsletter',
    ORDERS: 'ss_imperio_orders',
    RECENT: 'ss_imperio_recent',
    REVIEWS: 'ss_imperio_reviews',
    BANNERS: 'ss_imperio_banners'
  };

  /* ---------- Default Coupons & Banners ---------- */
  const DEFAULT_COUPONS = {
    ROYAL10: { type: 'percent', value: 10, minSubtotal: 0, label: '10% Royal Privilege', active: true },
    IMPERIO15: { type: 'percent', value: 15, minSubtotal: 1500, label: '15% off on ₹1,500+', active: true },
    WELCOME100: { type: 'flat', value: 100, minSubtotal: 799, label: '₹100 off on ₹799+', active: true }
  };

  const DEFAULT_BANNERS = [
    {
      id: 'banner-1',
      eyebrow: 'Royal Privilege Offer',
      title: '15% Off Palace Eveningwear',
      copy: 'Enjoy 15% privilege savings on orders ₹1,500 and above with promo code IMPERIO15.',
      ctaText: 'Shop Royal Edit',
      ctaLink: 'pages/collections.html?collection=royal'
    },
    {
      id: 'banner-2',
      eyebrow: 'Festive Bridal & Family',
      title: 'Sarees, Sherwanis & Luxury Accessories',
      copy: 'Coordinated royal ensembles crafted in Banarasi silk, velvet, gold chronographs, and fine leather.',
      ctaText: 'Explore Sarees',
      ctaLink: 'pages/sarees.html'
    }
  ];

  /* ---------- Base Static Seed Data from products.js ---------- */
  const DATA = window.SS_IMPERIO_DATA || null;
  const BASE_PRODUCTS = DATA && Array.isArray(DATA.PRODUCTS) ? DATA.PRODUCTS : [];
  const CATEGORY_GROUPS = DATA && Array.isArray(DATA.CATEGORY_GROUPS) ? DATA.CATEGORY_GROUPS : [];
  const COLLECTION_INFO = DATA && DATA.COLLECTION_INFO ? DATA.COLLECTION_INFO : {};

  /* ---------- Filter Constants ---------- */
  const COLOUR_FILTERS = [
    { family: 'All', label: 'All', hex: null },
    { family: 'Black', label: 'Black', hex: '#101010' },
    { family: 'Ivory', label: 'Ivory', hex: '#F5F0E6' },
    { family: 'Champagne', label: 'Champagne', hex: '#E8DCC5' },
    { family: 'Maroon', label: 'Burgundy', hex: '#541D2B' },
    { family: 'Charcoal', label: 'Charcoal', hex: '#3E3B36' },
    { family: 'Indigo', label: 'Indigo', hex: '#232834' }
  ];

  const PRICE_RANGES = [
    { id: 'all', label: 'All Prices' },
    { id: 'under-499', label: 'Under ₹499' },
    { id: 'under-999', label: 'Under ₹999' },
    { id: '1000-1999', label: '₹1,000 – ₹1,999' },
    { id: '2000-plus', label: '₹2,000+' }
  ];

  const SIZES_LIST = ['All', 'XS', 'S', 'M', 'L', 'XL', 'XXL'];

  /* ---------- Path & Storage Helpers ---------- */
  function getRoot() {
    return (document.body && document.body.dataset.root) ? document.body.dataset.root : '.';
  }

  function resolvePath(rel) {
    const root = getRoot();
    if (root === '.') return rel;
    return `${root}/${rel}`;
  }

  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // Ignore storage quota errors
    }
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatINR(amount) {
    return '₹' + Number(amount || 0).toLocaleString('en-IN');
  }

  function getDiscountPercent(product) {
    if (!product.originalPrice || product.originalPrice <= product.price) return 0;
    return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  }

  function renderStarString(rating) {
    const full = Math.round(Number(rating) || 0);
    return '★'.repeat(Math.min(5, full)) + '☆'.repeat(Math.max(0, 5 - full));
  }

  function formatSegmentLabel(seg, possessive = false) {
    const map = {
      men: possessive ? "Men's" : 'Men',
      women: possessive ? "Women's" : 'Women',
      accessories: 'Accessories',
      kids: possessive ? "Kids'" : 'Kids',
      watches: 'Watches',
      shoes: 'Shoes',
      'home-needs': 'Home Needs',
      beauty: 'Beauty'
    };
    return map[seg] || seg;
  }

  /* ---------- Dynamic Stores (Catalog, Coupons, Orders, Customers, Reviews, Banners) ---------- */
  function getProducts() {
    const stored = readStorage(STORAGE_KEYS.CATALOG, null);
    if (Array.isArray(stored) && stored.length > 0) return stored;
    if (BASE_PRODUCTS.length > 0) {
      writeStorage(STORAGE_KEYS.CATALOG, BASE_PRODUCTS);
      return BASE_PRODUCTS;
    }
    return [];
  }

  function saveProducts(list) {
    writeStorage(STORAGE_KEYS.CATALOG, list);
  }

  function getProductById(id) {
    return getProducts().find((p) => p.id === id) || null;
  }

  function getCoupons() {
    const stored = readStorage(STORAGE_KEYS.COUPONS_LIST, null);
    if (stored && typeof stored === 'object') return stored;
    writeStorage(STORAGE_KEYS.COUPONS_LIST, DEFAULT_COUPONS);
    return DEFAULT_COUPONS;
  }

  function saveCoupons(map) {
    writeStorage(STORAGE_KEYS.COUPONS_LIST, map);
  }

  function getBanners() {
    const stored = readStorage(STORAGE_KEYS.BANNERS, null);
    if (Array.isArray(stored) && stored.length > 0) return stored;
    writeStorage(STORAGE_KEYS.BANNERS, DEFAULT_BANNERS);
    return DEFAULT_BANNERS;
  }

  function saveBanners(list) {
    writeStorage(STORAGE_KEYS.BANNERS, list);
  }

  function getOrders() {
    const stored = readStorage(STORAGE_KEYS.ORDERS, null);
    if (Array.isArray(stored)) return stored;
    const seed = [
      {
        ref: 'SSI-DEMO-842190',
        date: '04 Dec 2026',
        customer: 'Raghavendra Chauhan',
        email: 'raghav@example.com',
        city: 'New Delhi',
        method: 'UPI Integration Placeholder (Demo)',
        total: 2499,
        itemCount: 1,
        status: 'Delivered'
      },
      {
        ref: 'SSI-DEMO-739014',
        date: '05 Dec 2026',
        customer: 'Meera Deshmukh',
        email: 'meera@example.com',
        city: 'Mumbai',
        method: 'Card Integration Placeholder (Demo)',
        total: 3398,
        itemCount: 2,
        status: 'Shipped'
      },
      {
        ref: 'SSI-DEMO-615402',
        date: '06 Dec 2026',
        customer: 'Kabir Malhotra',
        email: 'kabir@example.com',
        city: 'Bengaluru',
        method: 'Cash on Delivery (Demo)',
        total: 1899,
        itemCount: 1,
        status: 'Confirmed'
      }
    ];
    writeStorage(STORAGE_KEYS.ORDERS, seed);
    return seed;
  }

  function saveOrders(orders) {
    writeStorage(STORAGE_KEYS.ORDERS, orders);
  }

  function getCustomers() {
    const stored = readStorage(STORAGE_KEYS.USERS, null);
    if (Array.isArray(stored) && stored.length > 0) return stored;
    const seed = [
      { name: 'Raghavendra Chauhan', email: 'raghav@example.com', pass: 'royal123', city: 'New Delhi' },
      { name: 'Meera Deshmukh', email: 'meera@example.com', pass: 'royal123', city: 'Mumbai' },
      { name: 'Kabir Malhotra', email: 'kabir@example.com', pass: 'royal123', city: 'Bengaluru' }
    ];
    writeStorage(STORAGE_KEYS.USERS, seed);
    return seed;
  }

  function saveCustomers(list) {
    writeStorage(STORAGE_KEYS.USERS, list);
  }

  function getCustomCategories() {
    return readStorage(STORAGE_KEYS.CUSTOM_CATS, []);
  }

  function saveCustomCategories(cats) {
    writeStorage(STORAGE_KEYS.CUSTOM_CATS, cats);
  }

  function getAddresses() {
    return readStorage(STORAGE_KEYS.ADDRESSES, []);
  }

  function saveAddresses(list) {
    writeStorage(STORAGE_KEYS.ADDRESSES, list);
  }

  function getReviews() {
    const stored = readStorage(STORAGE_KEYS.REVIEWS, null);
    if (Array.isArray(stored)) return stored;
    const seed = [
      { id: 'rev-1', productId: 'm-maharaja-blazer', author: 'Raghavendra C.', rating: 5, text: 'Regal velvet drape and razor-sharp lapels. Received endless compliments.', date: '02 Dec 2026' },
      { id: 'rev-2', productId: 'w-banarasi-maroon-saree', author: 'Meera D.', rating: 5, text: 'Rich burgundy silk with luminous gold zari weave. Truly timeless.', date: '04 Dec 2026' },
      { id: 'rev-3', productId: 'wt-sovereign-chrono', author: 'Kabir M.', rating: 5, text: 'Weighted gold casing and deep sunburst dial look far above its price.', date: '05 Dec 2026' }
    ];
    writeStorage(STORAGE_KEYS.REVIEWS, seed);
    return seed;
  }

  function saveReviews(list) {
    writeStorage(STORAGE_KEYS.REVIEWS, list);
  }

  function trackRecentlyViewed(id) {
    if (!id) return;
    let recent = readStorage(STORAGE_KEYS.RECENT, []);
    recent = [id, ...recent.filter((x) => x !== id)].slice(0, 8);
    writeStorage(STORAGE_KEYS.RECENT, recent);
  }

  function getRecentlyViewed(excludeId) {
    const ids = readStorage(STORAGE_KEYS.RECENT, []);
    return ids
      .filter((id) => id !== excludeId)
      .map(getProductById)
      .filter(Boolean)
      .slice(0, 4);
  }

  function getRewardsSummary() {
    const orders = getOrders();
    const totalSpent = orders.reduce((s, o) => s + Number(o.total || 0), 0);
    const points = Math.round(totalSpent / 10);
    let tier = 'Royal Silver';
    let nextTarget = 500;
    if (points >= 1500) {
      tier = 'Imperial Crown';
      nextTarget = 2500;
    } else if (points >= 500) {
      tier = 'Metallic Gold';
      nextTarget = 1500;
    }
    const pct = Math.min(100, Math.round((points / nextTarget) * 100));
    return { points, tier, nextTarget, pct };
  }

  /* ---------- Cart, Wishlist & Compare State ---------- */
  function getCart() {
    return readStorage(STORAGE_KEYS.CART, []);
  }

  function saveCart(cart) {
    writeStorage(STORAGE_KEYS.CART, cart);
    updateHeaderBadges();
  }

  function getWishlist() {
    return readStorage(STORAGE_KEYS.WISHLIST, []);
  }

  function saveWishlist(list) {
    writeStorage(STORAGE_KEYS.WISHLIST, list);
    updateHeaderBadges();
  }

  function isInWishlist(id) {
    return getWishlist().includes(id);
  }

  function toggleWishlist(id) {
    const list = getWishlist();
    const index = list.indexOf(id);
    const product = getProductById(id);
    if (index === -1) {
      list.push(id);
      saveWishlist(list);
      showToast(`${product ? product.name : 'Item'} saved to your Wishlist.`);
      return true;
    } else {
      list.splice(index, 1);
      saveWishlist(list);
      showToast(`${product ? product.name : 'Item'} removed from Wishlist.`);
      return false;
    }
  }

  function getCompareList() {
    return readStorage(STORAGE_KEYS.COMPARE, []);
  }

  function saveCompareList(list) {
    writeStorage(STORAGE_KEYS.COMPARE, list.slice(0, 3));
    renderCompareTray();
  }

  function toggleCompare(id) {
    let list = getCompareList();
    if (list.includes(id)) {
      list = list.filter((x) => x !== id);
      saveCompareList(list);
      showToast('Removed from comparison tray.');
      return;
    }
    if (list.length >= 3) {
      showToast('You can compare up to 3 products at once.');
      return;
    }
    list.push(id);
    saveCompareList(list);
    showToast('Added to comparison tray.');
  }

  function addToCart(id, size, color, qty = 1, silent = false) {
    const product = getProductById(id);
    if (!product) return;
    const chosenSize = size || (product.sizes && product.sizes[0]) || 'Standard';
    const chosenColor = color || (product.colors && product.colors[0] && product.colors[0].name) || 'Royal Black';
    const cart = getCart();
    const existing = cart.find(
      (item) => item.id === id && item.size === chosenSize && item.color === chosenColor
    );
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ id, size: chosenSize, color: chosenColor, qty });
    }
    saveCart(cart);
    if (typeof renderCartDrawer === 'function') renderCartDrawer();
    if (!silent) {
      const badge = document.getElementById('cart-badge');
      if (badge) {
        badge.classList.remove('is-popping');
        void badge.offsetWidth;
        badge.classList.add('is-popping');
      }
      showToast(`Added ${product.name} (${chosenSize}) to Shopping Bag.`);
      if (typeof openCartDrawer === 'function') openCartDrawer();
    }
  }

  function addGiftCardToCart(amount, recipientEmail, message) {
    const cart = getCart();
    cart.push({
      id: 'gift-card-' + amount,
      isGiftCard: true,
      name: `SS IMPERIO Royal Gift Card (${formatINR(amount)})`,
      price: Number(amount),
      size: recipientEmail || 'Digital Card',
      color: message ? message.slice(0, 40) : 'Royal Gold Edition',
      image: 'assets/images/accessories/gift-card.jpg',
      qty: 1
    });
    saveCart(cart);
    showToast(`Added ${formatINR(amount)} Royal Gift Card to Shopping Bag.`);
  }

  function buyNow(id, size, color, qty = 1) {
    addToCart(id, size, color, qty, true);
    window.location.href = resolvePath('pages/checkout.html');
  }

  function removeFromCart(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
  }

  function updateCartQty(index, delta) {
    const cart = getCart();
    if (!cart[index]) return;
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
    saveCart(cart);
  }

  function getActiveCoupon() {
    return readStorage(STORAGE_KEYS.COUPON, '');
  }

  function setActiveCoupon(code) {
    writeStorage(STORAGE_KEYS.COUPON, code);
  }

  function calculateTotals() {
    const cart = getCart();
    let subtotal = 0;
    cart.forEach((entry) => {
      if (entry.isGiftCard) {
        subtotal += Number(entry.price || 0) * entry.qty;
      } else {
        const p = getProductById(entry.id);
        if (p) subtotal += p.price * entry.qty;
      }
    });

    const couponsMap = getCoupons();
    const code = getActiveCoupon();
    const coupon = code && couponsMap[code] && couponsMap[code].active !== false ? couponsMap[code] : null;
    let discount = 0;
    let couponNote = '';

    if (coupon && subtotal > 0) {
      if (subtotal >= coupon.minSubtotal) {
        discount = coupon.type === 'percent'
          ? Math.round((subtotal * coupon.value) / 100)
          : coupon.value;
        couponNote = `${code} (${coupon.label})`;
      } else {
        couponNote = `Add ${formatINR(coupon.minSubtotal - subtotal)} more for ${code}`;
      }
    }

    const afterDiscount = Math.max(0, subtotal - discount);
    const delivery = subtotal === 0 ? 0 : (afterDiscount >= 999 ? 0 : 99);
    const total = afterDiscount + delivery;

    return { subtotal, discount, delivery, total, code, couponNote };
  }

  /* ---------- Toast, Loading & Error States ---------- */
  function showToast(message) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span class="toast-accent"></span><span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3000);
  }

  function renderLoadingSkeleton(container, count = 4) {
    if (!container) return;
    container.innerHTML = Array.from({ length: count }).map(() => `
      <div class="skeleton-card" aria-hidden="true">
        <div class="skeleton-media"></div>
        <div class="skeleton-body">
          <div class="skeleton-line" style="width:55%;"></div>
          <div class="skeleton-line" style="width:85%; height:16px;"></div>
          <div class="skeleton-line" style="width:45%;"></div>
        </div>
      </div>
    `).join('');
  }

  function renderErrorState(container, message) {
    if (!container) return;
    container.innerHTML = `
      <div class="error-state-panel">
        <h3 class="font-heading" style="color:var(--color-maroon); margin-bottom:0.5rem;">Unable to Load Collection</h3>
        <p style="color:var(--text-secondary); margin-bottom:1.25rem;">${escapeHtml(message || 'Product catalog data could not be initialized.')}</p>
        <button type="button" class="btn btn-primary btn-sm" onclick="window.location.reload()">Retry</button>
      </div>
    `;
  }

  /* ---------- Header, Dropdown Menus, Footer & Overlays ---------- */
  function injectShell() {
    const activeNav = (document.body && document.body.dataset.nav) || '';
    const session = readStorage(STORAGE_KEYS.SESSION, null);

    const headerMount = document.getElementById('site-header-mount');
    if (headerMount) {
      headerMount.innerHTML = `
        <div class="announcement-bar">
          Complimentary Delivery Above ₹999 &nbsp;&bull;&nbsp; Code <span>ROYAL10</span> for 10% Off &nbsp;&bull;&nbsp; Earn <span>IMPERIO Rewards</span> on Every Order
        </div>
        <header class="site-header">
          <div class="container header-inner">
            <div class="header-left">
              <button type="button" class="mobile-menu-btn" id="open-mobile-menu" aria-label="Open navigation menu">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" width="20" height="20">
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
              </button>
              <a href="${resolvePath('index.html')}" class="brand-logo" aria-label="SS IMPERIO Home">
                <img src="${resolvePath('assets/images/logo.png')}" alt="SS IMPERIO Crest Logo">
                <span class="brand-wordmark">
                  <span class="brand-name">SS IMPERIO</span>
                  <span class="brand-tag">The Art of Royal Fashion</span>
                </span>
              </a>
            </div>

            <nav class="main-nav" aria-label="Primary Navigation">
              <a href="${resolvePath('index.html')}" class="nav-link ${activeNav === 'home' ? 'active' : ''}">Home</a>

              <div class="nav-dropdown">
                <a href="${resolvePath('pages/men.html')}" class="nav-link ${activeNav === 'men' ? 'active' : ''}">Men &#9662;</a>
                <div class="nav-dropdown-menu">
                  <a href="${resolvePath('pages/men.html')}">All Men's Wear</a>
                  <a href="${resolvePath('pages/men.html?cat=Oversized%20T-shirts')}">Oversized &amp; Premium Tees</a>
                  <a href="${resolvePath('pages/men.html?cat=Polo%20T-shirts')}">Polo T-shirts</a>
                  <a href="${resolvePath('pages/men.html?cat=Linen%20Shirts')}">Linen, Casual &amp; Formal Shirts</a>
                  <a href="${resolvePath('pages/men.html?cat=Baggy%20Jeans')}">Baggy, Slim Jeans &amp; Cargo</a>
                  <a href="${resolvePath('pages/men.html?cat=Formal%20Trousers')}">Formal Trousers &amp; Co-ords</a>
                  <a href="${resolvePath('pages/men.html?cat=Hoodies')}">Hoodies, Sweatshirts &amp; Jackets</a>
                  <a href="${resolvePath('pages/men.html?cat=Blazers')}">Blazers &amp; Ethnic Wear</a>
                </div>
              </div>

              <div class="nav-dropdown">
                <a href="${resolvePath('pages/women.html')}" class="nav-link ${activeNav === 'women' ? 'active' : ''}">Women &#9662;</a>
                <div class="nav-dropdown-menu">
                  <a href="${resolvePath('pages/women.html')}">All Women's Wear</a>
                  <a href="${resolvePath('pages/women.html?cat=Western%20Dresses')}">Western &amp; Casual Dresses</a>
                  <a href="${resolvePath('pages/women.html?cat=Crop%20Tops')}">Crop Tops, Premium Tops &amp; Tees</a>
                  <a href="${resolvePath('pages/women.html?cat=Wide-Leg%20Jeans')}">Wide-Leg, Baggy Jeans &amp; Trousers</a>
                  <a href="${resolvePath('pages/women.html?cat=Co-ord%20Sets')}">Co-ord Sets &amp; Party Wear</a>
                  <a href="${resolvePath('pages/women.html?cat=Kurtis')}">Kurtis &amp; Ethnic Wear</a>
                  <a href="${resolvePath('pages/sarees.html')}">Royal Sarees</a>
                  <a href="${resolvePath('pages/women.html?cat=Premium%20Collections')}">Hoodies &amp; Premium Collections</a>
                </div>
              </div>

              <div class="nav-dropdown">
                <a href="${resolvePath('pages/accessories.html')}" class="nav-link ${activeNav === 'accessories' ? 'active' : ''}">Accessories &#9662;</a>
                <div class="nav-dropdown-menu">
                  <a href="${resolvePath('pages/accessories.html')}">All Accessories</a>
                  <a href="${resolvePath('pages/watches.html')}">Luxury Watches</a>
                  <a href="${resolvePath('pages/accessories.html?cat=Sunglasses')}">Sunglasses</a>
                  <a href="${resolvePath('pages/accessories.html?cat=Wallets%20%26%20Belts')}">Wallets &amp; Belts</a>
                  <a href="${resolvePath('pages/accessories.html?cat=Jewellery')}">Jewellery</a>
                  <a href="${resolvePath('pages/accessories.html?cat=Handbags')}">Handbags</a>
                  <a href="${resolvePath('pages/shoes.html')}">Shoes &amp; Sneakers</a>
                  <a href="${resolvePath('pages/accessories.html?cat=Fashion%20Accessories')}">Fashion Accessories</a>
                </div>
              </div>

              <div class="nav-dropdown">
                <a href="${resolvePath('pages/collections.html')}" class="nav-link ${activeNav === 'collections' ? 'active' : ''}">Collections &#9662;</a>
                <div class="nav-dropdown-menu">
                  <a href="${resolvePath('pages/new-arrivals.html')}">New Arrivals</a>
                  <a href="${resolvePath('pages/collections.html?col=best-sellers')}">Best Sellers</a>
                  <a href="${resolvePath('pages/trending.html')}">Trending Now</a>
                  <a href="${resolvePath('pages/collections.html?col=most-popular')}">Most Popular</a>
                  <a href="${resolvePath('pages/collections.html?col=premium')}">Premium Collection</a>
                  <a href="${resolvePath('pages/collections.html?col=festive')}">Festive Collection</a>
                  <a href="${resolvePath('pages/collections.html?col=summer')}">Summer &amp; Winter</a>
                  <a href="${resolvePath('pages/collections.html?col=limited-edition')}">Limited Edition</a>
                  <a href="${resolvePath('pages/collections.html?col=under-499')}">Under ₹499 &amp; ₹999</a>
                  <a href="${resolvePath('pages/kids.html')}">Kids Royal Wear</a>
                </div>
              </div>

              <a href="${resolvePath('pages/tracking.html')}" class="nav-link ${activeNav === 'tracking' ? 'active' : ''}">Track Order</a>
              <a href="${resolvePath('pages/admin.html')}" class="nav-link ${activeNav === 'admin' ? 'active' : ''}">Admin</a>
            </nav>

            <div class="header-actions">
              <button type="button" class="icon-btn" id="open-search-btn" aria-label="Smart Search">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <circle cx="11" cy="11" r="7"></circle>
                  <line x1="16.65" y1="16.65" x2="21" y2="21"></line>
                </svg>
              </button>
              <a href="${resolvePath(session ? 'pages/profile.html' : 'pages/login.html')}" class="icon-btn" aria-label="${session ? 'Profile: ' + escapeHtml(session.name) : 'Sign in or register'}" title="${session ? 'My Profile (' + escapeHtml(session.name) + ')' : 'Sign In / Register'}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </a>
              <a href="${resolvePath('pages/wishlist.html')}" class="icon-btn" aria-label="Wishlist">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
                <span class="badge-count is-empty" id="wishlist-badge">0</span>
              </a>
              <button type="button" class="icon-btn" id="open-cart-drawer-btn" aria-label="Open Shopping Bag">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <path d="M16 10a4 4 0 0 1-8 0"></path>
                </svg>
                <span class="badge-count is-empty" id="cart-badge">0</span>
              </button>
            </div>
          </div>
        </header>
      `;
    }

    const footerMount = document.getElementById('site-footer-mount');
    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div>
                <a href="${resolvePath('index.html')}" class="brand-logo" style="margin-bottom: 1rem;">
                  <img src="${resolvePath('assets/images/logo.png')}" alt="SS IMPERIO Crest">
                  <span class="brand-wordmark">
                    <span class="brand-name">SS IMPERIO</span>
                    <span class="brand-tag">The Art of Royal Fashion</span>
                  </span>
                </a>
                <p style="font-size: 0.86rem; color: rgba(245,240,230,0.82); max-width: 340px;">
                  Royal heritage meets international luxury tailoring — crafted for Men, Women, Kids &amp; Lifestyle at honest prices.
                </p>
                <div class="footer-social-links" aria-label="SS IMPERIO Social Media">
                  <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" class="social-pill">Instagram</a>
                  <a href="https://www.pinterest.com/" target="_blank" rel="noopener noreferrer" class="social-pill">Pinterest</a>
                  <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" class="social-pill">YouTube</a>
                  <a href="https://x.com/" target="_blank" rel="noopener noreferrer" class="social-pill">X</a>
                </div>
              </div>

              <div>
                <h3 class="footer-heading">Shop Collections</h3>
                <ul class="footer-links">
                  <li><a href="${resolvePath('pages/shop.html')}">Shop All</a></li>
                  <li><a href="${resolvePath('pages/men.html')}">Men's Collection</a></li>
                  <li><a href="${resolvePath('pages/women.html')}">Women's Collection</a></li>
                  <li><a href="${resolvePath('pages/accessories.html')}">Accessories</a></li>
                  <li><a href="${resolvePath('pages/collections.html')}">Premium Collections</a></li>
                  <li><a href="${resolvePath('pages/sarees.html')}">Royal Sarees</a></li>
                  <li><a href="${resolvePath('pages/kids.html')}">Kids Royal Wear</a></li>
                </ul>
              </div>

              <div>
                <h3 class="footer-heading">Client Account</h3>
                <ul class="footer-links">
                  <li><a href="${resolvePath(session ? 'pages/profile.html' : 'pages/login.html')}">${session ? 'Customer Profile (' + escapeHtml(session.name) + ')' : 'Login'}</a></li>
                  <li><a href="${resolvePath('pages/register.html')}">Registration</a></li>
                  <li><a href="${resolvePath('pages/orders.html')}">Order History</a></li>
                  <li><a href="${resolvePath('pages/tracking.html')}">Order Tracking</a></li>
                  <li><a href="${resolvePath('pages/wishlist.html')}">Wishlist</a></li>
                  <li><a href="${resolvePath('pages/cart.html')}">Shopping Cart</a></li>
                  <li><a href="${resolvePath('pages/admin.html')}">Admin Dashboard</a></li>
                </ul>
              </div>

              <div>
                <h3 class="footer-heading">Support &amp; Policies</h3>
                <ul class="footer-links">
                  <li><a href="${resolvePath('pages/about.html')}">About SS IMPERIO</a></li>
                  <li><a href="${resolvePath('pages/contact.html')}">Contact Us &amp; FAQs</a></li>
                  <li><a href="${resolvePath('pages/return-policy.html')}">Return &amp; Refund Policy</a></li>
                  <li><a href="${resolvePath('pages/privacy-policy.html')}">Privacy Policy</a></li>
                  <li><a href="${resolvePath('pages/terms.html')}">Terms &amp; Conditions</a></li>
                </ul>
              </div>
            </div>

            <div class="footer-bottom">
              <span>&copy; 2026 SS IMPERIO. THE ART OF ROYAL FASHION. All rights reserved.</span>
              <span>HTML5 / CSS3 / Vanilla JS &bull; Firebase Ready</span>
            </div>
          </div>
        </footer>
      `;
    }

    injectGlobalOverlays();
    bindShellEvents();
    updateHeaderBadges();
    renderCompareTray();
  }

  function injectGlobalOverlays() {
    if (document.getElementById('mobile-drawer')) return;
    const wrap = document.createElement('div');
    wrap.innerHTML = `
      <div class="mobile-drawer-backdrop" id="mobile-drawer-backdrop"></div>
      <aside class="mobile-drawer" id="mobile-drawer" aria-label="Mobile Navigation">
        <div class="mobile-drawer-header">
          <span class="brand-name">SS IMPERIO</span>
          <button type="button" class="icon-btn" id="close-mobile-menu" aria-label="Close navigation menu">&times;</button>
        </div>
        <nav class="mobile-nav-list">
          <a href="${resolvePath('index.html')}" class="mobile-nav-link">Home</a>
          <a href="${resolvePath('pages/shop.html')}" class="mobile-nav-link">Shop All</a>
          <a href="${resolvePath('pages/men.html')}" class="mobile-nav-link">Men's Collection</a>
          <a href="${resolvePath('pages/women.html')}" class="mobile-nav-link">Women's Collection</a>
          <a href="${resolvePath('pages/accessories.html')}" class="mobile-nav-link">Accessories</a>
          <a href="${resolvePath('pages/collections.html')}" class="mobile-nav-link">Premium Collections</a>
          <a href="${resolvePath('pages/sarees.html')}" class="mobile-nav-link">Royal Sarees</a>
          <a href="${resolvePath('pages/kids.html')}" class="mobile-nav-link">Kids Wear</a>
          <a href="${resolvePath('pages/watches.html')}" class="mobile-nav-link">Watches</a>
          <a href="${resolvePath('pages/shoes.html')}" class="mobile-nav-link">Shoes</a>
          <a href="${resolvePath('pages/home-needs.html')}" class="mobile-nav-link">Home Needs</a>
          <a href="${resolvePath('pages/beauty.html')}" class="mobile-nav-link">Beauty Products</a>
          <a href="${resolvePath('pages/profile.html')}" class="mobile-nav-link">Customer Profile</a>
          <a href="${resolvePath('pages/orders.html')}" class="mobile-nav-link">Order History</a>
          <a href="${resolvePath('pages/tracking.html')}" class="mobile-nav-link">Order Tracking</a>
          <a href="${resolvePath('pages/wishlist.html')}" class="mobile-nav-link">Wishlist</a>
          <a href="${resolvePath('pages/cart.html')}" class="mobile-nav-link">Shopping Cart</a>
          <a href="${resolvePath('pages/login.html')}" class="mobile-nav-link">Login</a>
          <a href="${resolvePath('pages/register.html')}" class="mobile-nav-link">Register</a>
          <a href="${resolvePath('pages/admin.html')}" class="mobile-nav-link">Admin Dashboard</a>
          <a href="${resolvePath('pages/contact.html')}" class="mobile-nav-link">Contact &amp; FAQs</a>
        </nav>
      </aside>

      <div class="search-overlay" id="search-overlay" role="dialog" aria-modal="true" aria-label="Smart Search">
        <div class="search-panel">
          <div class="search-panel-top">
            <h2 class="font-heading" style="font-size: 1.1rem; letter-spacing: 0.14em;">SMART SEARCH &bull; SS IMPERIO</h2>
            <button type="button" id="close-search-btn" aria-label="Close search" style="font-size: 1.5rem; line-height: 1;">&times;</button>
          </div>
          <div class="search-input-wrap">
            <input type="search" id="global-search-input" placeholder="Autocomplete search: sarees, watches, handbags, suits, sneakers...">
            <button type="button" class="btn btn-primary btn-sm" id="global-search-trending">Trending</button>
            <button type="button" class="btn btn-gold btn-sm" id="global-search-go">Search</button>
          </div>
          <div class="smart-search-suggestions" id="smart-search-chips">
            <button type="button" class="search-chip-btn" data-suggest="Saree">Banarasi Saree</button>
            <button type="button" class="search-chip-btn" data-suggest="Watch">Gold Chronograph</button>
            <button type="button" class="search-chip-btn" data-suggest="Handbag">Burgundy Handbag</button>
            <button type="button" class="search-chip-btn" data-suggest="Sneaker">Ivory Sneakers</button>
            <button type="button" class="search-chip-btn" data-suggest="Blazer">Velvet Blazer</button>
            <button type="button" class="search-chip-btn" data-suggest="Kurti">Chanderi Kurti</button>
          </div>
          <div class="search-results-grid" id="global-search-results"></div>
        </div>
      </div>

      <div class="modal-backdrop" id="quickview-modal" role="dialog" aria-modal="true" aria-label="Product Quick View">
        <div class="modal-dialog">
          <button type="button" class="modal-close" id="close-quickview-btn" aria-label="Close quick view">&times;</button>
          <div id="quickview-content"></div>
        </div>
      </div>

      <div class="modal-backdrop" id="compare-modal" role="dialog" aria-modal="true" aria-label="Compare Products">
        <div class="modal-dialog" style="max-width: 960px; padding: 2rem;">
          <button type="button" class="modal-close" id="close-compare-btn" aria-label="Close comparison">&times;</button>
          <div id="compare-modal-content"></div>
        </div>
      </div>

      <div class="compare-tray is-hidden" id="compare-tray" aria-live="polite"></div>

      <div class="cart-drawer-backdrop" id="cart-drawer-backdrop"></div>
      <aside class="cart-drawer" id="cart-drawer" aria-label="Shopping Bag Drawer" role="dialog" aria-modal="true">
        <div class="cart-drawer-header">
          <div>
            <span style="font-size:0.68rem; letter-spacing:0.18em; text-transform:uppercase; color:var(--color-gold);">SS IMPERIO Boutique</span>
            <h2 class="font-heading" style="font-size:1.1rem; letter-spacing:0.08em;">Your Shopping Bag</h2>
          </div>
          <button type="button" class="icon-btn" id="close-cart-drawer-btn" aria-label="Close Shopping Bag" style="color:var(--color-ivory); font-size:1.4rem;">&times;</button>
        </div>
        <div class="cart-drawer-body" id="cart-drawer-items"></div>
        <div class="cart-drawer-footer" id="cart-drawer-footer"></div>
      </aside>
    `;
    document.body.appendChild(wrap);
  }

  function bindShellEvents() {
    const openMenu = document.getElementById('open-mobile-menu');
    const closeMenu = document.getElementById('close-mobile-menu');
    const drawer = document.getElementById('mobile-drawer');
    const drawerBackdrop = document.getElementById('mobile-drawer-backdrop');

    const toggleDrawer = (state) => {
      if (!drawer || !drawerBackdrop) return;
      drawer.classList.toggle('open', state);
      drawerBackdrop.classList.toggle('open', state);
    };

    if (openMenu) openMenu.addEventListener('click', () => toggleDrawer(true));
    if (closeMenu) closeMenu.addEventListener('click', () => toggleDrawer(false));
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', () => toggleDrawer(false));

    const openSearch = document.getElementById('open-search-btn');
    const closeSearch = document.getElementById('close-search-btn');
    const searchOverlay = document.getElementById('search-overlay');
    const searchInput = document.getElementById('global-search-input');
    const searchGo = document.getElementById('global-search-go');
    const searchTrending = document.getElementById('global-search-trending');

    const toggleSearch = (state) => {
      if (!searchOverlay) return;
      searchOverlay.classList.toggle('open', state);
      if (state && searchInput) {
        renderGlobalSearch(searchInput.value, false);
        setTimeout(() => searchInput.focus(), 80);
      }
    };

    if (openSearch) openSearch.addEventListener('click', () => toggleSearch(true));
    if (closeSearch) closeSearch.addEventListener('click', () => toggleSearch(false));
    if (searchOverlay) {
      searchOverlay.addEventListener('click', (e) => {
        if (e.target === searchOverlay) toggleSearch(false);
      });
    }
    if (searchInput) {
      searchInput.addEventListener('input', () => renderGlobalSearch(searchInput.value, false));
      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const q = searchInput.value.trim();
          window.location.href = resolvePath(`pages/shop.html?q=${encodeURIComponent(q)}`);
        }
      });
    }
    document.querySelectorAll('[data-suggest]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (searchInput) {
          searchInput.value = btn.dataset.suggest;
          renderGlobalSearch(searchInput.value, false);
        }
      });
    });
    if (searchTrending) {
      searchTrending.addEventListener('click', () => renderGlobalSearch(searchInput?.value || '', true));
    }
    if (searchGo && searchInput) {
      searchGo.addEventListener('click', () => {
        const q = searchInput.value.trim();
        window.location.href = resolvePath(`pages/shop.html?q=${encodeURIComponent(q)}`);
      });
    }

    const qvModal = document.getElementById('quickview-modal');
    const qvClose = document.getElementById('close-quickview-btn');
    if (qvClose && qvModal) qvClose.addEventListener('click', () => qvModal.classList.remove('open'));
    if (qvModal) qvModal.addEventListener('click', (e) => { if (e.target === qvModal) qvModal.classList.remove('open'); });

    const cmpModal = document.getElementById('compare-modal');
    const cmpClose = document.getElementById('close-compare-btn');
    if (cmpClose && cmpModal) cmpClose.addEventListener('click', () => cmpModal.classList.remove('open'));
    if (cmpModal) cmpModal.addEventListener('click', (e) => { if (e.target === cmpModal) cmpModal.classList.remove('open'); });

    const openCartBtn = document.getElementById('open-cart-drawer-btn');
    const closeCartBtn = document.getElementById('close-cart-drawer-btn');
    const cartBackdrop = document.getElementById('cart-drawer-backdrop');
    if (openCartBtn) openCartBtn.addEventListener('click', openCartDrawer);
    if (closeCartBtn) closeCartBtn.addEventListener('click', closeCartDrawer);
    if (cartBackdrop) cartBackdrop.addEventListener('click', closeCartDrawer);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        toggleDrawer(false);
        toggleSearch(false);
        closeCartDrawer();
        if (qvModal) qvModal.classList.remove('open');
        if (cmpModal) cmpModal.classList.remove('open');
      }
    });
  }

  function openCartDrawer() {
    renderCartDrawer();
    document.getElementById('cart-drawer')?.classList.add('open');
    document.getElementById('cart-drawer-backdrop')?.classList.add('open');
  }

  function closeCartDrawer() {
    document.getElementById('cart-drawer')?.classList.remove('open');
    document.getElementById('cart-drawer-backdrop')?.classList.remove('open');
  }

  function renderCartDrawer() {
    const bodyEl = document.getElementById('cart-drawer-items');
    const footerEl = document.getElementById('cart-drawer-footer');
    if (!bodyEl || !footerEl) return;

    const cart = getCart();
    if (!cart.length) {
      bodyEl.innerHTML = `
        <div style="text-align:center; padding:3rem 1rem;">
          <p class="font-heading" style="font-size:1.1rem; margin-bottom:0.5rem;">Your Bag Is Empty</p>
          <p style="font-size:0.86rem; color:var(--text-muted); margin-bottom:1.25rem;">Discover Royal Menswear, Womenswear, and Bespoke Accessories.</p>
          <a href="${resolvePath('pages/shop.html')}" class="btn btn-gold btn-sm">Explore Boutique</a>
        </div>
      `;
      footerEl.innerHTML = `<a href="${resolvePath('pages/cart.html')}" class="btn btn-outline btn-block btn-sm">Go to Full Bag</a>`;
      return;
    }

    bodyEl.innerHTML = cart.map((entry, idx) => {
      const item = entry.isGiftCard ? entry : getProductById(entry.id);
      if (!item) return '';
      const img = entry.isGiftCard ? resolvePath('assets/images/accessories/gift-card.jpg') : resolvePath(item.image);
      return `
        <div class="cart-drawer-item">
          <img src="${img}" alt="${escapeHtml(item.name)}">
          <div style="display:flex; flex-direction:column; justify-content:space-between; gap:0.35rem;">
            <div>
              <strong style="font-size:0.86rem; display:block; line-height:1.25;">${escapeHtml(item.name)}</strong>
              <span style="font-size:0.74rem; color:var(--text-muted);">Size: ${escapeHtml(entry.size)} &bull; ${escapeHtml(entry.color)}</span>
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem;">
              <div class="qty-control" style="transform:scale(0.9); transform-origin:left center;">
                <button type="button" data-cdr-dec="${idx}" aria-label="Decrease quantity">&minus;</button>
                <span>${entry.qty}</span>
                <button type="button" data-cdr-inc="${idx}" aria-label="Increase quantity">+</button>
              </div>
              <strong style="font-size:0.86rem;">${formatINR(item.price * entry.qty)}</strong>
              <button type="button" class="remove-link" data-cdr-del="${idx}" style="font-size:0.68rem;">Remove</button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const totals = calculateTotals();
    footerEl.innerHTML = `
      <div style="display:flex; justify-content:space-between; margin-bottom:0.4rem; font-size:0.86rem; color:var(--text-secondary);">
        <span>Subtotal</span><strong>${formatINR(totals.subtotal)}</strong>
      </div>
      <div style="display:flex; justify-content:space-between; margin-bottom:1rem; font-size:0.84rem; color:var(--text-muted);">
        <span>Delivery</span><span>${totals.delivery === 0 ? 'Complimentary' : formatINR(totals.delivery)}</span>
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.65rem;">
        <a href="${resolvePath('pages/cart.html')}" class="btn btn-outline btn-sm" style="text-align:center;">View Bag</a>
        <a href="${resolvePath('pages/checkout.html')}" class="btn btn-gold btn-sm" style="text-align:center;">Checkout</a>
      </div>
    `;

    bodyEl.querySelectorAll('[data-cdr-dec]').forEach((b) => {
      b.addEventListener('click', () => { updateCartQty(Number(b.dataset.cdrDec), -1); renderCartDrawer(); });
    });
    bodyEl.querySelectorAll('[data-cdr-inc]').forEach((b) => {
      b.addEventListener('click', () => { updateCartQty(Number(b.dataset.cdrInc), 1); renderCartDrawer(); });
    });
    bodyEl.querySelectorAll('[data-cdr-del]').forEach((b) => {
      b.addEventListener('click', () => { removeFromCart(Number(b.dataset.cdrDel)); renderCartDrawer(); });
    });
  }

  function renderGlobalSearch(query, trendingOnly) {
    const grid = document.getElementById('global-search-results');
    if (!grid) return;
    const products = getProducts();
    if (!products.length) {
      renderErrorState(grid, 'Catalog data failed to load.');
      return;
    }

    const term = (query || '').trim().toLowerCase();
    const matches = products.filter((p) => {
      if (trendingOnly && !p.isTrending) return false;
      if (!term) return trendingOnly ? true : false;
      return (
        p.name.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        p.gender.toLowerCase().includes(term) ||
        (p.brand || '').toLowerCase().includes(term) ||
        (p.collections || []).join(' ').toLowerCase().includes(term)
      );
    });

    const displayList = (!term && !trendingOnly) ? products.filter((p) => p.isTrending).slice(0, 4) : matches;

    if (!displayList.length) {
      grid.innerHTML = `<p style="grid-column: 1 / -1; color: var(--text-muted); padding: 1rem 0;">No products matched "${escapeHtml(query)}". Try "saree", "watch", "handbag", or click Trending.</p>`;
      return;
    }

    grid.innerHTML = displayList.slice(0, 8).map((p) => `
      <a href="${resolvePath('pages/product.html?id=' + encodeURIComponent(p.id))}" class="search-mini-card">
        <img src="${resolvePath(p.image)}" alt="${escapeHtml(p.name)}">
        <div class="search-mini-info">
          <h4>${escapeHtml(p.name)}</h4>
          <p>${formatINR(p.price)} &bull; ★ ${Number(p.rating || 4.8).toFixed(1)}</p>
        </div>
      </a>
    `).join('');
  }

  function updateHeaderBadges() {
    const cartCount = getCart().reduce((sum, item) => sum + item.qty, 0);
    const wishCount = getWishlist().length;

    const cartBadge = document.getElementById('cart-badge');
    const wishBadge = document.getElementById('wishlist-badge');

    if (cartBadge) {
      cartBadge.textContent = String(cartCount);
      cartBadge.classList.toggle('is-empty', cartCount === 0);
    }
    if (wishBadge) {
      wishBadge.textContent = String(wishCount);
      wishBadge.classList.toggle('is-empty', wishCount === 0);
    }
  }

  /* ---------- Compare Tray & Side-by-Side Comparison Modal ---------- */
  function renderCompareTray() {
    const tray = document.getElementById('compare-tray');
    if (!tray) return;
    const ids = getCompareList();
    const items = ids.map(getProductById).filter(Boolean);
    if (!items.length) {
      tray.classList.add('is-hidden');
      tray.innerHTML = '';
      return;
    }
    tray.classList.remove('is-hidden');
    tray.innerHTML = `
      <span style="font-size:0.78rem; letter-spacing:0.08em;">Compare (${items.length}/3): <strong>${items.map((p) => escapeHtml(p.name)).join(' &bull; ')}</strong></span>
      <button type="button" class="btn btn-gold btn-sm" id="open-compare-modal-btn">Compare Now</button>
      <button type="button" class="btn btn-outline-light btn-sm" id="clear-compare-btn">Clear</button>
    `;
    document.getElementById('open-compare-modal-btn')?.addEventListener('click', openCompareModal);
    document.getElementById('clear-compare-btn')?.addEventListener('click', () => saveCompareList([]));
  }

  function openCompareModal() {
    const modal = document.getElementById('compare-modal');
    const content = document.getElementById('compare-modal-content');
    if (!modal || !content) return;
    const items = getCompareList().map(getProductById).filter(Boolean);
    if (!items.length) return;

    content.innerHTML = `
      <span class="section-eyebrow">Side-By-Side Specification Comparison</span>
      <h2 class="font-heading" style="font-size:1.5rem; margin-bottom:1.25rem;">Compare SS Imperio Pieces</h2>
      <div class="admin-table-wrap">
        <table class="compare-table">
          <thead>
            <tr>
              <th>Specification</th>
              ${items.map((p) => `<th>${escapeHtml(p.name)}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Image</strong></td>
              ${items.map((p) => `<td><img src="${resolvePath(p.image)}" alt="${escapeHtml(p.name)}" style="width:76px; height:98px; object-fit:cover;"></td>`).join('')}
            </tr>
            <tr>
              <td><strong>Category</strong></td>
              ${items.map((p) => `<td>${escapeHtml(formatSegmentLabel(p.gender))} &bull; ${escapeHtml(p.category)}</td>`).join('')}
            </tr>
            <tr>
              <td><strong>Brand Line</strong></td>
              ${items.map((p) => `<td>${escapeHtml(p.brand || 'SS Imperio Atelier')}</td>`).join('')}
            </tr>
            <tr>
              <td><strong>Price</strong></td>
              ${items.map((p) => `<td><strong>${formatINR(p.price)}</strong>${p.originalPrice ? ` <small style="text-decoration:line-through;">${formatINR(p.originalPrice)}</small>` : ''}</td>`).join('')}
            </tr>
            <tr>
              <td><strong>Rating</strong></td>
              ${items.map((p) => `<td>★ ${Number(p.rating || 4.8).toFixed(1)} (${p.reviews || 45})</td>`).join('')}
            </tr>
            <tr>
              <td><strong>Material / Fabric</strong></td>
              ${items.map((p) => `<td>${escapeHtml(p.fabric || 'Royal Blend')}</td>`).join('')}
            </tr>
            <tr>
              <td><strong>Sizes</strong></td>
              ${items.map((p) => `<td>${escapeHtml((p.sizes || []).join(', '))}</td>`).join('')}
            </tr>
            <tr>
              <td><strong>Stock</strong></td>
              ${items.map((p) => `<td>${p.stock != null ? p.stock + ' available' : 'In Stock'}</td>`).join('')}
            </tr>
          </tbody>
        </table>
      </div>
    `;
    modal.classList.add('open');
  }

  /* ---------- Product Card Builder ---------- */
  function buildProductCardHTML(product) {
    const discount = getDiscountPercent(product);
    const wished = isInWishlist(product.id);
    const productUrl = resolvePath(`pages/product.html?id=${encodeURIComponent(product.id)}`);
    const ratingVal = Number(product.rating || 4.8);
    const reviewsVal = Number(product.reviews || 45);
    const genderLabel = formatSegmentLabel(product.gender, true);

    const colorDots = (product.colors || []).map((c, idx) => `
      <button type="button"
        class="color-dot ${idx === 0 ? 'selected' : ''}"
        style="background-color: ${c.hex};"
        data-color="${escapeHtml(c.name)}"
        aria-label="Select color ${escapeHtml(c.name)}"
        title="${escapeHtml(c.name)}"></button>
    `).join('');

    const sizePills = (product.sizes || ['Standard']).map((s, idx) => `
      <button type="button"
        class="size-pill ${idx === 0 ? 'selected' : ''}"
        data-size="${escapeHtml(s)}"
        aria-label="Select size ${escapeHtml(s)}">${escapeHtml(s)}</button>
    `).join('');

    return `
      <article class="product-card" data-product-id="${escapeHtml(product.id)}">
        <div class="product-media">
          <div class="product-badges">
            ${discount > 0 ? `<span class="badge-discount">${discount}% OFF</span>` : ''}
            ${product.isLimitedEdition ? `<span class="badge-tag">Limited Edition</span>` : (product.isTrending ? `<span class="badge-trending">Trending</span>` : '')}
            ${product.isNewArrival ? `<span class="badge-new">New</span>` : ''}
          </div>
          <button type="button"
            class="product-wishlist-btn ${wished ? 'is-active' : ''}"
            data-action="wishlist"
            aria-label="${wished ? 'Remove from wishlist' : 'Save to wishlist'}">
            <svg viewBox="0 0 24 24" fill="${wished ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
          <a href="${productUrl}" aria-label="View ${escapeHtml(product.name)}">
            <img src="${resolvePath(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy">
          </a>
          <div class="product-quick-bar">
            <button type="button" class="quick-view-btn" data-action="quickview">Quick View</button>
            <button type="button" class="quick-view-btn" data-action="compare">Compare</button>
          </div>
        </div>

        <div class="product-body">
          <span class="product-category">${escapeHtml(genderLabel)} &bull; ${escapeHtml(product.category)}</span>
          <h3 class="product-title"><a href="${productUrl}">${escapeHtml(product.name)}</a></h3>

          <div class="product-rating" aria-label="Rated ${ratingVal} out of 5">
            <span class="rating-stars">${renderStarString(ratingVal)}</span>
            <span class="rating-score">${ratingVal.toFixed(1)}</span>
            <span class="rating-reviews">(${reviewsVal})</span>
          </div>

          <div class="product-price-row">
            <span class="price-current">${formatINR(product.price)}</span>
            ${product.originalPrice ? `<span class="price-original">${formatINR(product.originalPrice)}</span>` : ''}
            ${discount > 0 ? `<span class="price-save">(${discount}% off)</span>` : ''}
          </div>

          <div class="product-variants">
            <div class="swatch-row" role="group" aria-label="Available colours">${colorDots}</div>
            <div class="size-pills" role="group" aria-label="Available sizes">${sizePills}</div>
          </div>

          <div class="product-card-footer">
            <button type="button" class="btn btn-primary btn-sm" data-action="add-to-cart">Add to Cart</button>
            <button type="button" class="btn btn-gold btn-sm" data-action="buy-now">Buy Now</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderProductGrid(container, list, onReset) {
    if (!container) return;
    const all = getProducts();
    if (!all.length) {
      renderErrorState(container, 'Unable to load SS IMPERIO product catalog.');
      return;
    }
    if (!list.length) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h2>No Matching Pieces Found</h2>
          <p>No items matched your current search or filter criteria. Clear filters to explore all ${all.length} SS IMPERIO designs.</p>
          <button type="button" class="btn btn-primary" id="empty-reset-btn">Clear All Filters</button>
        </div>
      `;
      const btn = document.getElementById('empty-reset-btn');
      if (btn && typeof onReset === 'function') btn.addEventListener('click', onReset);
      return;
    }
    container.innerHTML = list.map(buildProductCardHTML).join('');
  }

  function bindGlobalCardDelegation() {
    document.addEventListener('click', (e) => {
      const directAddBtn = e.target.closest('[data-add-cart]');
      if (directAddBtn && directAddBtn.dataset.addCart) {
        addToCart(directAddBtn.dataset.addCart, null, null, 1);
        return;
      }

      const card = e.target.closest('.product-card');
      if (!card) return;
      const productId = card.dataset.productId;
      if (!productId) return;

      const colorBtn = e.target.closest('.color-dot');
      if (colorBtn) {
        card.querySelectorAll('.color-dot').forEach((b) => b.classList.remove('selected'));
        colorBtn.classList.add('selected');
        return;
      }

      const sizeBtn = e.target.closest('.size-pill');
      if (sizeBtn) {
        card.querySelectorAll('.size-pill').forEach((b) => b.classList.remove('selected'));
        sizeBtn.classList.add('selected');
        return;
      }

      const actionEl = e.target.closest('[data-action]');
      if (!actionEl) return;
      const action = actionEl.dataset.action;
      const selectedSize = card.querySelector('.size-pill.selected')?.dataset.size;
      const selectedColor = card.querySelector('.color-dot.selected')?.dataset.color;

      if (action === 'wishlist') {
        const active = toggleWishlist(productId);
        document.querySelectorAll(`.product-card[data-product-id="${productId}"] .product-wishlist-btn`).forEach((btn) => {
          btn.classList.toggle('is-active', active);
          const svg = btn.querySelector('svg');
          if (svg) svg.setAttribute('fill', active ? 'currentColor' : 'none');
        });
        if (document.body.dataset.page === 'wishlist') initWishlistPage();
        if (document.body.dataset.page === 'profile') initProfilePage();
      } else if (action === 'add-to-cart') {
        addToCart(productId, selectedSize, selectedColor, 1);
      } else if (action === 'buy-now') {
        buyNow(productId, selectedSize, selectedColor, 1);
      } else if (action === 'quickview') {
        openQuickView(productId);
      } else if (action === 'compare') {
        toggleCompare(productId);
      }
    });
  }

  function openQuickView(productId) {
    const product = getProductById(productId);
    const modal = document.getElementById('quickview-modal');
    const content = document.getElementById('quickview-content');
    if (!product || !modal || !content) return;

    trackRecentlyViewed(product.id);
    const discount = getDiscountPercent(product);
    const pdpUrl = resolvePath(`pages/product.html?id=${encodeURIComponent(product.id)}`);
    let chosenSize = (product.sizes || ['Standard'])[0];
    let chosenColor = (product.colors && product.colors[0] && product.colors[0].name) || 'Royal Black';
    const ratingVal = Number(product.rating || 4.8);

    content.innerHTML = `
      <div class="quickview-grid">
        <div class="quickview-media">
          <img src="${resolvePath(product.image)}" alt="${escapeHtml(product.name)}">
        </div>
        <div class="quickview-body">
          <span class="section-eyebrow">${escapeHtml(product.brand || 'SS Imperio Atelier')} &bull; ${escapeHtml(product.category)}</span>
          <h2 class="font-heading" style="font-size: 1.5rem; margin-bottom: 0.45rem;">${escapeHtml(product.name)}</h2>
          <div class="product-rating" style="margin-bottom: 0.75rem;">
            <span class="rating-stars">${renderStarString(ratingVal)}</span>
            <span class="rating-score">${ratingVal.toFixed(1)}</span>
            <span class="rating-reviews">(${product.reviews || 45} reviews)</span>
          </div>
          <div class="product-price-row">
            <span class="pdp-price" style="font-size: 1.35rem;">${formatINR(product.price)}</span>
            ${product.originalPrice ? `<span class="price-original">${formatINR(product.originalPrice)}</span>` : ''}
            ${discount > 0 ? `<span class="badge-discount">${discount}% OFF</span>` : ''}
          </div>
          <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 1.25rem;">${escapeHtml(product.description)}</p>

          <div class="pdp-option-group">
            <span class="pdp-option-label">Colour: <span id="qv-color-label">${escapeHtml(chosenColor)}</span></span>
            <div class="swatch-row">
              ${(product.colors || []).map((c, i) => `
                <button type="button" class="color-dot ${i === 0 ? 'selected' : ''}" style="background-color:${c.hex}; width:22px; height:22px;" data-qv-color="${escapeHtml(c.name)}" aria-label="${escapeHtml(c.name)}"></button>
              `).join('')}
            </div>
          </div>

          <div class="pdp-option-group">
            <span class="pdp-option-label">Size</span>
            <div class="size-pills">
              ${(product.sizes || ['Standard']).map((s, i) => `
                <button type="button" class="pdp-size-btn ${i === 0 ? 'selected' : ''}" data-qv-size="${escapeHtml(s)}">${escapeHtml(s)}</button>
              `).join('')}
            </div>
          </div>

          <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.65rem; margin-top:1.25rem;">
            <button type="button" class="btn btn-primary" id="qv-add-btn">Add to Cart</button>
            <button type="button" class="btn btn-gold" id="qv-buy-btn">Buy Now</button>
          </div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.65rem; margin-top:0.65rem;">
            <a href="${pdpUrl}" class="btn btn-outline btn-sm" style="text-align:center;">View Details</a>
            <a href="${pdpUrl}&amp;view=360" class="btn btn-outline btn-sm" style="text-align:center;">360&deg; Studio View</a>
          </div>
        </div>
      </div>
    `;

    content.querySelectorAll('[data-qv-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        content.querySelectorAll('[data-qv-color]').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        chosenColor = btn.dataset.qvColor;
        const lbl = document.getElementById('qv-color-label');
        if (lbl) lbl.textContent = chosenColor;
      });
    });

    content.querySelectorAll('[data-qv-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        content.querySelectorAll('[data-qv-size]').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        chosenSize = btn.dataset.qvSize;
      });
    });

    document.getElementById('qv-add-btn')?.addEventListener('click', () => {
      addToCart(product.id, chosenSize, chosenColor, 1);
      modal.classList.remove('open');
    });

    document.getElementById('qv-buy-btn')?.addEventListener('click', () => {
      buyNow(product.id, chosenSize, chosenColor, 1);
    });

    modal.classList.add('open');
  }

  /* ==========================================================================
     REUSABLE COLLECTION EXPLORER (Category, Brand, Price, Size, Colour, Sort)
     ========================================================================== */
  function mountCollectionExplorer(mountEl, options = {}) {
    if (!mountEl) return;
    const catalog = getProducts();
    if (!catalog.length) {
      renderErrorState(mountEl, 'Product catalog data could not be loaded.');
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const defaultGender = options.fixedGender || params.get('gender') || 'all';
    const defaultCollection = options.fixedCollection || params.get('collection') || params.get('col') || 'all';
    const defaultCategory = options.fixedCat || params.get('cat') || 'All';
    const defaultSearch = params.get('q') || '';
    const brands = ['All Brands', ...new Set(catalog.map((p) => p.brand).filter(Boolean))];

    const state = {
      gender: defaultGender,
      category: defaultCategory,
      brand: 'All Brands',
      exclusive: defaultCollection !== 'all' ? defaultCollection : 'none',
      search: defaultSearch,
      searchTrendingMode: false,
      priceRange: 'all',
      size: 'All',
      colour: 'All',
      onlyTrending: defaultCollection === 'trending',
      onlyNewArrivals: defaultCollection === 'new-arrivals',
      onlyBestSellers: defaultCollection === 'best-sellers',
      onlyPremium: defaultCollection === 'premium',
      onlyLimited: defaultCollection === 'limited-edition',
      sortBy: 'featured',
      activeCatKey: ''
    };

    if (options.fixedGender === 'men' && defaultCategory === 'All') state.activeCatKey = 'men:All';
    if (state.exclusive !== 'none') state.activeCatKey = `exclusive:${state.exclusive}`;

    mountEl.innerHTML = `
      ${options.hideCategoryNav ? '' : `
        <div class="category-groups-grid" id="exp-category-groups">
          ${CATEGORY_GROUPS.map((grp) => `
            <div class="category-group-card">
              <div class="category-group-header">
                <h3 class="category-group-title">${escapeHtml(grp.label)}</h3>
                <span class="category-group-count">${grp.items.length} Views</span>
              </div>
              <div class="category-btn-grid">
                ${grp.items.map((item) => `
                  <button type="button"
                    class="cat-nav-btn"
                    data-cat-key="${escapeHtml(item.key)}"
                    data-cat-gender="${escapeHtml(item.gender || '')}"
                    data-cat-name="${escapeHtml(item.category || '')}"
                    data-cat-exclusive="${escapeHtml(item.exclusive || '')}">
                    ${escapeHtml(item.label)}
                  </button>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      `}

      <div class="filter-panel" aria-label="Search, Filter and Sort Controls">
        <div class="filter-top-row">
          <div class="search-box-inline">
            <label for="exp-search-input" class="sr-only">Search products by name or keyword</label>
            <input type="search" id="exp-search-input" placeholder="Search sarees, suits, watches, handbags, sneakers..." value="${escapeHtml(state.search)}">
          </div>

          <button type="button" class="trending-search-btn" id="exp-search-trending-btn">
            Search Trending Products
          </button>

          <div>
            <label for="exp-sort-select" class="sr-only">Sort products</label>
            <select id="exp-sort-select" class="toolbar-select" style="width:100%;">
              <option value="featured">Sort: Featured</option>
              <option value="popularity">Sort: Popularity</option>
              <option value="newest">Sort: Newest First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Sort: Customer Rating</option>
              <option value="bestselling">Sort: Best Selling</option>
            </select>
          </div>
        </div>

        <div class="filter-grid-controls">
          <div class="filter-control-group">
            <span class="filter-label">Segment</span>
            <div class="mini-pill-row" id="exp-gender-pills">
              ${['all', 'men', 'women', 'accessories', 'kids', 'home-needs', 'beauty'].map((g) => `
                <button type="button" class="mini-filter-pill ${state.gender === g ? 'active' : ''}" data-filter-gender="${g}">
                  ${g === 'all' ? 'All' : formatSegmentLabel(g)}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="filter-control-group">
            <span class="filter-label">Price &amp; Brand</span>
            <div style="display:grid; gap:0.45rem;">
              <select id="exp-price-select" class="toolbar-select">
                ${PRICE_RANGES.map((r) => `<option value="${r.id}">${escapeHtml(r.label)}</option>`).join('')}
              </select>
              <select id="exp-brand-select" class="toolbar-select">
                ${brands.map((b) => `<option value="${escapeHtml(b)}">${escapeHtml(b)}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="filter-control-group">
            <span class="filter-label">Size</span>
            <div class="mini-pill-row" id="exp-size-pills">
              ${SIZES_LIST.map((sz) => `
                <button type="button" class="mini-filter-pill ${state.size === sz ? 'active' : ''}" data-filter-size="${sz}">${sz}</button>
              `).join('')}
            </div>
          </div>

          <div class="filter-control-group">
            <span class="filter-label">Highlights</span>
            <div class="mini-pill-row">
              <button type="button" class="mini-filter-pill" id="exp-toggle-trending">Trending</button>
              <button type="button" class="mini-filter-pill" id="exp-toggle-new">New Arrivals</button>
              <button type="button" class="mini-filter-pill" id="exp-toggle-best">Best Sellers</button>
            </div>
          </div>
        </div>

        <div style="margin-top: 1.1rem; padding-top: 1rem; border-top: 1px solid var(--border-subtle);">
          <span class="filter-label" style="display:block; margin-bottom:0.5rem;">Colour</span>
          <div class="mini-pill-row" id="exp-colour-pills">
            ${COLOUR_FILTERS.map((c) => `
              <button type="button" class="colour-filter-btn ${state.colour === c.family ? 'active' : ''}" data-filter-colour="${c.family}">
                ${c.hex ? `<span class="colour-swatch-mini" style="background-color:${c.hex};"></span>` : ''}
                <span>${escapeHtml(c.label)}</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="collection-meta-bar">
        <div class="collection-counts" id="exp-counts-bar"></div>
        <div class="active-filters-bar" id="exp-active-chips"></div>
      </div>

      <div class="products-grid" id="exp-products-grid"></div>
    `;

    const gridEl = document.getElementById('exp-products-grid');
    const countsEl = document.getElementById('exp-counts-bar');
    const chipsEl = document.getElementById('exp-active-chips');
    const searchInput = document.getElementById('exp-search-input');
    const searchTrendingBtn = document.getElementById('exp-search-trending-btn');
    const sortSelect = document.getElementById('exp-sort-select');
    const priceSelect = document.getElementById('exp-price-select');
    const brandSelect = document.getElementById('exp-brand-select');
    const toggleTrending = document.getElementById('exp-toggle-trending');
    const toggleNew = document.getElementById('exp-toggle-new');
    const toggleBest = document.getElementById('exp-toggle-best');

    function matchesPriceRange(price, rangeId) {
      if (rangeId === 'under-499') return price <= 499;
      if (rangeId === 'under-999') return price <= 999;
      if (rangeId === '1000-1999') return price >= 1000 && price <= 1999;
      if (rangeId === '2000-plus') return price >= 2000;
      if (rangeId === 'under-699') return price < 700;
      if (rangeId === '700-1299') return price >= 700 && price <= 1299;
      if (rangeId === '1300-1999') return price >= 1300 && price <= 1999;
      return true;
    }

    function syncControlUI() {
      mountEl.querySelectorAll('.cat-nav-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.catKey === state.activeCatKey);
      });
      mountEl.querySelectorAll('[data-filter-gender]').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.filterGender === state.gender);
      });
      mountEl.querySelectorAll('[data-filter-size]').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.filterSize === state.size);
      });
      mountEl.querySelectorAll('[data-filter-colour]').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.filterColour === state.colour);
      });
      if (toggleTrending) toggleTrending.classList.toggle('active', state.onlyTrending);
      if (toggleNew) toggleNew.classList.toggle('active', state.onlyNewArrivals);
      if (toggleBest) toggleBest.classList.toggle('active', state.onlyBestSellers);
      if (searchTrendingBtn) searchTrendingBtn.classList.toggle('active', state.searchTrendingMode);
      if (priceSelect) priceSelect.value = state.priceRange;
      if (brandSelect) brandSelect.value = state.brand;
      if (sortSelect) sortSelect.value = state.sortBy;
    }

    function resetAllFilters() {
      state.gender = options.fixedGender || 'all';
      state.category = options.fixedCat || 'All';
      state.brand = 'All Brands';
      state.exclusive = options.fixedCollection && options.fixedCollection !== 'all' ? options.fixedCollection : 'none';
      state.search = '';
      state.searchTrendingMode = false;
      state.priceRange = 'all';
      state.size = 'All';
      state.colour = 'All';
      state.onlyTrending = options.fixedCollection === 'trending';
      state.onlyNewArrivals = options.fixedCollection === 'new-arrivals';
      state.onlyBestSellers = options.fixedCollection === 'best-sellers';
      state.onlyPremium = options.fixedCollection === 'premium';
      state.onlyLimited = options.fixedCollection === 'limited-edition';
      state.sortBy = 'featured';
      state.activeCatKey = '';
      if (searchInput) searchInput.value = '';
      renderWithLoading();
    }

    function matchesCategoryFilter(productCat, selectedCat) {
      if (selectedCat === 'All') return true;
      if (productCat === selectedCat) return true;
      const aliases = {
        Jeans: ['Jeans', 'Slim Fit Jeans', 'Baggy Jeans', 'Wide-Leg Jeans'],
        Trousers: ['Trousers', 'Formal Trousers'],
        Dresses: ['Dresses', 'Western Dresses', 'Casual Dresses'],
        Tops: ['Tops', 'Premium Tops', 'Crop Tops'],
        'Wallets & Belts': ['Wallets', 'Belts']
      };
      return Array.isArray(aliases[selectedCat]) && aliases[selectedCat].includes(productCat);
    }

    function applyAndRender() {
      syncControlUI();
      const all = getProducts();

      let list = all.filter((p) => {
        if (state.gender !== 'all' && p.gender !== state.gender) return false;
        if (!matchesCategoryFilter(p.category, state.category)) return false;
        if (state.brand !== 'All Brands' && p.brand !== state.brand) return false;

        if (state.exclusive === 'royal' && !(p.isRoyalExclusive || (p.collections || []).includes('royal'))) return false;
        if (state.exclusive === 'sarees' && !(p.category === 'Sarees' || (p.collections || []).includes('sarees'))) return false;
        if (state.exclusive === 'watches' && p.category !== 'Watches') return false;
        if (state.exclusive === 'shoes' && !(p.category === 'Shoes' || p.category === 'Sneakers')) return false;
        if (state.exclusive === 'old-money' && !(p.collections || []).includes('old-money')) return false;
        if (state.exclusive === 'streetwear' && !(p.collections || []).includes('streetwear')) return false;
        if (state.exclusive === 'imperial-elite' && !(p.collections || []).includes('imperial-elite')) return false;
        if (state.exclusive === 'most-popular' && !((p.collections || []).includes('most-popular') || (p.popularityScore || 0) >= 88)) return false;
        if (state.exclusive === 'festive' && !(p.collections || []).includes('festive')) return false;
        if (state.exclusive === 'summer' && !(p.collections || []).includes('summer')) return false;
        if (state.exclusive === 'winter' && !(p.collections || []).includes('winter')) return false;
        if (state.exclusive === 'under-499' && !(p.price <= 499 || (p.collections || []).includes('under-499'))) return false;
        if (state.exclusive === 'under-999' && !(p.price <= 999 || (p.collections || []).includes('under-999'))) return false;

        if (state.onlyTrending && !p.isTrending) return false;
        if (state.onlyNewArrivals && !p.isNewArrival) return false;
        if (state.onlyBestSellers && !p.isBestSeller) return false;
        if (state.onlyPremium && !p.isPremiumCollection) return false;
        if (state.onlyLimited && !p.isLimitedEdition) return false;

        if (!matchesPriceRange(p.price, state.priceRange)) return false;
        if (state.size !== 'All' && !(p.sizes || []).includes(state.size)) return false;
        if (state.colour !== 'All' && !(p.colors || []).some((c) => c.family === state.colour)) return false;

        if (state.search.trim()) {
          const q = state.search.trim().toLowerCase();
          const hay = `${p.name} ${p.category} ${p.gender} ${p.brand || ''} ${p.description} ${(p.collections || []).join(' ')}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      list = [...list];
      switch (state.sortBy) {
        case 'popularity':
          list.sort((a, b) => (b.popularityScore || 0) - (a.popularityScore || 0));
          break;
        case 'newest':
          list.sort((a, b) => (b.releaseOrder || 0) - (a.releaseOrder || 0));
          break;
        case 'price-asc':
          list.sort((a, b) => a.price - b.price);
          break;
        case 'price-desc':
          list.sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
          break;
        case 'bestselling':
          list.sort((a, b) => (b.salesCount || 0) - (a.salesCount || 0));
          break;
        default:
          break;
      }

      const total = all.length;
      const count = list.length;
      if (countsEl) {
        countsEl.innerHTML = `
          <span><strong>Showing ${count} ${count === 1 ? 'piece' : 'pieces'}</strong></span>
          <span>Total Products: <strong>${total}</strong></span>
          <span>Filtered: <strong>${count}</strong></span>
        `;
      }

      const chips = [];
      if (state.gender !== 'all') chips.push({ key: 'gender', label: `Segment: ${formatSegmentLabel(state.gender)}` });
      if (state.category !== 'All') chips.push({ key: 'category', label: `Category: ${state.category}` });
      if (state.brand !== 'All Brands') chips.push({ key: 'brand', label: `Brand: ${state.brand}` });
      if (state.onlyPremium) chips.push({ key: 'premium', label: 'Premium Collections' });
      if (state.onlyTrending) chips.push({ key: 'trending', label: 'Trending' });
      if (state.onlyNewArrivals) chips.push({ key: 'new', label: 'New Arrivals' });
      if (state.onlyBestSellers) chips.push({ key: 'best', label: 'Best Sellers' });
      if (state.onlyLimited) chips.push({ key: 'limited', label: 'Limited Edition' });
      if (state.exclusive && state.exclusive !== 'none' && !['premium', 'trending', 'new-arrivals', 'best-sellers', 'limited-edition'].includes(state.exclusive)) {
        const colMeta = typeof COLLECTION_INFO !== 'undefined' && COLLECTION_INFO[state.exclusive];
        chips.push({ key: 'exclusive', label: colMeta ? colMeta.title : state.exclusive });
      }
      if (state.priceRange !== 'all') {
        const pr = PRICE_RANGES.find((r) => r.id === state.priceRange);
        chips.push({ key: 'price', label: `Price: ${pr ? pr.label : state.priceRange}` });
      }
      if (state.size !== 'All') chips.push({ key: 'size', label: `Size: ${state.size}` });
      if (state.colour !== 'All') chips.push({ key: 'colour', label: `Colour: ${state.colour}` });
      if (state.search.trim()) chips.push({ key: 'search', label: `Search: "${state.search.trim()}"` });

      if (chipsEl) {
        chipsEl.innerHTML = chips.map((c) => `
          <span class="active-filter-chip">
            <span>${escapeHtml(c.label)}</span>
            <button type="button" data-clear-chip="${c.key}" aria-label="Remove ${escapeHtml(c.label)}">&times;</button>
          </span>
        `).join('') + (chips.length ? `<button type="button" class="clear-filters-btn" id="exp-clear-all">Clear All Filters</button>` : '');

        chipsEl.querySelectorAll('[data-clear-chip]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const k = btn.dataset.clearChip;
            if (k === 'gender') { state.gender = 'all'; state.activeCatKey = ''; }
            if (k === 'category') { state.category = 'All'; state.activeCatKey = ''; }
            if (k === 'brand') state.brand = 'All Brands';
            if (k === 'premium') { state.onlyPremium = false; state.activeCatKey = ''; }
            if (k === 'trending') { state.onlyTrending = false; state.searchTrendingMode = false; state.activeCatKey = ''; }
            if (k === 'new') { state.onlyNewArrivals = false; state.activeCatKey = ''; }
            if (k === 'best') { state.onlyBestSellers = false; state.activeCatKey = ''; }
            if (k === 'limited') { state.onlyLimited = false; state.activeCatKey = ''; }
            if (k === 'exclusive') { state.exclusive = 'none'; state.activeCatKey = ''; }
            if (k === 'price') state.priceRange = 'all';
            if (k === 'size') state.size = 'All';
            if (k === 'colour') state.colour = 'All';
            if (k === 'search') { state.search = ''; if (searchInput) searchInput.value = ''; }
            applyAndRender();
          });
        });

        document.getElementById('exp-clear-all')?.addEventListener('click', resetAllFilters);
      }

      renderProductGrid(gridEl, list, resetAllFilters);
    }

    function renderWithLoading() {
      renderLoadingSkeleton(gridEl, 4);
      setTimeout(applyAndRender, 90);
    }

    mountEl.querySelectorAll('.cat-nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.catKey;
        const gender = btn.dataset.catGender;
        const cat = btn.dataset.catName;
        const excl = btn.dataset.catExclusive;

        state.activeCatKey = key;
        if (excl) {
          state.gender = 'all';
          state.category = 'All';
          state.exclusive = excl;
          state.onlyPremium = excl === 'premium';
          state.onlyTrending = excl === 'trending';
          state.onlyNewArrivals = excl === 'new-arrivals';
          state.onlyBestSellers = excl === 'best-sellers';
          state.onlyLimited = excl === 'limited-edition';
        } else {
          state.exclusive = 'none';
          state.onlyPremium = false;
          state.onlyTrending = false;
          state.onlyNewArrivals = false;
          state.onlyBestSellers = false;
          state.onlyLimited = false;
          state.gender = gender || 'all';
          state.category = cat || 'All';
        }
        renderWithLoading();
      });
    });

    searchInput?.addEventListener('input', () => { state.search = searchInput.value; applyAndRender(); });
    searchTrendingBtn?.addEventListener('click', () => {
      state.searchTrendingMode = !state.searchTrendingMode;
      state.onlyTrending = state.searchTrendingMode;
      if (state.searchTrendingMode && searchInput) searchInput.focus();
      applyAndRender();
    });
    sortSelect?.addEventListener('change', () => { state.sortBy = sortSelect.value; applyAndRender(); });
    priceSelect?.addEventListener('change', () => { state.priceRange = priceSelect.value; applyAndRender(); });
    brandSelect?.addEventListener('change', () => { state.brand = brandSelect.value; applyAndRender(); });

    mountEl.querySelectorAll('[data-filter-gender]').forEach((btn) => {
      btn.addEventListener('click', () => { state.gender = btn.dataset.filterGender; state.activeCatKey = ''; applyAndRender(); });
    });
    mountEl.querySelectorAll('[data-filter-size]').forEach((btn) => {
      btn.addEventListener('click', () => { state.size = btn.dataset.filterSize; applyAndRender(); });
    });
    mountEl.querySelectorAll('[data-filter-colour]').forEach((btn) => {
      btn.addEventListener('click', () => { state.colour = btn.dataset.filterColour; applyAndRender(); });
    });

    toggleTrending?.addEventListener('click', () => { state.onlyTrending = !state.onlyTrending; state.searchTrendingMode = state.onlyTrending; applyAndRender(); });
    toggleNew?.addEventListener('click', () => { state.onlyNewArrivals = !state.onlyNewArrivals; applyAndRender(); });
    toggleBest?.addEventListener('click', () => { state.onlyBestSellers = !state.onlyBestSellers; applyAndRender(); });

    renderWithLoading();
  }

  /* ==========================================================================
     AI STYLE ASSISTANT, COMPLETE THE LOOK & GIFT CARDS
     ========================================================================== */
  function initAIStyleAssistant(mount) {
    if (!mount) return;
    const products = getProducts();
    if (!products.length) return;

    mount.innerHTML = `
      <div class="ai-assistant-card">
        <div class="demo-notice" style="margin-bottom:1.25rem;">
          <strong>AI Style Assistant (Frontend Demo):</strong> Curates tailored outfit combinations using SS IMPERIO's style rules engine. Connect a live LLM endpoint when deploying backend services.
        </div>

        <div class="ai-controls-grid">
          <div class="form-field">
            <label for="ai-occasion">Occasion</label>
            <select id="ai-occasion">
              <option value="royal">Wedding &amp; Royal Festive</option>
              <option value="old-money">Old Money Smart Casual</option>
              <option value="formal">Boardroom &amp; Formal</option>
              <option value="streetwear">Modern Street Luxury</option>
            </select>
          </div>
          <div class="form-field">
            <label for="ai-segment">Preference</label>
            <select id="ai-segment">
              <option value="men">Men's Ensemble</option>
              <option value="women">Women's Ensemble</option>
            </select>
          </div>
          <div class="form-field">
            <label for="ai-budget">Budget Tier</label>
            <select id="ai-budget">
              <option value="all">All Budgets</option>
              <option value="under-2000">Under ₹2,000 per piece</option>
            </select>
          </div>
          <div>
            <button type="button" class="btn btn-gold btn-block" id="ai-curate-btn">Curate My Look</button>
          </div>
        </div>

        <div id="ai-look-output"></div>
      </div>
    `;

    function generateLook() {
      const occasion = document.getElementById('ai-occasion').value;
      const segment = document.getElementById('ai-segment').value;
      const budget = document.getElementById('ai-budget').value;
      const out = document.getElementById('ai-look-output');

      const maxP = budget === 'under-2000' ? 1999 : 99999;
      const mainPool = products.filter((p) => p.gender === segment && p.price <= maxP && (p.collections || []).includes(occasion));
      const primary = mainPool[0] || products.find((p) => p.gender === segment && p.price <= maxP) || products[0];
      const watch = products.find((p) => p.category === 'Watches' && p.price <= maxP) || products.find((p) => p.category === 'Watches');
      const footwearOrBag = products.find((p) => (segment === 'women' ? p.category === 'Handbags' : p.category === 'Shoes') && p.price <= maxP)
        || products.find((p) => p.gender === 'accessories');

      const lookItems = [primary, watch, footwearOrBag].filter(Boolean);
      const lookTotal = lookItems.reduce((s, p) => s + p.price, 0);

      out.innerHTML = `
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.75rem; margin-bottom:1.25rem; padding-top:1rem; border-top:1px solid var(--border-subtle);">
          <span><strong>Stylist Note:</strong> Paired <strong>${escapeHtml(primary.name)}</strong> with sovereign accessories for a balanced ${escapeHtml(occasion.replace('-', ' '))} silhouette.</span>
          <button type="button" class="btn btn-primary btn-sm" id="ai-add-all-btn">Add Complete Look (${formatINR(lookTotal)})</button>
        </div>
        <div class="products-grid" style="grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));">
          ${lookItems.map(buildProductCardHTML).join('')}
        </div>
      `;

      document.getElementById('ai-add-all-btn')?.addEventListener('click', () => {
        lookItems.forEach((item) => addToCart(item.id, null, null, 1, true));
        showToast(`Added ${lookItems.length}-piece curated look to your Shopping Bag.`);
      });
    }

    document.getElementById('ai-curate-btn')?.addEventListener('click', generateLook);
    generateLook();
  }

  function initGiftCardWidget(mount) {
    if (!mount) return;
    let selectedAmt = 2500;
    mount.innerHTML = `
      <div class="gift-card-grid">
        <div class="gift-card-preview">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="font-heading" style="color:var(--color-gold); letter-spacing:0.18em;">SS IMPERIO</span>
            <span style="font-size:0.72rem; letter-spacing:0.15em; text-transform:uppercase; color:var(--color-champagne);">Digital E-Card</span>
          </div>
          <div>
            <div class="font-heading" style="font-size:2.1rem; color:var(--color-gold);" id="gc-preview-amt">${formatINR(selectedAmt)}</div>
            <div style="font-size:0.84rem; color:var(--color-champagne); font-style:italic;">The Art of Royal Fashion — Valid Across All Collections</div>
          </div>
        </div>

        <form id="gift-card-form" class="panel-card" novalidate>
          <span class="section-eyebrow">Royal Gifting</span>
          <h3 class="font-heading" style="font-size:1.35rem; margin-bottom:1rem;">Send an SS IMPERIO Gift Card</h3>
          <div class="pdp-option-group">
            <span class="pdp-option-label">Select Value</span>
            <div class="mini-pill-row" id="gc-amt-pills">
              ${[1000, 2500, 5000, 10000].map((a) => `
                <button type="button" class="mini-filter-pill ${a === selectedAmt ? 'active' : ''}" data-gc-amt="${a}">${formatINR(a)}</button>
              `).join('')}
            </div>
          </div>
          <div class="form-grid" style="margin-bottom:1rem;">
            <div class="form-field">
              <label for="gc-email">Recipient Email</label>
              <input type="email" id="gc-email" required placeholder="recipient@example.com">
            </div>
            <div class="form-field">
              <label for="gc-msg">Royal Message (Optional)</label>
              <input type="text" id="gc-msg" placeholder="Wishing you timeless elegance.">
            </div>
          </div>
          <p class="form-feedback dark-error" id="gc-fb"></p>
          <button type="submit" class="btn btn-gold btn-block">Add Gift Card to Bag</button>
        </form>
      </div>
    `;

    mount.querySelectorAll('[data-gc-amt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedAmt = Number(btn.dataset.gcAmt);
        mount.querySelectorAll('[data-gc-amt]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const prev = document.getElementById('gc-preview-amt');
        if (prev) prev.textContent = formatINR(selectedAmt);
      });
    });

    document.getElementById('gift-card-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('gc-email').value.trim();
      const msg = document.getElementById('gc-msg').value.trim();
      const fb = document.getElementById('gc-fb');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (fb) fb.textContent = 'Please enter a valid recipient email address.';
        return;
      }
      if (fb) fb.textContent = '';
      addGiftCardToCart(selectedAmt, email, msg);
      e.target.reset();
    });
  }

  /* ==========================================================================
     PAGE INITIALIZERS
     ========================================================================== */
  function initHomePage() {
    const products = getProducts();

    renderProductGrid(document.getElementById('home-trending-grid'), products.filter((p) => p.isTrending).slice(0, 4));
    renderProductGrid(document.getElementById('home-new-grid'), products.filter((p) => p.isNewArrival).slice(0, 4));
    renderProductGrid(document.getElementById('home-bestsellers-grid'), products.filter((p) => p.isBestSeller).slice(0, 4));
    renderProductGrid(document.getElementById('home-royal-grid'), products.filter((p) => p.isPremiumCollection || p.isRoyalExclusive).slice(0, 4));
    renderProductGrid(
      document.getElementById('home-seasonal-grid'),
      products.filter((p) => (p.collections || []).some((c) => c === 'summer' || c === 'winter' || c === 'festive')).slice(0, 4)
    );

    /* Complete The Look */
    const ctlItems = [
      products.find((p) => p.id === 'm-maharaja-blazer'),
      products.find((p) => p.id === 'wt-sovereign-chrono'),
      products.find((p) => p.id === 'sh-royal-velvet-loafer'),
      products.find((p) => p.id === 'acc-gold-sunglasses')
    ].filter(Boolean);
    renderProductGrid(document.getElementById('home-complete-look-grid'), ctlItems);

    /* Dynamic Promotional Banners (Synced with Admin) */
    const promoMount = document.getElementById('home-promo-banners');
    if (promoMount) {
      const banners = getBanners();
      promoMount.innerHTML = banners.map((b, i) => `
        <div class="promo-banner-card ${i % 2 === 1 ? 'is-burgundy' : ''}">
          <span class="section-eyebrow" style="color:var(--color-gold);">${escapeHtml(b.eyebrow)}</span>
          <h3>${escapeHtml(b.title)}</h3>
          <p>${escapeHtml(b.copy)}</p>
          <div><a href="${resolvePath(b.ctaLink || 'pages/collections.html')}" class="btn ${i % 2 === 1 ? 'btn-outline-light' : 'btn-gold'} btn-sm">${escapeHtml(b.ctaText || 'Explore')}</a></div>
        </div>
      `).join('');
    }

    initAIStyleAssistant(document.getElementById('home-ai-stylist-mount'));
    initGiftCardWidget(document.getElementById('home-gift-card-mount'));

    const explorerMount = document.getElementById('home-collection-explorer');
    if (explorerMount) mountCollectionExplorer(explorerMount, { hideCategoryNav: false });

    /* Personalized & Recently Viewed */
    const recentItems = getRecentlyViewed();
    const recentSection = document.getElementById('home-recent-section');
    const recentGrid = document.getElementById('home-recent-grid');
    if (recentSection && recentGrid && recentItems.length > 0) {
      recentSection.style.display = 'block';
      renderProductGrid(recentGrid, recentItems);
    }

    const persGrid = document.getElementById('home-personalized-grid');
    if (persGrid) {
      const favGender = recentItems[0]?.gender || 'women';
      const recs = products.filter((p) => p.gender === favGender).slice(0, 4);
      renderProductGrid(persGrid, recs);
    }

    bindNewsletterForm();
    initScrollMorphShowcase();
  }

  function initCatalogPage() {
    const mount = document.getElementById('catalog-explorer-mount');
    if (!mount) return;

    const params = new URLSearchParams(window.location.search);
    const genderScope = document.body.dataset.gender || 'all';
    const fixedCollection = params.get('collection') || params.get('col') || document.body.dataset.collection || 'all';
    const fixedCat = document.body.dataset.fixedCat || '';

    const colTitle = document.getElementById('collection-page-title');
    const colSub = document.getElementById('collection-page-subtitle');
    if (colTitle && COLLECTION_INFO[fixedCollection]) {
      colTitle.textContent = COLLECTION_INFO[fixedCollection].title;
      if (colSub) colSub.textContent = COLLECTION_INFO[fixedCollection].subtitle;
    }

    mountCollectionExplorer(mount, {
      fixedGender: genderScope,
      fixedCollection,
      fixedCat,
      hideCategoryNav: genderScope !== 'all'
    });
  }

  function bindNewsletterForm() {
    const form = document.getElementById('newsletter-form');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('newsletter-email');
      const feedback = document.getElementById('newsletter-feedback');
      const email = (input?.value || '').trim().toLowerCase();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!valid) {
        if (feedback) {
          feedback.textContent = 'Please enter a valid email address.';
          feedback.className = 'form-feedback error';
        }
        return;
      }

      const list = readStorage(STORAGE_KEYS.NEWSLETTER, []);
      if (list.includes(email)) {
        if (feedback) {
          feedback.textContent = 'You are already part of the SS IMPERIO Inner Circle.';
          feedback.className = 'form-feedback success';
        }
      } else {
        list.push(email);
        writeStorage(STORAGE_KEYS.NEWSLETTER, list);
        if (feedback) {
          feedback.textContent = 'Welcome to SS IMPERIO. Use code ROYAL10 on your next bag.';
          feedback.className = 'form-feedback success';
        }
      }
      form.reset();
    });
  }

  function initProductDetailPage() {
    const mount = document.getElementById('pdp-mount');
    const relatedGrid = document.getElementById('pdp-related-grid');
    const recentGrid = document.getElementById('pdp-recent-grid');
    const recentSection = document.getElementById('pdp-recent-section');
    const ctlGrid = document.getElementById('pdp-complete-look-grid');
    const reviewsMount = document.getElementById('pdp-reviews-mount');
    if (!mount) return;

    const all = getProducts();
    if (!all.length) {
      renderErrorState(mount, 'Product data could not be loaded.');
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const product = getProductById(params.get('id')) || all[0];
    trackRecentlyViewed(product.id);

    const discount = getDiscountPercent(product);
    let selectedSize = (product.sizes || ['Standard'])[0];
    let selectedColor = (product.colors && product.colors[0] && product.colors[0].name) || 'Royal Black';
    let quantity = 1;
    let wished = isInWishlist(product.id);
    const ratingVal = Number(product.rating || 4.8);
    const gallery = Array.isArray(product.gallery) && product.gallery.length ? product.gallery : [product.image];

    document.title = `${product.name} | SS IMPERIO`;
    const crumb = document.getElementById('pdp-breadcrumb-name');
    if (crumb) crumb.textContent = product.name;

    mount.innerHTML = `
      <div class="pdp-grid">
        <div class="pdp-gallery">
          <div class="pdp-view-switcher" role="tablist" aria-label="Product View Mode">
            <button type="button" class="pdp-view-tab active" id="pdp-mode-photo" role="tab" aria-selected="true">Photo &amp; Zoom</button>
            <button type="button" class="pdp-view-tab" id="pdp-mode-360" role="tab" aria-selected="false">360&deg; Studio View (8 Angles)</button>
          </div>
          <div class="pdp-main-wrap" id="pdp-main-wrap">
            <span class="pdp-360-badge" id="pdp-360-badge">360&deg; VIEW &bull; FRONT (0&deg;)</span>
            <img src="${resolvePath(gallery[0])}" alt="${escapeHtml(product.name)}" class="pdp-main-img" id="pdp-main-img">
            <div class="pdp-360-floor-ring" aria-hidden="true"></div>
            <span class="pdp-zoom-hint" id="pdp-zoom-hint">Hover or Click to Zoom</span>
          </div>
          <div class="pdp-thumbs">
            ${gallery.map((imgPath, i) => `
              <button type="button" class="pdp-thumb-btn ${i === 0 ? 'active' : ''}" data-pdp-thumb="${resolvePath(imgPath)}" aria-label="View image ${i + 1}">
                <img src="${resolvePath(imgPath)}" alt="${escapeHtml(product.name)} view ${i + 1}">
              </button>
            `).join('')}
          </div>

          <div class="pdp-360-panel" id="pdp-360-panel">
            <div class="pdp-360-panel-top">
              <div class="pdp-360-dial-badge">
                <span class="pdp-360-ring-icon" id="pdp-360-ring-icon">&orarr;</span>
                <span>360&deg; Viewer &bull; 8 Angles</span>
              </div>
              <button type="button" class="btn btn-gold btn-sm" id="pdp-360-spin-btn">Auto-Spin 360&deg;</button>
            </div>

            <div class="pdp-360-orbit-wrap" id="pdp-360-angles-grid">
              ${[
                { deg: 0, label: 'Front', tilt: 0, sx: 1, useAlt: false },
                { deg: 45, label: 'Front Right', tilt: -18, sx: 0.96, useAlt: false },
                { deg: 90, label: 'Right Side', tilt: -34, sx: 0.84, useAlt: true },
                { deg: 135, label: 'Back Right', tilt: -20, sx: -0.94, useAlt: true },
                { deg: 180, label: 'Back', tilt: 0, sx: -1, useAlt: true },
                { deg: 225, label: 'Back Left', tilt: 20, sx: -0.94, useAlt: true },
                { deg: 270, label: 'Left Side', tilt: 34, sx: 0.84, useAlt: true },
                { deg: 315, label: 'Front Left', tilt: 18, sx: 0.96, useAlt: false }
              ].map((ang, idx) => {
                const thumbSrc = resolvePath(ang.useAlt && gallery[1] ? gallery[1] : gallery[0]);
                return `
                  <button type="button" class="pdp-angle-card ${idx === 0 ? 'active' : ''}" data-pdp-angle="${idx}" aria-label="${ang.label} ${ang.deg} degrees">
                    <span class="pdp-angle-thumb">
                      <img src="${thumbSrc}" alt="${escapeHtml(ang.label)}" style="transform: perspective(220px) rotateY(${ang.tilt}deg) scaleX(${ang.sx});">
                    </span>
                    <span class="pdp-angle-label">${ang.label}</span>
                    <span class="pdp-angle-deg">${ang.deg}&deg;</span>
                  </button>
                `;
              }).join('')}
            </div>

            <div class="pdp-360-controls-row">
              <label for="pdp-360-slider" class="sr-only">Rotate 360 degree angle</label>
              <input type="range" id="pdp-360-slider" class="pdp-360-slider" min="0" max="7" step="1" value="0">
              <span style="font-size:0.74rem; color:var(--text-muted);" id="pdp-360-status-txt">Angle: Front (0&deg;)</span>
            </div>
          </div>
        </div>

        <div class="pdp-info">
          <div class="pdp-meta-tags">
            <span class="badge-tag">${escapeHtml(formatSegmentLabel(product.gender, true) + ' Atelier')}</span>
            <span class="badge-tag">${escapeHtml(product.category)}</span>
            <span class="badge-tag">${escapeHtml(product.brand || 'SS Imperio Atelier')}</span>
          </div>
          <h1>${escapeHtml(product.name)}</h1>

          <div class="product-rating" style="margin-bottom: 0.9rem;">
            <span class="rating-stars">${renderStarString(ratingVal)}</span>
            <span class="rating-score">${ratingVal.toFixed(1)}</span>
            <span class="rating-reviews">(${product.reviews || 45} verified reviews)</span>
          </div>

          <div class="pdp-price-block">
            <span class="pdp-price">${formatINR(product.price)}</span>
            ${product.originalPrice ? `<span class="price-original" style="font-size:1.05rem;">${formatINR(product.originalPrice)}</span>` : ''}
            ${discount > 0 ? `<span class="badge-discount">${discount}% OFF</span>` : ''}
          </div>

          <p class="pdp-description">${escapeHtml(product.description)}</p>

          <div class="pdp-option-group">
            <span class="pdp-option-label">Colour: <strong id="pdp-color-name">${escapeHtml(selectedColor)}</strong></span>
            <div class="swatch-row">
              ${(product.colors || []).map((c, i) => `
                <button type="button" class="color-dot ${i === 0 ? 'selected' : ''}" style="background-color:${c.hex}; width:24px; height:24px;" data-pdp-color="${escapeHtml(c.name)}" aria-label="${escapeHtml(c.name)}"></button>
              `).join('')}
            </div>
          </div>

          <div class="pdp-option-group">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.6rem;">
              <span class="pdp-option-label" style="margin-bottom:0;">Select Size</span>
              <button type="button" id="open-size-guide-btn" style="font-size:0.75rem; color:var(--color-maroon); text-decoration:underline;">Size Guide</button>
            </div>
            <div class="size-pills" style="gap: 0.5rem;">
              ${(product.sizes || ['Standard']).map((s, i) => `
                <button type="button" class="pdp-size-btn ${i === 0 ? 'selected' : ''}" data-pdp-size="${escapeHtml(s)}">${escapeHtml(s)}</button>
              `).join('')}
            </div>
          </div>

          <div class="pdp-option-group">
            <span class="pdp-option-label">Quantity <small style="color:var(--text-muted); font-weight:400;">(${product.stock != null ? product.stock + ' in stock' : 'In Stock'})</small></span>
            <div class="qty-control">
              <button type="button" id="pdp-qty-dec" aria-label="Decrease quantity">&minus;</button>
              <span id="pdp-qty-val">1</span>
              <button type="button" id="pdp-qty-inc" aria-label="Increase quantity">+</button>
            </div>
          </div>

          <div class="pdp-actions">
            <button type="button" class="btn btn-primary" id="pdp-add-cart">Add to Cart</button>
            <button type="button" class="btn btn-gold" id="pdp-buy-now">Buy Now</button>
            <button type="button" class="btn btn-outline" id="pdp-toggle-wish">${wished ? 'Saved in Wishlist' : 'Add to Wishlist'}</button>
            <button type="button" class="btn btn-outline" id="pdp-compare-btn">Compare</button>
          </div>

          <div class="pdp-specs">
            <div><strong>Fabric &amp; Material:</strong> ${escapeHtml(product.fabric || 'Signature Royal Blend')}</div>
            <div><strong>Brand Line:</strong> ${escapeHtml(product.brand || 'SS Imperio Atelier')}</div>
            <div><strong>Shipping &amp; Returns:</strong> Free delivery on orders ₹999+ &bull; 14-day easy returns</div>
          </div>
        </div>
      </div>

      <!-- Size Guide Modal -->
      <div class="modal-backdrop" id="size-guide-modal" role="dialog" aria-modal="true" aria-label="Size Guide">
        <div class="modal-dialog" style="max-width:640px; padding:2rem;">
          <button type="button" class="modal-close" id="close-size-guide-btn" aria-label="Close size guide">&times;</button>
          <span class="section-eyebrow">SS IMPERIO Atelier Fit</span>
          <h2 class="font-heading" style="font-size:1.4rem; margin-bottom:1rem;">International Size Guide</h2>
          <table class="size-guide-table">
            <thead><tr><th>Size</th><th>Chest (in)</th><th>Waist (in)</th><th>UK Footwear</th></tr></thead>
            <tbody>
              <tr><td>S</td><td>36 – 38</td><td>28 – 30</td><td>UK 6</td></tr>
              <tr><td>M</td><td>38 – 40</td><td>31 – 32</td><td>UK 7</td></tr>
              <tr><td>L</td><td>40 – 42</td><td>33 – 34</td><td>UK 8</td></tr>
              <tr><td>XL</td><td>42 – 44</td><td>35 – 36</td><td>UK 9</td></tr>
              <tr><td>XXL</td><td>44 – 46</td><td>37 – 38</td><td>UK 10</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `;

    const mainWrap = document.getElementById('pdp-main-wrap');
    const mainZoomImg = document.getElementById('pdp-main-img');
    const zoomHint = document.getElementById('pdp-zoom-hint');
    const modePhotoBtn = document.getElementById('pdp-mode-photo');
    const mode360Btn = document.getElementById('pdp-mode-360');
    const badge360 = document.getElementById('pdp-360-badge');
    const slider360 = document.getElementById('pdp-360-slider');
    const spinBtn360 = document.getElementById('pdp-360-spin-btn');
    const statusTxt360 = document.getElementById('pdp-360-status-txt');
    const ringIcon360 = document.getElementById('pdp-360-ring-icon');

    const ANGLES_360 = [
      { deg: 0, label: 'Front', tilt: 0, sx: 1, bright: 1, useAlt: false },
      { deg: 45, label: 'Front Right', tilt: -18, sx: 0.96, bright: 0.98, useAlt: false },
      { deg: 90, label: 'Right Side', tilt: -34, sx: 0.84, bright: 0.94, useAlt: true },
      { deg: 135, label: 'Back Right', tilt: -20, sx: -0.94, bright: 0.92, useAlt: true },
      { deg: 180, label: 'Back', tilt: 0, sx: -1, bright: 0.91, useAlt: true },
      { deg: 225, label: 'Back Left', tilt: 20, sx: -0.94, bright: 0.92, useAlt: true },
      { deg: 270, label: 'Left Side', tilt: 34, sx: 0.84, bright: 0.94, useAlt: true },
      { deg: 315, label: 'Front Left', tilt: 18, sx: 0.96, bright: 0.98, useAlt: false }
    ];

    let is360Mode = false;
    let currentAngleIdx = 0;
    let spinTimer = null;
    let lockedZoom = false;

    function stopSpin360() {
      if (spinTimer) {
        clearInterval(spinTimer);
        spinTimer = null;
      }
      if (spinBtn360) spinBtn360.textContent = 'Auto-Spin 360°';
    }

    function applyAngle360(idx) {
      currentAngleIdx = ((idx % 8) + 8) % 8;
      const a = ANGLES_360[currentAngleIdx];
      if (mainZoomImg && is360Mode) {
        const targetSrc = resolvePath(a.useAlt && gallery[1] ? gallery[1] : gallery[0]);
        if (!mainZoomImg.src.endsWith(targetSrc.replace(/^\.\.\//, ''))) {
          mainZoomImg.src = targetSrc;
        }
        mainZoomImg.style.transformOrigin = 'center center';
        mainZoomImg.style.transform = `perspective(960px) rotateY(${a.tilt}deg) scaleX(${a.sx})`;
        mainZoomImg.style.filter = `brightness(${a.bright})`;
      }
      if (badge360) badge360.textContent = `360° VIEW • ${a.label.toUpperCase()} (${a.deg}°)`;
      if (statusTxt360) statusTxt360.textContent = `Angle: ${a.label} (${a.deg}°)`;
      if (slider360) slider360.value = String(currentAngleIdx);
      if (ringIcon360) ringIcon360.style.transform = `rotate(${a.deg}deg)`;
      mount.querySelectorAll('[data-pdp-angle]').forEach((b) => {
        b.classList.toggle('active', Number(b.dataset.pdpAngle) === currentAngleIdx);
      });
    }

    function setViewMode(enable360) {
      is360Mode = enable360;
      lockedZoom = false;
      mainWrap?.classList.remove('is-zoomed');
      mainWrap?.classList.toggle('is-360-mode', enable360);
      modePhotoBtn?.classList.toggle('active', !enable360);
      mode360Btn?.classList.toggle('active', enable360);
      modePhotoBtn?.setAttribute('aria-selected', String(!enable360));
      mode360Btn?.setAttribute('aria-selected', String(enable360));
      if (enable360) {
        if (zoomHint) zoomHint.textContent = 'Drag Left / Right to Spin 360°';
        applyAngle360(currentAngleIdx);
      } else {
        stopSpin360();
        if (mainZoomImg) {
          mainZoomImg.src = resolvePath(gallery[0]);
          mainZoomImg.style.transformOrigin = 'center center';
          mainZoomImg.style.transform = 'scale(1)';
          mainZoomImg.style.filter = '';
        }
        if (zoomHint) zoomHint.textContent = 'Hover or Click to Zoom';
      }
    }

    modePhotoBtn?.addEventListener('click', () => setViewMode(false));
    mode360Btn?.addEventListener('click', () => setViewMode(true));

    mount.querySelectorAll('[data-pdp-angle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopSpin360();
        if (!is360Mode) setViewMode(true);
        applyAngle360(Number(btn.dataset.pdpAngle));
      });
    });

    slider360?.addEventListener('input', () => {
      stopSpin360();
      if (!is360Mode) setViewMode(true);
      applyAngle360(Number(slider360.value));
    });

    spinBtn360?.addEventListener('click', () => {
      if (!is360Mode) setViewMode(true);
      if (spinTimer) {
        stopSpin360();
        return;
      }
      spinBtn360.textContent = 'Pause Spin';
      spinTimer = setInterval(() => {
        applyAngle360(currentAngleIdx + 1);
      }, 650);
    });

    mount.querySelectorAll('[data-pdp-thumb]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (is360Mode) setViewMode(false);
        mount.querySelectorAll('[data-pdp-thumb]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        if (mainZoomImg) {
          mainZoomImg.style.opacity = '0.35';
          mainZoomImg.src = btn.dataset.pdpThumb;
          setTimeout(() => { mainZoomImg.style.opacity = '1'; }, 90);
        }
      });
    });

    /* Interactive Hover / Click Zoom (Photo Mode) + Drag-to-Spin (360° Mode) */
    if (mainWrap && mainZoomImg) {
      let dragging360 = false;
      let dragStartX = 0;
      let dragStartAngle = 0;

      const updateOrigin = (e) => {
        const rect = mainWrap.getBoundingClientRect();
        const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
        const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
        mainZoomImg.style.transformOrigin = `${x.toFixed(1)}% ${y.toFixed(1)}%`;
      };

      mainWrap.addEventListener('pointerdown', (e) => {
        if (!is360Mode) return;
        stopSpin360();
        dragging360 = true;
        dragStartX = e.clientX;
        dragStartAngle = currentAngleIdx;
        mainWrap.classList.add('is-dragging');
      });

      window.addEventListener('pointermove', (e) => {
        if (!dragging360 || !is360Mode) return;
        const deltaSteps = Math.round((e.clientX - dragStartX) / 42);
        if (deltaSteps !== 0 || currentAngleIdx !== dragStartAngle) {
          applyAngle360(dragStartAngle + deltaSteps);
        }
      });

      window.addEventListener('pointerup', () => {
        if (dragging360) {
          dragging360 = false;
          mainWrap.classList.remove('is-dragging');
        }
      });

      mainWrap.addEventListener('mousemove', (e) => {
        if (is360Mode) return;
        updateOrigin(e);
        mainZoomImg.style.transform = lockedZoom ? 'scale(2.05)' : 'scale(1.65)';
      });
      mainWrap.addEventListener('mouseleave', () => {
        if (is360Mode) return;
        if (!lockedZoom) {
          mainZoomImg.style.transformOrigin = 'center center';
          mainZoomImg.style.transform = 'scale(1)';
        }
      });
      mainWrap.addEventListener('click', (e) => {
        if (is360Mode) return;
        lockedZoom = !lockedZoom;
        mainWrap.classList.toggle('is-zoomed', lockedZoom);
        if (lockedZoom) {
          updateOrigin(e);
          mainZoomImg.style.transform = 'scale(2.05)';
          if (zoomHint) zoomHint.textContent = 'Click to Reset Zoom';
        } else {
          mainZoomImg.style.transformOrigin = 'center center';
          mainZoomImg.style.transform = 'scale(1)';
          if (zoomHint) zoomHint.textContent = 'Hover or Click to Zoom';
        }
      });
    }

    if (params.get('view') === '360') {
      setViewMode(true);
    }

    mount.querySelectorAll('[data-pdp-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mount.querySelectorAll('[data-pdp-color]').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedColor = btn.dataset.pdpColor;
        const lbl = document.getElementById('pdp-color-name');
        if (lbl) lbl.textContent = selectedColor;
      });
    });

    mount.querySelectorAll('[data-pdp-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mount.querySelectorAll('[data-pdp-size]').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedSize = btn.dataset.pdpSize;
      });
    });

    const qtyVal = document.getElementById('pdp-qty-val');
    document.getElementById('pdp-qty-dec')?.addEventListener('click', () => { if (quantity > 1) { quantity--; qtyVal.textContent = String(quantity); } });
    document.getElementById('pdp-qty-inc')?.addEventListener('click', () => { if (quantity < 10) { quantity++; qtyVal.textContent = String(quantity); } });

    document.getElementById('pdp-add-cart')?.addEventListener('click', () => addToCart(product.id, selectedSize, selectedColor, quantity));
    document.getElementById('pdp-buy-now')?.addEventListener('click', () => buyNow(product.id, selectedSize, selectedColor, quantity));
    document.getElementById('pdp-compare-btn')?.addEventListener('click', () => toggleCompare(product.id));

    const wishBtn = document.getElementById('pdp-toggle-wish');
    wishBtn?.addEventListener('click', () => {
      const active = toggleWishlist(product.id);
      wishBtn.textContent = active ? 'Saved in Wishlist' : 'Add to Wishlist';
    });

    const sgModal = document.getElementById('size-guide-modal');
    document.getElementById('open-size-guide-btn')?.addEventListener('click', () => sgModal?.classList.add('open'));
    document.getElementById('close-size-guide-btn')?.addEventListener('click', () => sgModal?.classList.remove('open'));
    sgModal?.addEventListener('click', (e) => { if (e.target === sgModal) sgModal.classList.remove('open'); });

    /* Customer Reviews & Write Review */
    if (reviewsMount) {
      function renderReviews() {
        const allRevs = getReviews().filter((r) => r.productId === product.id);
        reviewsMount.innerHTML = `
          <div class="editorial-two-col" style="align-items:start;">
            <div class="panel-card">
              <h3 class="font-heading" style="font-size:1.2rem; margin-bottom:1rem;">Patron Reviews (${allRevs.length})</h3>
              ${allRevs.length ? allRevs.map((r) => `
                <div style="padding:1rem 0; border-bottom:1px solid var(--border-subtle);">
                  <div style="display:flex; justify-content:space-between; font-size:0.84rem;">
                    <strong>${escapeHtml(r.author)}</strong>
                    <span style="color:var(--text-muted);">${escapeHtml(r.date)}</span>
                  </div>
                  <div class="rating-stars" style="margin:0.25rem 0;">${renderStarString(r.rating)}</div>
                  <p style="font-size:0.9rem; color:var(--text-secondary);">${escapeHtml(r.text)}</p>
                </div>
              `).join('') : `<p style="color:var(--text-muted);">Be the first patron to review ${escapeHtml(product.name)}.</p>`}
            </div>

            <form id="pdp-review-form" class="panel-card form-grid" novalidate>
              <h3 class="font-heading" style="font-size:1.2rem;">Write a Review</h3>
              <div class="form-field">
                <label for="rev-author">Your Name</label>
                <input type="text" id="rev-author" required placeholder="Ananya Verma">
              </div>
              <div class="form-field">
                <label for="rev-rating">Star Rating</label>
                <select id="rev-rating">
                  <option value="5">★★★★★ (5 Stars)</option>
                  <option value="4">★★★★☆ (4 Stars)</option>
                  <option value="3">★★★☆☆ (3 Stars)</option>
                </select>
              </div>
              <div class="form-field">
                <label for="rev-text">Review</label>
                <textarea id="rev-text" rows="3" required placeholder="Share your experience with fabric, fit, and finish..."></textarea>
              </div>
              <p class="form-feedback dark-error" id="rev-fb"></p>
              <button type="submit" class="btn btn-primary btn-sm">Submit Review</button>
            </form>
          </div>
        `;
        document.getElementById('pdp-review-form')?.addEventListener('submit', (e) => {
          e.preventDefault();
          const author = document.getElementById('rev-author').value.trim();
          const rating = Number(document.getElementById('rev-rating').value);
          const text = document.getElementById('rev-text').value.trim();
          const fb = document.getElementById('rev-fb');
          if (!author || text.length < 6) {
            if (fb) fb.textContent = 'Please enter your name and a short review.';
            return;
          }
          const list = getReviews();
          list.unshift({
            id: 'rev-' + Date.now(),
            productId: product.id,
            author,
            rating,
            text,
            date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
          });
          saveReviews(list);
          showToast('Thank you! Your review has been published.');
          renderReviews();
        });
      }
      renderReviews();
    }

    if (ctlGrid) {
      const paired = all.filter((p) => p.id !== product.id && p.gender === 'accessories').slice(0, 4);
      renderProductGrid(ctlGrid, paired);
    }

    if (relatedGrid) {
      const related = all.filter((p) => p.id !== product.id && p.gender === product.gender).slice(0, 4);
      renderProductGrid(relatedGrid, related);
    }

    const recent = getRecentlyViewed(product.id);
    if (recentSection && recentGrid && recent.length > 0) {
      recentSection.style.display = 'block';
      renderProductGrid(recentGrid, recent);
    }
  }

  function initWishlistPage() {
    const grid = document.getElementById('wishlist-grid');
    const clearBtn = document.getElementById('clear-wishlist-btn');
    if (!grid) return;

    const ids = getWishlist();
    const items = ids.map(getProductById).filter(Boolean);

    if (clearBtn) {
      clearBtn.style.display = items.length ? 'inline-flex' : 'none';
      clearBtn.onclick = () => {
        saveWishlist([]);
        showToast('Wishlist cleared.');
        initWishlistPage();
      };
    }

    if (!items.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h2>Your Royal Wishlist Is Empty</h2>
          <p>Tap the heart icon on any silhouette to curate your personal SS IMPERIO wardrobe.</p>
          <a href="${resolvePath('pages/shop.html')}" class="btn btn-primary">Explore Shop All</a>
        </div>
      `;
      return;
    }

    renderProductGrid(grid, items);
  }

  function initCartPage() {
    const mount = document.getElementById('cart-mount');
    if (!mount) return;

    const cart = getCart();
    if (!cart.length) {
      mount.innerHTML = `
        <div class="empty-state">
          <div style="font-size: 2.5rem; color: var(--color-gold); margin-bottom: 0.75rem;" aria-hidden="true">&#9813;</div>
          <h2>Your Shopping Bag Is Empty</h2>
          <p>Discover royal sarees, sherwanis, modern tailoring, watches, and handbags crafted by SS IMPERIO.</p>
          <div style="display:flex; flex-wrap:wrap; gap:0.85rem; justify-content:center;">
            <a href="${resolvePath('pages/men.html')}" class="btn btn-primary">Shop Men</a>
            <a href="${resolvePath('pages/women.html')}" class="btn btn-outline">Shop Women</a>
            <a href="${resolvePath('pages/accessories.html')}" class="btn btn-outline">Accessories</a>
          </div>
        </div>
      `;
      return;
    }

    const totals = calculateTotals();

    const itemsHTML = cart.map((entry, idx) => {
      if (entry.isGiftCard) {
        return `
          <article class="cart-item">
            <img src="${resolvePath(entry.image)}" alt="${escapeHtml(entry.name)}" class="cart-item-img">
            <div class="cart-item-details">
              <h3>${escapeHtml(entry.name)}</h3>
              <div class="cart-item-meta">Recipient: <strong>${escapeHtml(entry.size)}</strong> &bull; Note: ${escapeHtml(entry.color)}</div>
              <div class="qty-control">
                <button type="button" data-cart-dec="${idx}" aria-label="Decrease quantity">&minus;</button>
                <span>${entry.qty}</span>
                <button type="button" data-cart-inc="${idx}" aria-label="Increase quantity">+</button>
              </div>
            </div>
            <div class="cart-item-actions">
              <strong style="font-size:1.05rem;">${formatINR(entry.price * entry.qty)}</strong>
              <button type="button" class="remove-link" data-cart-remove="${idx}">Remove</button>
            </div>
          </article>
        `;
      }
      const p = getProductById(entry.id);
      if (!p) return '';
      return `
        <article class="cart-item">
          <a href="${resolvePath('pages/product.html?id=' + encodeURIComponent(p.id))}">
            <img src="${resolvePath(p.image)}" alt="${escapeHtml(p.name)}" class="cart-item-img">
          </a>
          <div class="cart-item-details">
            <h3><a href="${resolvePath('pages/product.html?id=' + encodeURIComponent(p.id))}">${escapeHtml(p.name)}</a></h3>
            <div class="cart-item-meta">
              Size: <strong>${escapeHtml(entry.size)}</strong> &bull; Colour: <strong>${escapeHtml(entry.color)}</strong><br>
              Unit Price: ${formatINR(p.price)}
            </div>
            <div class="qty-control">
              <button type="button" data-cart-dec="${idx}" aria-label="Decrease quantity">&minus;</button>
              <span>${entry.qty}</span>
              <button type="button" data-cart-inc="${idx}" aria-label="Increase quantity">+</button>
            </div>
          </div>
          <div class="cart-item-actions">
            <strong style="font-size:1.05rem;">${formatINR(p.price * entry.qty)}</strong>
            <button type="button" class="remove-link" data-cart-remove="${idx}">Remove</button>
          </div>
        </article>
      `;
    }).join('');

    mount.innerHTML = `
      <div class="cart-layout">
        <div class="cart-list">${itemsHTML}</div>

        <aside class="summary-card">
          <h2>Order Summary</h2>
          <form class="coupon-row" id="cart-coupon-form">
            <input type="text" id="cart-coupon-input" placeholder="Promo code (ROYAL10)" value="${escapeHtml(totals.code)}">
            <button type="submit" class="btn btn-outline btn-sm">Apply</button>
          </form>
          <p style="font-size:0.75rem; color:var(--text-muted); margin-bottom:1rem;">
            Available codes: <strong>ROYAL10</strong> (10% off) &bull; <strong>IMPERIO15</strong> (15% off ₹1,500+)
          </p>

          <div class="summary-lines">
            <div class="summary-line"><span>Subtotal</span><span>${formatINR(totals.subtotal)}</span></div>
            <div class="summary-line"><span>Discount ${totals.couponNote ? '(' + escapeHtml(totals.couponNote) + ')' : ''}</span><span style="color:var(--color-maroon);">&minus;${formatINR(totals.discount)}</span></div>
            <div class="summary-line"><span>Delivery Charge</span><span>${totals.delivery === 0 ? 'FREE' : formatINR(totals.delivery)}</span></div>
          </div>

          <div class="summary-total">
            <span>Final Total</span>
            <span>${formatINR(totals.total)}</span>
          </div>

          <div style="display:flex; flex-direction:column; gap:0.75rem;">
            <a href="${resolvePath('pages/checkout.html')}" class="btn btn-gold btn-block">Proceed to Checkout</a>
            <a href="${resolvePath('pages/shop.html')}" class="btn btn-outline btn-block">Continue Shopping</a>
          </div>
        </aside>
      </div>
    `;

    mount.querySelectorAll('[data-cart-dec]').forEach((btn) => {
      btn.addEventListener('click', () => { updateCartQty(Number(btn.dataset.cartDec), -1); initCartPage(); });
    });
    mount.querySelectorAll('[data-cart-inc]').forEach((btn) => {
      btn.addEventListener('click', () => { updateCartQty(Number(btn.dataset.cartInc), 1); initCartPage(); });
    });
    mount.querySelectorAll('[data-cart-remove]').forEach((btn) => {
      btn.addEventListener('click', () => { removeFromCart(Number(btn.dataset.cartRemove)); showToast('Item removed.'); initCartPage(); });
    });

    document.getElementById('cart-coupon-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = (document.getElementById('cart-coupon-input')?.value || '').trim().toUpperCase();
      if (!raw) { setActiveCoupon(''); showToast('Promo code cleared.'); initCartPage(); return; }
      const couponsMap = getCoupons();
      if (!couponsMap[raw] || couponsMap[raw].active === false) {
        showToast('Invalid or inactive promo code. Try ROYAL10 or IMPERIO15.');
        return;
      }
      setActiveCoupon(raw);
      showToast(`Promo code ${raw} applied.`);
      initCartPage();
    });
  }

  /* ---------- Checkout (UPI, Cards, Net Banking & COD Placeholders) ---------- */
  function initCheckoutPage() {
    const mount = document.getElementById('checkout-mount');
    if (!mount) return;

    const cart = getCart();
    if (!cart.length) {
      mount.innerHTML = `
        <div class="empty-state">
          <h2>Your Bag Is Empty</h2>
          <p>Add items to your Shopping Bag before proceeding to checkout.</p>
          <a href="${resolvePath('pages/shop.html')}" class="btn btn-primary">Browse Collection</a>
        </div>
      `;
      return;
    }

    const session = readStorage(STORAGE_KEYS.SESSION, null);
    const addresses = getAddresses();
    const defaultAddr = addresses.find((a) => a.isDefault) || addresses[0] || {};
    const totals = calculateTotals();

    const summaryItems = cart.map((entry) => {
      if (entry.isGiftCard) {
        return `
          <div class="summary-line" style="border-bottom: 1px solid var(--border-subtle); padding-bottom: 0.6rem;">
            <span>${escapeHtml(entry.name)} &times; ${entry.qty}</span>
            <strong>${formatINR(entry.price * entry.qty)}</strong>
          </div>
        `;
      }
      const p = getProductById(entry.id);
      if (!p) return '';
      return `
        <div class="summary-line" style="border-bottom: 1px solid var(--border-subtle); padding-bottom: 0.6rem;">
          <span>${escapeHtml(p.name)} &times; ${entry.qty} <br><small style="color:var(--text-muted);">${escapeHtml(entry.size)} / ${escapeHtml(entry.color)}</small></span>
          <strong>${formatINR(p.price * entry.qty)}</strong>
        </div>
      `;
    }).join('');

    mount.innerHTML = `
      <div class="demo-notice">
        <strong>Payment Gateway Placeholder (Frontend Demo):</strong> UPI, Card, Net Banking, and Cash on Delivery options below are frontend integration placeholders. Submitting records a local demo order in <code>localStorage</code> and <strong>does not process a real payment</strong>.
      </div>

      ${addresses.length ? `
        <div class="panel-card" style="margin-bottom: 1.5rem; padding: 1.25rem;">
          <strong style="font-family:var(--font-heading); font-size:0.9rem; letter-spacing:0.1em;">Saved Addresses Quick-Fill:</strong>
          <div style="display:flex; flex-wrap:wrap; gap:0.65rem; margin-top:0.75rem;">
            ${addresses.map((a, idx) => `
              <button type="button" class="btn btn-outline btn-sm" data-pick-addr="${idx}">
                ${escapeHtml(a.label || 'Address')} — ${escapeHtml(a.city)} (${escapeHtml(a.pin)})
              </button>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <div class="cart-layout">
        <form class="panel-card" id="checkout-form" novalidate>
          <h2 class="font-heading" style="font-size:1.25rem; margin-bottom:1.25rem;">1. Customer &amp; Contact Information</h2>
          <div class="form-grid form-grid-2" style="margin-bottom: 1.5rem;">
            <div class="form-field">
              <label for="chk-name">Full Name</label>
              <input type="text" id="chk-name" required value="${escapeHtml(defaultAddr.name || (session ? session.name : ''))}" placeholder="Aarav Singhania">
            </div>
            <div class="form-field">
              <label for="chk-email">Email Address</label>
              <input type="email" id="chk-email" required value="${session ? escapeHtml(session.email) : ''}" placeholder="name@example.com">
            </div>
            <div class="form-field">
              <label for="chk-phone">Mobile Number (10 digits)</label>
              <input type="tel" id="chk-phone" required value="${escapeHtml(defaultAddr.phone || (session ? (session.phone || '') : ''))}" placeholder="9876543210" maxlength="10">
            </div>
            <div class="form-field">
              <label for="chk-pin">PIN Code (6 digits)</label>
              <input type="text" id="chk-pin" required value="${escapeHtml(defaultAddr.pin || '')}" placeholder="110001" maxlength="6">
            </div>
          </div>

          <h2 class="font-heading" style="font-size:1.25rem; margin-bottom:1.25rem;">2. Delivery Address</h2>
          <div class="form-grid" style="margin-bottom: 1.5rem;">
            <div class="form-field">
              <label for="chk-address">Street Address / Apartment</label>
              <input type="text" id="chk-address" required value="${escapeHtml(defaultAddr.street || '')}" placeholder="42 Heritage Enclave, MG Road">
            </div>
            <div class="form-grid form-grid-2">
              <div class="form-field">
                <label for="chk-city">City</label>
                <input type="text" id="chk-city" required value="${escapeHtml(defaultAddr.city || (session ? (session.city || '') : ''))}" placeholder="New Delhi">
              </div>
              <div class="form-field">
                <label for="chk-state">State</label>
                <input type="text" id="chk-state" required value="${escapeHtml(defaultAddr.state || '')}" placeholder="Delhi">
              </div>
            </div>
          </div>

          <h2 class="font-heading" style="font-size:1.25rem; margin-bottom:0.5rem;">3. Payment Integration Placeholders</h2>
          <div class="payment-methods">
            <label class="payment-option">
              <input type="radio" name="payment-method" value="UPI Integration Placeholder (Demo)" checked>
              <span><strong>UPI</strong> — GPay / PhonePe / Paytm (Gateway integration placeholder)</span>
            </label>
            <label class="payment-option">
              <input type="radio" name="payment-method" value="Card Integration Placeholder (Demo)">
              <span><strong>Credit / Debit Cards</strong> — Visa / Mastercard / RuPay (Gateway integration placeholder)</span>
            </label>
            <label class="payment-option">
              <input type="radio" name="payment-method" value="Net Banking Placeholder (Demo)">
              <span><strong>Net Banking</strong> — Major Indian Banks (Gateway integration placeholder)</span>
            </label>
            <label class="payment-option">
              <input type="radio" name="payment-method" value="Cash on Delivery (Demo)">
              <span><strong>Cash on Delivery</strong> — Pay upon doorstep delivery (Demo confirmation)</span>
            </label>
          </div>

          <p class="form-feedback dark-error" id="checkout-error" style="margin-top:1rem;"></p>
          <button type="submit" class="btn btn-gold btn-block" style="margin-top: 1rem;">Record Demo Order (${formatINR(totals.total)})</button>
        </form>

        <aside class="summary-card">
          <h2>Order Summary</h2>
          <div class="summary-lines" style="margin-bottom: 1rem;">${summaryItems}</div>
          <div class="summary-lines">
            <div class="summary-line"><span>Subtotal</span><span>${formatINR(totals.subtotal)}</span></div>
            <div class="summary-line"><span>Discount</span><span style="color:var(--color-maroon);">&minus;${formatINR(totals.discount)}</span></div>
            <div class="summary-line"><span>Delivery</span><span>${totals.delivery === 0 ? 'FREE' : formatINR(totals.delivery)}</span></div>
          </div>
          <div class="summary-total">
            <span>Order Total</span>
            <span>${formatINR(totals.total)}</span>
          </div>
          <p style="font-size:0.78rem; color:var(--text-muted);">
            Earn <strong>+${Math.round(totals.total / 10)} IMPERIO Rewards points</strong> upon order recording.
          </p>
        </aside>
      </div>
    `;

    mount.querySelectorAll('[data-pick-addr]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const a = addresses[Number(btn.dataset.pickAddr)];
        if (!a) return;
        document.getElementById('chk-name').value = a.name || '';
        document.getElementById('chk-phone').value = a.phone || '';
        document.getElementById('chk-pin').value = a.pin || '';
        document.getElementById('chk-address').value = a.street || '';
        document.getElementById('chk-city').value = a.city || '';
        document.getElementById('chk-state').value = a.state || '';
        showToast(`Loaded "${a.label || 'Saved'}" address.`);
      });
    });

    document.getElementById('checkout-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('chk-name').value.trim();
      const email = document.getElementById('chk-email').value.trim();
      const phone = document.getElementById('chk-phone').value.trim();
      const pin = document.getElementById('chk-pin').value.trim();
      const address = document.getElementById('chk-address').value.trim();
      const city = document.getElementById('chk-city').value.trim();
      const state = document.getElementById('chk-state').value.trim();
      const method = document.querySelector('input[name="payment-method"]:checked')?.value || 'Demo';
      const errEl = document.getElementById('checkout-error');

      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^\d{10}$/.test(phone) || !/^\d{6}$/.test(pin) || !address || !city || !state) {
        if (errEl) errEl.textContent = 'Please complete all fields with a valid email, 10-digit mobile number, and 6-digit PIN code.';
        return;
      }

      const catalog = getProducts();
      cart.forEach((entry) => {
        if (entry.isGiftCard) return;
        const prod = catalog.find((p) => p.id === entry.id);
        if (prod && typeof prod.stock === 'number') {
          prod.stock = Math.max(0, prod.stock - entry.qty);
        }
      });
      saveProducts(catalog);

      const demoRef = 'SSI-DEMO-' + Math.floor(100000 + Math.random() * 900000);
      const orderRecord = {
        ref: demoRef,
        date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
        customer: name,
        email,
        city,
        method,
        total: totals.total,
        itemCount: cart.reduce((s, i) => s + i.qty, 0),
        status: 'Confirmed'
      };
      const orders = getOrders();
      orders.unshift(orderRecord);
      saveOrders(orders);
      if (window.SS_FIREBASE_BRIDGE) await window.SS_FIREBASE_BRIDGE.syncOrder(orderRecord);
      saveCart([]);
      setActiveCoupon('');

      mount.innerHTML = `
        <div class="panel-card" style="max-width:680px; margin:0 auto; text-align:center; border-color:var(--color-gold);">
          <span class="section-eyebrow">Frontend Demo Order Recorded</span>
          <h2 class="font-heading" style="font-size:1.85rem; margin-bottom:0.75rem;">Order Reference: ${demoRef}</h2>
          <p style="color:var(--text-secondary); margin-bottom:1.25rem;">
            Thank you, <strong>${escapeHtml(name)}</strong>. Your simulated order has been saved locally.
          </p>
          <div class="demo-notice" style="text-align:left;">
            <strong>Payment Integration Notice:</strong> Selected option was <em>${escapeHtml(method)}</em>. No real payment transaction was executed; connect Razorpay / Stripe / Firebase Cloud Functions to process live payments.
          </div>
          <p style="font-size:0.9rem; color:var(--text-secondary); margin-bottom:1.5rem;">
            Address Preview: ${escapeHtml(address)}, ${escapeHtml(city)}, ${escapeHtml(state)} &ndash; ${escapeHtml(pin)} &bull; Total: <strong>${formatINR(totals.total)}</strong>
          </p>
          <div style="display:flex; flex-wrap:wrap; gap:0.75rem; justify-content:center;">
            <a href="${resolvePath('pages/tracking.html?ref=' + encodeURIComponent(demoRef))}" class="btn btn-gold">Track Demo Order</a>
            <a href="${resolvePath('pages/orders.html')}" class="btn btn-outline">Order History</a>
            <a href="${resolvePath('index.html')}" class="btn btn-primary">Return Home</a>
          </div>
        </div>
      `;
    });
  }

  /* ---------- Login, Registration & Password Reset ---------- */
  function initAuthPage(initialMode = 'login') {
    const mount = document.getElementById('auth-mount');
    if (!mount) return;

    const session = readStorage(STORAGE_KEYS.SESSION, null);
    const alreadyBanner = session ? `
      <div class="demo-notice" style="margin-bottom: 1.25rem; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.75rem;">
        <span>Signed in as <strong>${escapeHtml(session.name)}</strong> (${escapeHtml(session.email)})</span>
        <span style="display:flex; gap:0.5rem;">
          <a href="${resolvePath('pages/profile.html')}" class="btn btn-outline btn-sm">My Profile</a>
          <a href="${resolvePath('index.html')}" class="btn btn-gold btn-sm">Home</a>
        </span>
      </div>
    ` : '';

    const isReg = initialMode === 'register';

    mount.innerHTML = `
      <div class="auth-wrapper">
        ${alreadyBanner}

        <div class="auth-tabs">
          <a href="${resolvePath('pages/login.html')}" class="auth-tab ${!isReg ? 'active' : ''}" style="text-align:center;">Sign In</a>
          <a href="${resolvePath('pages/register.html')}" class="auth-tab ${isReg ? 'active' : ''}" style="text-align:center;">Register</a>
        </div>

        ${!isReg ? `
          <div class="panel-card" id="login-panel">
            <form id="login-form" class="form-grid" novalidate>
              <div class="form-field">
                <label for="login-email">Email Address</label>
                <input type="email" id="login-email" required placeholder="you@example.com">
              </div>
              <div class="form-field">
                <label for="login-password">Password</label>
                <input type="password" id="login-password" required placeholder="Minimum 6 characters">
              </div>
              <div style="text-align:right;">
                <button type="button" id="toggle-reset-pw" style="font-size:0.78rem; color:var(--color-maroon); text-decoration:underline;">Forgot / Reset Password?</button>
              </div>
              <p class="form-feedback dark-error" id="login-feedback"></p>
              <button type="submit" class="btn btn-primary btn-block">Sign In</button>
            </form>

            <form id="reset-pw-form" class="form-grid" style="display:none; margin-top:1.25rem; padding-top:1.25rem; border-top:1px solid var(--border-subtle);" novalidate>
              <h3 class="font-heading" style="font-size:1rem;">Reset Password (Demo)</h3>
              <div class="form-field">
                <label for="reset-email">Account Email</label>
                <input type="email" id="reset-email" required placeholder="you@example.com">
              </div>
              <div class="form-field">
                <label for="reset-new-pw">New Password</label>
                <input type="password" id="reset-new-pw" required placeholder="Minimum 6 characters">
              </div>
              <p class="form-feedback" id="reset-pw-fb"></p>
              <button type="submit" class="btn btn-outline btn-sm">Update Password</button>
            </form>

            <div style="margin-top: 1.25rem; padding-top: 1.25rem; border-top: 1px solid var(--border-subtle); text-align:center;">
              <button type="button" class="btn btn-gold btn-block" id="guest-demo-login">Continue as Royal Guest (Demo)</button>
            </div>
          </div>
        ` : `
          <div class="panel-card" id="register-panel">
            <form id="register-form" class="form-grid" novalidate>
              <div class="form-field">
                <label for="reg-name">Full Name</label>
                <input type="text" id="reg-name" required placeholder="Ananya Verma">
              </div>
              <div class="form-field">
                <label for="reg-email">Email Address</label>
                <input type="email" id="reg-email" required placeholder="ananya@example.com">
              </div>
              <div class="form-field">
                <label for="reg-password">Password</label>
                <input type="password" id="reg-password" required placeholder="Minimum 6 characters">
              </div>
              <div class="form-field">
                <label for="reg-confirm">Confirm Password</label>
                <input type="password" id="reg-confirm" required placeholder="Re-enter password">
              </div>
              <p class="form-feedback dark-error" id="register-feedback"></p>
              <button type="submit" class="btn btn-gold btn-block">Create Royal Account</button>
            </form>
          </div>
        `}
      </div>
    `;

    document.getElementById('toggle-reset-pw')?.addEventListener('click', () => {
      const f = document.getElementById('reset-pw-form');
      if (f) f.style.display = f.style.display === 'none' ? 'grid' : 'none';
    });

    document.getElementById('reset-pw-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('reset-email').value.trim().toLowerCase();
      const newPw = document.getElementById('reset-new-pw').value;
      const fb = document.getElementById('reset-pw-fb');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (fb) { fb.textContent = 'Enter a valid email address.'; fb.className = 'form-feedback dark-error'; }
        return;
      }
      if (window.SS_FIREBASE_BRIDGE && window.SS_FIREBASE_BRIDGE.isConfigured()) {
        const res = await window.SS_FIREBASE_BRIDGE.sendPasswordReset(email);
        if (res.error) {
          if (fb) { fb.textContent = res.error; fb.className = 'form-feedback dark-error'; }
          return;
        }
        if (fb) { fb.textContent = 'Password reset email sent via Firebase Authentication.'; fb.className = 'form-feedback dark-success'; }
        return;
      }
      const users = getCustomers();
      const idx = users.findIndex((u) => u.email === email);
      if (idx === -1 || newPw.length < 6) {
        if (fb) { fb.textContent = 'Account not found or password shorter than 6 characters.'; fb.className = 'form-feedback dark-error'; }
        return;
      }
      users[idx].pass = newPw;
      saveCustomers(users);
      if (fb) { fb.textContent = 'Password updated (demo). You may now sign in.'; fb.className = 'form-feedback dark-success'; }
    });

    document.getElementById('register-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('reg-name').value.trim();
      const email = document.getElementById('reg-email').value.trim().toLowerCase();
      const pass = document.getElementById('reg-password').value;
      const confirm = document.getElementById('reg-confirm').value;
      const fb = document.getElementById('register-feedback');

      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (fb) fb.textContent = 'Please provide your full name and a valid email.';
        return;
      }
      if (pass.length < 6 || pass !== confirm) {
        if (fb) fb.textContent = 'Password must be at least 6 characters and match confirmation.';
        return;
      }

      if (window.SS_FIREBASE_BRIDGE && window.SS_FIREBASE_BRIDGE.isConfigured()) {
        const res = await window.SS_FIREBASE_BRIDGE.registerUser({ name, email, password: pass });
        if (res.error) {
          if (fb) fb.textContent = res.error;
          return;
        }
        if (res.user) {
          const users = getCustomers();
          if (!users.some((u) => u.email === email)) {
            users.push({ name, email, city: 'India' });
            saveCustomers(users);
          }
          writeStorage(STORAGE_KEYS.SESSION, res.user);
          showToast(`Welcome to SS IMPERIO, ${name}!`);
          setTimeout(() => { window.location.href = resolvePath('pages/profile.html'); }, 450);
          return;
        }
      }

      const users = getCustomers();
      if (users.some((u) => u.email === email)) {
        if (fb) fb.textContent = 'An account with this email already exists. Please sign in.';
        return;
      }

      users.push({ name, email, pass, city: 'India' });
      saveCustomers(users);
      writeStorage(STORAGE_KEYS.SESSION, { name, email });
      showToast(`Welcome to SS IMPERIO, ${name}!`);
      setTimeout(() => { window.location.href = resolvePath('pages/profile.html'); }, 450);
    });

    document.getElementById('login-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value.trim().toLowerCase();
      const pass = document.getElementById('login-password').value;
      const fb = document.getElementById('login-feedback');

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || pass.length < 6) {
        if (fb) fb.textContent = 'Enter a valid email and a password of at least 6 characters.';
        return;
      }

      if (window.SS_FIREBASE_BRIDGE && window.SS_FIREBASE_BRIDGE.isConfigured()) {
        const res = await window.SS_FIREBASE_BRIDGE.loginUser({ email, password: pass });
        if (res.error) {
          if (fb) fb.textContent = res.error;
          return;
        }
        if (res.user) {
          writeStorage(STORAGE_KEYS.SESSION, res.user);
          showToast(`Welcome back, ${res.user.name}.`);
          setTimeout(() => { window.location.href = resolvePath('pages/profile.html'); }, 450);
          return;
        }
      }

      const users = getCustomers();
      const found = users.find((u) => u.email === email && u.pass === pass);
      if (!found) {
        if (fb) fb.textContent = 'Account not found or password incorrect. Register first or continue as Royal Guest.';
        return;
      }

      writeStorage(STORAGE_KEYS.SESSION, { name: found.name, email: found.email, phone: found.phone || '', city: found.city || '' });
      showToast(`Welcome back, ${found.name}.`);
      setTimeout(() => { window.location.href = resolvePath('pages/profile.html'); }, 450);
    });

    document.getElementById('guest-demo-login')?.addEventListener('click', () => {
      writeStorage(STORAGE_KEYS.SESSION, { name: 'Royal Guest', email: 'guest@ssimperio.in' });
      showToast('Signed in as Royal Guest.');
      setTimeout(() => { window.location.href = resolvePath('index.html'); }, 300);
    });
  }

  /* ---------- Customer Profile Page (profile.html & user.html) ---------- */
  function initProfilePage() {
    const mount = document.getElementById('user-mount');
    if (!mount) return;

    const session = readStorage(STORAGE_KEYS.SESSION, null);
    if (!session) {
      mount.innerHTML = `
        <div class="empty-state">
          <h2>Sign In to View Your Royal Profile</h2>
          <p>Access IMPERIO Rewards, saved addresses, wishlist, and order tracking.</p>
          <div style="display:flex; flex-wrap:wrap; gap:0.75rem; justify-content:center;">
            <a href="${resolvePath('pages/login.html')}" class="btn btn-primary">Sign In</a>
            <a href="${resolvePath('pages/register.html')}" class="btn btn-gold">Register</a>
          </div>
        </div>
      `;
      return;
    }

    let activeTab = 'orders';

    function renderUserDashboard() {
      const orders = getOrders();
      const addresses = getAddresses();
      const wishlistItems = getWishlist().map(getProductById).filter(Boolean);
      const bagCount = getCart().reduce((sum, i) => sum + i.qty, 0);
      const rewards = getRewardsSummary();

      mount.innerHTML = `
        <div class="rewards-card">
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:0.75rem;">
            <div>
              <span style="font-size:0.72rem; letter-spacing:0.18em; text-transform:uppercase; color:var(--color-gold);">IMPERIO Rewards Membership</span>
              <h2 class="font-heading" style="font-size:1.45rem; color:var(--color-ivory);">${escapeHtml(rewards.tier)} &bull; ${rewards.points} Points</h2>
            </div>
            <span style="font-size:0.84rem; color:var(--color-champagne);">Next Tier Goal: ${rewards.nextTarget} pts</span>
          </div>
          <div class="rewards-track"><div class="rewards-fill" style="width:${rewards.pct}%;"></div></div>
          <small style="color:var(--color-champagne);">Earn 10 points per ₹100 on every SS IMPERIO order.</small>
        </div>

        <div class="user-dashboard-grid">
          <aside class="panel-card" style="border-color: var(--color-gold);">
            <span class="section-eyebrow">Customer Profile</span>
            <h2 class="font-heading" style="font-size:1.55rem; margin-bottom:0.25rem;">${escapeHtml(session.name)}</h2>
            <p style="color:var(--text-muted); font-size:0.88rem; margin-bottom:1.25rem;">${escapeHtml(session.email)}</p>

            <form id="user-profile-form" class="form-grid" style="margin-bottom:1.5rem; padding-top:1.15rem; border-top:1px solid var(--border-subtle);" novalidate>
              <div class="form-field">
                <label for="user-display-name">Full Name</label>
                <input type="text" id="user-display-name" required value="${escapeHtml(session.name)}">
              </div>
              <div class="form-field">
                <label for="user-phone">Mobile Number</label>
                <input type="tel" id="user-phone" maxlength="10" placeholder="9876543210" value="${escapeHtml(session.phone || '')}">
              </div>
              <div class="form-field">
                <label for="user-city">Preferred City</label>
                <input type="text" id="user-city" placeholder="New Delhi" value="${escapeHtml(session.city || '')}">
              </div>
              <p class="form-feedback dark-success" id="user-profile-fb"></p>
              <button type="submit" class="btn btn-primary btn-block btn-sm">Save Profile</button>
            </form>

            <div style="display:flex; flex-direction:column; gap:0.65rem;">
              <a href="${resolvePath('pages/orders.html')}" class="btn btn-outline btn-block">All Orders (${orders.length})</a>
              <a href="${resolvePath('pages/tracking.html')}" class="btn btn-outline btn-block">Track Order</a>
              <button type="button" class="btn btn-maroon btn-block" id="user-logout-btn">Sign Out</button>
            </div>
          </aside>

          <div>
            <div class="user-stats-row">
              <div class="user-stat-card">
                <div class="user-stat-num">${orders.length}</div>
                <div class="user-stat-label">Orders</div>
              </div>
              <div class="user-stat-card">
                <div class="user-stat-num">${addresses.length}</div>
                <div class="user-stat-label">Saved Addresses</div>
              </div>
              <div class="user-stat-card">
                <div class="user-stat-num">${wishlistItems.length} / ${bagCount}</div>
                <div class="user-stat-label">Wishlist / Bag</div>
              </div>
            </div>

            <div class="user-tabs-nav">
              <button type="button" class="user-tab-btn ${activeTab === 'orders' ? 'active' : ''}" data-user-tab="orders">Order History</button>
              <button type="button" class="user-tab-btn ${activeTab === 'addresses' ? 'active' : ''}" data-user-tab="addresses">Saved Addresses</button>
              <button type="button" class="user-tab-btn ${activeTab === 'wishlist' ? 'active' : ''}" data-user-tab="wishlist">Wishlist</button>
              <button type="button" class="user-tab-btn ${activeTab === 'settings' ? 'active' : ''}" data-user-tab="settings">Account Settings</button>
            </div>

            <div class="panel-card">
              ${activeTab === 'orders' ? `
                <h3 class="font-heading" style="font-size:1.15rem; margin-bottom:1.15rem;">Recent Orders</h3>
                ${orders.length ? `
                  <div style="display:grid; gap:0.85rem;">
                    ${orders.map((o) => `
                      <div style="padding:1rem; border:1px solid var(--border-subtle); background:var(--surface-ivory); display:flex; flex-wrap:wrap; justify-content:space-between; gap:0.65rem; font-size:0.88rem;">
                        <div>
                          <strong style="color:var(--color-maroon);">${escapeHtml(o.ref)}</strong> &bull;
                          <span class="stock-pill">${escapeHtml(o.status || 'Confirmed')}</span>
                          <div style="font-size:0.78rem; color:var(--text-muted); margin-top:0.25rem;">${escapeHtml(o.date)} &bull; ${o.itemCount} ${o.itemCount === 1 ? 'piece' : 'pieces'} &bull; ${escapeHtml(o.city)}</div>
                        </div>
                        <div style="text-align:right;">
                          <strong>${formatINR(o.total)}</strong>
                          <div><a href="${resolvePath('pages/tracking.html?ref=' + encodeURIComponent(o.ref))}" style="font-size:0.76rem; color:var(--color-maroon); text-decoration:underline;">Track Order &rarr;</a></div>
                        </div>
                      </div>
                    `).join('')}
                  </div>
                ` : `<p style="color:var(--text-muted);">No orders placed yet.</p>`}
              ` : ''}

              ${activeTab === 'addresses' ? `
                <h3 class="font-heading" style="font-size:1.15rem; margin-bottom:1.15rem;">Saved Addresses</h3>
                <div class="address-grid">
                  ${addresses.length ? addresses.map((a, idx) => `
                    <div class="address-card ${a.isDefault ? 'is-default' : ''}">
                      <div>
                        <strong>${escapeHtml(a.label || 'Home')} ${a.isDefault ? '(Default)' : ''}</strong>
                        <p style="font-size:0.84rem; color:var(--text-secondary); margin-top:0.35rem;">
                          ${escapeHtml(a.name)}<br>${escapeHtml(a.street)}<br>${escapeHtml(a.city)}, ${escapeHtml(a.state)} - ${escapeHtml(a.pin)}<br>Phone: ${escapeHtml(a.phone)}
                        </p>
                      </div>
                      <div style="display:flex; gap:0.5rem;">
                        ${!a.isDefault ? `<button type="button" class="btn btn-outline btn-sm" data-addr-default="${idx}">Set Default</button>` : ''}
                        <button type="button" class="remove-link" data-addr-del="${idx}">Delete</button>
                      </div>
                    </div>
                  `).join('') : `<p style="color:var(--text-muted); grid-column: 1 / -1;">No saved addresses yet.</p>`}
                </div>

                <form id="add-address-form" class="form-grid form-grid-2" style="padding-top:1.25rem; border-top:1px solid var(--border-subtle);" novalidate>
                  <div class="form-field"><label for="addr-label">Label</label><input type="text" id="addr-label" placeholder="Home / Office" required></div>
                  <div class="form-field"><label for="addr-name">Recipient Name</label><input type="text" id="addr-name" value="${escapeHtml(session.name)}" required></div>
                  <div class="form-field"><label for="addr-phone">Mobile (10 digits)</label><input type="tel" id="addr-phone" maxlength="10" placeholder="9876543210" required></div>
                  <div class="form-field"><label for="addr-pin">PIN Code (6 digits)</label><input type="text" id="addr-pin" maxlength="6" placeholder="110001" required></div>
                  <div class="form-field" style="grid-column: 1 / -1;"><label for="addr-street">Street Address</label><input type="text" id="addr-street" placeholder="House No, Street, Area" required></div>
                  <div class="form-field"><label for="addr-city">City</label><input type="text" id="addr-city" placeholder="New Delhi" required></div>
                  <div class="form-field"><label for="addr-state">State</label><input type="text" id="addr-state" placeholder="Delhi" required></div>
                  <div style="grid-column: 1 / -1;">
                    <p class="form-feedback dark-error" id="addr-error"></p>
                    <button type="submit" class="btn btn-primary btn-sm">Save Address</button>
                  </div>
                </form>
              ` : ''}

              ${activeTab === 'wishlist' ? `
                <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:1.15rem;">
                  <h3 class="font-heading" style="font-size:1.15rem;">Saved Wishlist</h3>
                  <a href="${resolvePath('pages/wishlist.html')}" class="btn btn-outline btn-sm">Full Wishlist</a>
                </div>
                <div class="products-grid" id="user-wishlist-grid" style="grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));"></div>
              ` : ''}

              ${activeTab === 'settings' ? `
                <h3 class="font-heading" style="font-size:1.15rem; margin-bottom:1rem;">Account Settings &amp; Password</h3>
                <form id="settings-pw-form" class="form-grid" style="max-width:420px; margin-bottom:1.5rem;" novalidate>
                  <div class="form-field">
                    <label for="set-new-pw">Change Password (Demo)</label>
                    <input type="password" id="set-new-pw" required placeholder="New password (min 6 chars)">
                  </div>
                  <p class="form-feedback" id="set-pw-fb"></p>
                  <button type="submit" class="btn btn-primary btn-sm">Update Password</button>
                </form>
                <div style="padding-top:1rem; border-top:1px solid var(--border-subtle); font-size:0.86rem; color:var(--text-secondary);">
                  <label style="display:flex; gap:0.5rem; align-items:center;"><input type="checkbox" checked> Receive Royal Capsule &amp; Sale Invitations</label>
                </div>
              ` : ''}
            </div>
          </div>
        </div>
      `;

      if (activeTab === 'wishlist') renderProductGrid(document.getElementById('user-wishlist-grid'), wishlistItems);

      mount.querySelectorAll('[data-user-tab]').forEach((btn) => {
        btn.addEventListener('click', () => { activeTab = btn.dataset.userTab; renderUserDashboard(); });
      });

      document.getElementById('user-profile-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const newName = document.getElementById('user-display-name').value.trim();
        const newPhone = document.getElementById('user-phone').value.trim();
        const newCity = document.getElementById('user-city').value.trim();
        if (!newName) return;
        Object.assign(session, { name: newName, phone: newPhone, city: newCity });
        writeStorage(STORAGE_KEYS.SESSION, session);
        showToast('Profile saved.');
        injectShell();
        renderUserDashboard();
      });

      document.getElementById('settings-pw-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const pw = document.getElementById('set-new-pw').value;
        const fb = document.getElementById('set-pw-fb');
        if (pw.length < 6) {
          if (fb) { fb.textContent = 'Password must be at least 6 characters.'; fb.className = 'form-feedback dark-error'; }
          return;
        }
        const users = getCustomers();
        const idx = users.findIndex((u) => u.email === session.email);
        if (idx !== -1) { users[idx].pass = pw; saveCustomers(users); }
        if (fb) { fb.textContent = 'Password updated successfully.'; fb.className = 'form-feedback dark-success'; }
      });

      document.getElementById('add-address-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const label = document.getElementById('addr-label').value.trim() || 'Home';
        const name = document.getElementById('addr-name').value.trim();
        const phone = document.getElementById('addr-phone').value.trim();
        const pin = document.getElementById('addr-pin').value.trim();
        const street = document.getElementById('addr-street').value.trim();
        const city = document.getElementById('addr-city').value.trim();
        const state = document.getElementById('addr-state').value.trim();
        const err = document.getElementById('addr-error');
        if (!name || !/^\d{10}$/.test(phone) || !/^\d{6}$/.test(pin) || !street || !city || !state) {
          if (err) err.textContent = 'Complete all fields with 10-digit mobile and 6-digit PIN.';
          return;
        }
        const list = getAddresses();
        list.push({ label, name, phone, pin, street, city, state, isDefault: list.length === 0 });
        saveAddresses(list);
        showToast('Address saved.');
        renderUserDashboard();
      });

      mount.querySelectorAll('[data-addr-default]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.addrDefault);
          saveAddresses(getAddresses().map((a, idx) => ({ ...a, isDefault: idx === i })));
          renderUserDashboard();
        });
      });

      mount.querySelectorAll('[data-addr-del]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const list = getAddresses();
          list.splice(Number(btn.dataset.addrDel), 1);
          saveAddresses(list);
          showToast('Address removed.');
          renderUserDashboard();
        });
      });

      document.getElementById('user-logout-btn')?.addEventListener('click', async () => {
        if (window.SS_FIREBASE_BRIDGE) await window.SS_FIREBASE_BRIDGE.logoutUser();
        writeStorage(STORAGE_KEYS.SESSION, null);
        showToast('Signed out.');
        setTimeout(() => { window.location.href = resolvePath('pages/login.html'); }, 350);
      });
    }

    renderUserDashboard();
  }

  /* ---------- Dedicated Order History & Order Tracking Pages ---------- */
  function initOrdersPage() {
    const mount = document.getElementById('orders-mount');
    if (!mount) return;
    const orders = getOrders();
    if (!orders.length) {
      mount.innerHTML = `<div class="empty-state"><h2>No Orders Yet</h2><p>Your recorded orders will appear here.</p><a href="${resolvePath('pages/shop.html')}" class="btn btn-primary">Shop Now</a></div>`;
      return;
    }
    mount.innerHTML = `
      <div class="admin-table-wrap">
        <table class="admin-table">
          <thead>
            <tr><th>Order Ref</th><th>Date</th><th>Recipient</th><th>Items</th><th>Total</th><th>Status</th><th>Action</th></tr>
          </thead>
          <tbody>
            ${orders.map((o) => `
              <tr>
                <td><strong>${escapeHtml(o.ref)}</strong></td>
                <td>${escapeHtml(o.date)}</td>
                <td>${escapeHtml(o.customer)} (${escapeHtml(o.city)})</td>
                <td>${o.itemCount}</td>
                <td><strong>${formatINR(o.total)}</strong></td>
                <td><span class="stock-pill">${escapeHtml(o.status || 'Confirmed')}</span></td>
                <td><a href="${resolvePath('pages/tracking.html?ref=' + encodeURIComponent(o.ref))}" class="btn btn-outline btn-sm">Track</a></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function initTrackingPage() {
    const mount = document.getElementById('tracking-mount');
    if (!mount) return;
    const params = new URLSearchParams(window.location.search);
    const orders = getOrders();
    let activeRef = params.get('ref') || (orders[0] && orders[0].ref) || '';

    function renderTracker() {
      const order = orders.find((o) => o.ref.toUpperCase() === activeRef.trim().toUpperCase());
      const st = order ? (order.status || 'Confirmed') : '';
      const stepIdx = st === 'Delivered' ? 4 : (st === 'Shipped' ? 3 : (st === 'Confirmed' ? 2 : 1));

      mount.innerHTML = `
        <div class="panel-card" style="max-width:860px; margin:0 auto;">
          <form id="track-search-form" class="coupon-row" style="margin-bottom:1.25rem;">
            <input type="text" id="track-ref-input" placeholder="Enter Order Reference (e.g. SSI-DEMO-842190)" value="${escapeHtml(activeRef)}">
            <button type="submit" class="btn btn-gold btn-sm">Track Order</button>
          </form>

          ${orders.length ? `
            <div class="mini-pill-row" style="margin-bottom:1.5rem;">
              ${orders.slice(0, 4).map((o) => `
                <button type="button" class="mini-filter-pill ${o.ref === activeRef ? 'active' : ''}" data-pick-track="${escapeHtml(o.ref)}">${escapeHtml(o.ref)}</button>
              `).join('')}
            </div>
          ` : ''}

          ${order ? `
            <div style="padding-top:1.25rem; border-top:1px solid var(--border-subtle);">
              <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:0.75rem;">
                <div>
                  <span class="section-eyebrow">Shipment Status</span>
                  <h2 class="font-heading" style="font-size:1.5rem;">${escapeHtml(order.ref)} &bull; ${escapeHtml(st)}</h2>
                </div>
                <div style="text-align:right; font-size:0.88rem; color:var(--text-secondary);">
                  Destination: <strong>${escapeHtml(order.city)}</strong><br>
                  Total: <strong>${formatINR(order.total)}</strong>
                </div>
              </div>

              <div class="tracking-stepper">
                <div class="tracking-step ${stepIdx >= 1 ? 'done' : ''}">
                  <div class="tracking-step-dot">1</div>
                  <h4 class="font-heading" style="font-size:0.95rem;">Order Recorded</h4>
                  <p style="font-size:0.78rem; color:var(--text-muted);">${escapeHtml(order.date)}</p>
                </div>
                <div class="tracking-step ${stepIdx >= 2 ? 'done' : ''}">
                  <div class="tracking-step-dot">2</div>
                  <h4 class="font-heading" style="font-size:0.95rem;">Atelier Quality Check</h4>
                  <p style="font-size:0.78rem; color:var(--text-muted);">Pressed &amp; crest-packaged</p>
                </div>
                <div class="tracking-step ${stepIdx >= 3 ? 'done' : ''}">
                  <div class="tracking-step-dot">3</div>
                  <h4 class="font-heading" style="font-size:0.95rem;">In Transit</h4>
                  <p style="font-size:0.78rem; color:var(--text-muted);">En route to ${escapeHtml(order.city)}</p>
                </div>
                <div class="tracking-step ${stepIdx >= 4 ? 'done' : ''}">
                  <div class="tracking-step-dot">4</div>
                  <h4 class="font-heading" style="font-size:0.95rem;">Delivered</h4>
                  <p style="font-size:0.78rem; color:var(--text-muted);">Signed by patron</p>
                </div>
              </div>
            </div>
          ` : `<p style="color:var(--text-muted);">No order found matching "${escapeHtml(activeRef)}".</p>`}
        </div>
      `;

      document.getElementById('track-search-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        activeRef = document.getElementById('track-ref-input').value;
        renderTracker();
      });
      mount.querySelectorAll('[data-pick-track]').forEach((btn) => {
        btn.addEventListener('click', () => { activeRef = btn.dataset.pickTrack; renderTracker(); });
      });
    }
    renderTracker();
  }

  /* ==========================================================================
     ADMIN DASHBOARD (Analytics, Products, Upload, Categories, Orders, Banners, Reviews)
     ========================================================================== */
  function initAdminPage() {
    const mount = document.getElementById('admin-mount');
    if (!mount) return;

    let activeTab = 'products';
    let editingId = null;

    function getAllKnownCategories() {
      const base = [...new Set(getProducts().map((p) => p.category))];
      return [...new Set([...base, ...getCustomCategories()])];
    }

    function renderAdmin() {
      const products = getProducts();
      const orders = getOrders();
      const customers = getCustomers();
      const coupons = getCoupons();
      const banners = getBanners();
      const reviews = getReviews();
      const totalRevenue = orders.reduce((sum, o) => sum + Number(o.total || 0), 0);
      const categories = getAllKnownCategories();
      const editingProduct = editingId ? products.find((p) => p.id === editingId) : null;

      /* Revenue Analytics breakdown by Segment */
      const segments = ['men', 'women', 'accessories', 'kids', 'home-needs', 'beauty'];
      const segTotals = segments.map((seg) => {
        const count = products.filter((p) => p.gender === seg).length;
        const estRev = products.filter((p) => p.gender === seg).reduce((s, p) => s + p.price * Math.min(25, Math.round((p.salesCount || 100) / 20)), 0);
        return { label: formatSegmentLabel(seg), count, estRev };
      });
      const maxRev = Math.max(1, ...segTotals.map((x) => x.estRev));

      mount.innerHTML = `
        <div class="demo-notice" style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.75rem;">
          <span><strong>Admin Security Note:</strong> This frontend demo stores catalog state in <code>localStorage</code>. Protect this route with Firebase Authentication &amp; Custom Claims before production deployment (no admin credentials or private keys are exposed in frontend code).</span>
          <button type="button" class="btn btn-outline btn-sm" id="admin-reset-catalog">Reset Demo Catalog</button>
        </div>

        <div class="admin-kpi-grid">
          <div class="admin-kpi-card"><div class="admin-kpi-label">Total Sales / Revenue</div><div class="admin-kpi-value">${formatINR(totalRevenue)}</div></div>
          <div class="admin-kpi-card"><div class="admin-kpi-label">Total Orders</div><div class="admin-kpi-value">${orders.length}</div></div>
          <div class="admin-kpi-card"><div class="admin-kpi-label">Total Customers</div><div class="admin-kpi-value">${customers.length}</div></div>
          <div class="admin-kpi-card"><div class="admin-kpi-label">Total Products</div><div class="admin-kpi-value">${products.length}</div></div>
        </div>

        <div class="user-tabs-nav">
          <button type="button" class="user-tab-btn ${activeTab === 'products' ? 'active' : ''}" data-admin-tab="products">Products &amp; Inventory</button>
          <button type="button" class="user-tab-btn ${activeTab === 'analytics' ? 'active' : ''}" data-admin-tab="analytics">Analytics &amp; Sales Reports</button>
          <button type="button" class="user-tab-btn ${activeTab === 'categories' ? 'active' : ''}" data-admin-tab="categories">Categories</button>
          <button type="button" class="user-tab-btn ${activeTab === 'orders' ? 'active' : ''}" data-admin-tab="orders">Orders</button>
          <button type="button" class="user-tab-btn ${activeTab === 'customers' ? 'active' : ''}" data-admin-tab="customers">Customers</button>
          <button type="button" class="user-tab-btn ${activeTab === 'discounts' ? 'active' : ''}" data-admin-tab="discounts">Discounts</button>
          <button type="button" class="user-tab-btn ${activeTab === 'banners' ? 'active' : ''}" data-admin-tab="banners">Homepage Banners</button>
          <button type="button" class="user-tab-btn ${activeTab === 'reviews' ? 'active' : ''}" data-admin-tab="reviews">Reviews</button>
        </div>

        ${activeTab === 'analytics' ? `
          <div class="panel-card" style="margin-bottom:1.5rem;">
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:0.75rem; margin-bottom:1rem;">
              <div>
                <h2 class="font-heading" style="font-size:1.25rem; margin-bottom:0.25rem;">Sales Reports &amp; Catalog Analytics</h2>
                <p style="font-size:0.86rem; color:var(--text-muted);">Live order revenue: <strong>${formatINR(totalRevenue)}</strong> &bull; Avg. Order Value: <strong>${formatINR(orders.length ? Math.round(totalRevenue / orders.length) : 0)}</strong> &bull; Low Stock Items (&le;6): <strong>${products.filter((p) => (p.stock != null ? p.stock : 15) <= 6).length}</strong></p>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
                <button type="button" class="btn btn-gold btn-sm" id="adm-export-sales-csv">Export Sales Report (CSV)</button>
                <button type="button" class="btn btn-outline btn-sm" id="adm-export-orders-csv">Export Orders CSV</button>
              </div>
            </div>
            <div class="analytics-bars">
              ${segTotals.map((s) => `
                <div class="analytics-bar-row">
                  <strong>${escapeHtml(s.label)} (${s.count})</strong>
                  <div class="analytics-bar-track"><div class="analytics-bar-fill" style="width:${Math.round((s.estRev / maxRev) * 100)}%;"></div></div>
                  <span style="text-align:right;">${formatINR(s.estRev)}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="panel-card">
            <h3 class="font-heading" style="font-size:1.1rem; margin-bottom:0.9rem;">Top Performing &amp; Low-Stock Inventory Report</h3>
            <div class="admin-table-wrap">
              <table class="admin-table">
                <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Est. Units Sold</th><th>Stock Status</th></tr></thead>
                <tbody>
                  ${[...products].sort((a, b) => (b.salesCount || 0) - (a.salesCount || 0)).slice(0, 8).map((p) => {
                    const st = p.stock != null ? p.stock : 15;
                    return `
                      <tr>
                        <td><strong>${escapeHtml(p.name)}</strong></td>
                        <td>${escapeHtml(p.category)}</td>
                        <td>${formatINR(p.price)}</td>
                        <td>${p.salesCount || 0}</td>
                        <td><span class="stock-pill ${st === 0 ? 'out' : (st <= 6 ? 'low' : '')}">${st} units</span></td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        ` : ''}

        ${activeTab === 'products' ? `
          <div class="panel-card" style="margin-bottom: 2rem;">
            <h2 class="font-heading" style="font-size:1.2rem; margin-bottom:1.1rem;">${editingProduct ? 'Edit Product: ' + escapeHtml(editingProduct.name) : 'Add New Product'}</h2>
            <form id="admin-product-form" class="form-grid form-grid-2" novalidate>
              <div class="form-field">
                <label for="adm-name">Product Name</label>
                <input type="text" id="adm-name" required value="${editingProduct ? escapeHtml(editingProduct.name) : ''}" placeholder="Royal Crimson Velvet Blazer">
              </div>
              <div class="form-field">
                <label for="adm-gender">Segment</label>
                <select id="adm-gender">
                  <option value="men" ${editingProduct && editingProduct.gender === 'men' ? 'selected' : ''}>Men</option>
                  <option value="women" ${editingProduct && editingProduct.gender === 'women' ? 'selected' : ''}>Women</option>
                  <option value="accessories" ${editingProduct && editingProduct.gender === 'accessories' ? 'selected' : ''}>Accessories</option>
                  <option value="kids" ${editingProduct && editingProduct.gender === 'kids' ? 'selected' : ''}>Kids</option>
                  <option value="home-needs" ${editingProduct && editingProduct.gender === 'home-needs' ? 'selected' : ''}>Home Needs</option>
                  <option value="beauty" ${editingProduct && editingProduct.gender === 'beauty' ? 'selected' : ''}>Beauty</option>
                </select>
              </div>
              <div class="form-field">
                <label for="adm-category">Category</label>
                <select id="adm-category">
                  ${categories.map((cat) => `<option value="${escapeHtml(cat)}" ${editingProduct && editingProduct.category === cat ? 'selected' : ''}>${escapeHtml(cat)}</option>`).join('')}
                </select>
              </div>
              <div class="form-field">
                <label for="adm-image">Preset Image</label>
                <select id="adm-image">
                  <option value="assets/images/sarees/saree-royal-maroon.jpg">Royal Maroon Saree</option>
                  <option value="assets/images/men/sherwani-ivory.jpg">Ivory Royal Sherwani</option>
                  <option value="assets/images/men/bandhgala-maroon.jpg">Maroon Velvet Bandhgala</option>
                  <option value="assets/images/men/blazer-velvet.jpg">Velvet Evening Blazer</option>
                  <option value="assets/images/women/dress-satin.jpg">Duchess Satin Dress</option>
                  <option value="assets/images/watches/watch-sovereign-gold.jpg">Sovereign Gold Chronograph</option>
                  <option value="assets/images/accessories/handbag-royal.jpg">Burgundy Royal Handbag</option>
                  <option value="assets/images/accessories/sneaker-ivory.jpg">Court Ivory Sneakers</option>
                  <option value="assets/images/shoes/shoe-royal-loafer.jpg">Velvet Crest Loafer</option>
                  <option value="assets/images/beauty/beauty-royal-oud.jpg">Royal Oud Parfum</option>
                </select>
              </div>
              <div class="form-field">
                <label for="adm-upload-img">Or Upload Product Image (Firebase Storage Ready)</label>
                <input type="file" id="adm-upload-img" accept="image/*">
              </div>
              <div class="form-field">
                <label for="adm-price">Discounted Price (₹)</label>
                <input type="number" id="adm-price" required min="99" value="${editingProduct ? editingProduct.price : 1499}">
              </div>
              <div class="form-field">
                <label for="adm-orig-price">Original Price (₹)</label>
                <input type="number" id="adm-orig-price" min="99" value="${editingProduct ? (editingProduct.originalPrice || editingProduct.price) : 1999}">
              </div>
              <div class="form-field">
                <label for="adm-stock">Inventory Stock</label>
                <input type="number" id="adm-stock" min="0" value="${editingProduct && editingProduct.stock != null ? editingProduct.stock : 20}">
              </div>
              <div class="form-field" style="grid-column: 1 / -1;">
                <label for="adm-desc">Description</label>
                <input type="text" id="adm-desc" value="${editingProduct ? escapeHtml(editingProduct.description) : ''}" placeholder="Handcrafted royal tailoring with subtle gold accents.">
              </div>
              <div style="grid-column: 1 / -1; display:flex; gap:0.75rem;">
                <button type="submit" class="btn btn-gold btn-sm">${editingProduct ? 'Save Changes' : 'Add Product'}</button>
                ${editingProduct ? `<button type="button" class="btn btn-outline btn-sm" id="adm-cancel-edit">Cancel Edit</button>` : ''}
              </div>
            </form>
          </div>

          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead>
                <tr><th>Image</th><th>Product</th><th>Segment / Category</th><th>Price</th><th>Inventory</th><th>Actions</th></tr>
              </thead>
              <tbody>
                ${products.map((p) => {
                  const st = p.stock != null ? p.stock : 15;
                  const stClass = st === 0 ? 'out' : (st <= 6 ? 'low' : '');
                  return `
                    <tr>
                      <td><img src="${p.image.startsWith('data:') ? p.image : resolvePath(p.image)}" alt="${escapeHtml(p.name)}" class="admin-thumb"></td>
                      <td><strong>${escapeHtml(p.name)}</strong><br><small style="color:var(--text-muted);">${escapeHtml(p.brand || 'SS Imperio Atelier')}</small></td>
                      <td>${escapeHtml(formatSegmentLabel(p.gender))} &bull; ${escapeHtml(p.category)}</td>
                      <td><strong>${formatINR(p.price)}</strong></td>
                      <td>
                        <div style="display:flex; align-items:center; gap:0.4rem;">
                          <button type="button" class="size-pill" data-adm-stock-dec="${escapeHtml(p.id)}">&minus;</button>
                          <span class="stock-pill ${stClass}">${st} left</span>
                          <button type="button" class="size-pill" data-adm-stock-inc="${escapeHtml(p.id)}">+</button>
                        </div>
                      </td>
                      <td>
                        <div style="display:flex; gap:0.5rem;">
                          <button type="button" class="btn btn-outline btn-sm" data-adm-edit="${escapeHtml(p.id)}">Edit</button>
                          <button type="button" class="remove-link" data-adm-del="${escapeHtml(p.id)}">Delete</button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        ` : ''}

        ${activeTab === 'categories' ? `
          <div class="panel-card">
            <h2 class="font-heading" style="font-size:1.2rem; margin-bottom:1rem;">Manage Categories</h2>
            <form id="adm-cat-form" style="display:flex; flex-wrap:wrap; gap:0.75rem; margin-bottom:1.5rem;">
              <input type="text" id="adm-new-cat" class="toolbar-search" style="flex:1; min-width:220px;" placeholder="New category name" required>
              <button type="submit" class="btn btn-gold btn-sm">Add Category</button>
            </form>
            <div class="admin-table-wrap">
              <table class="admin-table">
                <thead><tr><th>Category Name</th><th>Products Count</th><th>Type</th></tr></thead>
                <tbody>
                  ${categories.map((cat) => {
                    const cnt = products.filter((p) => p.category === cat).length;
                    const isCustom = getCustomCategories().includes(cat);
                    return `<tr><td><strong>${escapeHtml(cat)}</strong></td><td>${cnt}</td><td>${isCustom ? `<button type="button" class="remove-link" data-adm-del-cat="${escapeHtml(cat)}">Remove Custom</button>` : 'Built-in'}</td></tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        ` : ''}

        ${activeTab === 'orders' ? `
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead><tr><th>Order Ref</th><th>Date</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th></tr></thead>
              <tbody>
                ${orders.map((o, idx) => `
                  <tr>
                    <td><strong>${escapeHtml(o.ref)}</strong></td>
                    <td>${escapeHtml(o.date)}</td>
                    <td>${escapeHtml(o.customer)} (${escapeHtml(o.city)})</td>
                    <td>${o.itemCount}</td>
                    <td><strong>${formatINR(o.total)}</strong></td>
                    <td>
                      <select class="toolbar-select" data-adm-order-status="${idx}">
                        ${['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'].map((s) => `<option value="${s}" ${(o.status || 'Confirmed') === s ? 'selected' : ''}>${s}</option>`).join('')}
                      </select>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : ''}

        ${activeTab === 'customers' ? `
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead><tr><th>Name</th><th>Email</th><th>City</th><th>Orders Placed</th><th>Action</th></tr></thead>
              <tbody>
                ${customers.map((c, idx) => `
                  <tr>
                    <td><strong>${escapeHtml(c.name)}</strong></td>
                    <td>${escapeHtml(c.email)}</td>
                    <td>${escapeHtml(c.city || 'India')}</td>
                    <td>${orders.filter((o) => o.email === c.email || o.customer === c.name).length}</td>
                    <td><button type="button" class="remove-link" data-adm-del-cust="${idx}">Remove</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : ''}

        ${activeTab === 'discounts' ? `
          <div class="panel-card" style="margin-bottom:1.5rem;">
            <h2 class="font-heading" style="font-size:1.2rem; margin-bottom:1rem;">Create Discount Code</h2>
            <form id="adm-coupon-form" class="form-grid form-grid-2">
              <div class="form-field"><label for="adm-cpn-code">Coupon Code</label><input type="text" id="adm-cpn-code" placeholder="FESTIVE20" style="text-transform:uppercase;" required></div>
              <div class="form-field"><label for="adm-cpn-type">Type</label><select id="adm-cpn-type"><option value="percent">Percentage (%)</option><option value="flat">Flat Amount (₹)</option></select></div>
              <div class="form-field"><label for="adm-cpn-val">Value</label><input type="number" id="adm-cpn-val" min="1" value="20" required></div>
              <div class="form-field"><label for="adm-cpn-min">Min Subtotal (₹)</label><input type="number" id="adm-cpn-min" min="0" value="999" required></div>
              <div style="grid-column: 1 / -1;"><button type="submit" class="btn btn-gold btn-sm">Add Discount Code</button></div>
            </form>
          </div>
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead><tr><th>Code</th><th>Rule</th><th>Min Order</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                ${Object.entries(coupons).map(([code, c]) => `
                  <tr>
                    <td><strong>${escapeHtml(code)}</strong></td>
                    <td>${c.type === 'percent' ? c.value + '% OFF' : formatINR(c.value) + ' OFF'}</td>
                    <td>${formatINR(c.minSubtotal)}</td>
                    <td><span class="stock-pill ${c.active === false ? 'out' : ''}">${c.active === false ? 'Paused' : 'Active'}</span></td>
                    <td>
                      <button type="button" class="btn btn-outline btn-sm" data-adm-cpn-toggle="${escapeHtml(code)}">${c.active === false ? 'Activate' : 'Pause'}</button>
                      <button type="button" class="remove-link" style="margin-left:0.5rem;" data-adm-cpn-del="${escapeHtml(code)}">Delete</button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : ''}

        ${activeTab === 'banners' ? `
          <div class="panel-card">
            <h2 class="font-heading" style="font-size:1.2rem; margin-bottom:1rem;">Manage Homepage Promotional Banners</h2>
            <form id="adm-banners-form" class="form-grid" novalidate>
              ${banners.map((b, i) => `
                <div style="padding:1rem; border:1px solid var(--border-subtle); background:var(--surface-ivory);">
                  <strong style="display:block; margin-bottom:0.75rem;">Banner #${i + 1}</strong>
                  <div class="form-grid form-grid-2">
                    <div class="form-field"><label>Eyebrow</label><input type="text" data-bn-eyebrow="${i}" value="${escapeHtml(b.eyebrow)}"></div>
                    <div class="form-field"><label>Headline</label><input type="text" data-bn-title="${i}" value="${escapeHtml(b.title)}"></div>
                    <div class="form-field" style="grid-column: 1 / -1;"><label>Copy</label><input type="text" data-bn-copy="${i}" value="${escapeHtml(b.copy)}"></div>
                    <div class="form-field"><label>Button Text</label><input type="text" data-bn-cta="${i}" value="${escapeHtml(b.ctaText)}"></div>
                    <div class="form-field"><label>Target Link</label><input type="text" data-bn-link="${i}" value="${escapeHtml(b.ctaLink)}"></div>
                  </div>
                </div>
              `).join('')}
              <div><button type="submit" class="btn btn-gold btn-sm">Save Homepage Banners</button></div>
            </form>
          </div>
        ` : ''}

        ${activeTab === 'reviews' ? `
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead><tr><th>Product ID</th><th>Customer</th><th>Rating</th><th>Review</th><th>Action</th></tr></thead>
              <tbody>
                ${reviews.map((r, idx) => `
                  <tr>
                    <td>${escapeHtml(r.productId)}</td>
                    <td><strong>${escapeHtml(r.author)}</strong><br><small>${escapeHtml(r.date)}</small></td>
                    <td>★ ${r.rating}</td>
                    <td>${escapeHtml(r.text)}</td>
                    <td><button type="button" class="remove-link" data-adm-del-rev="${idx}">Remove</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : ''}
      `;

      if (editingProduct && document.getElementById('adm-image') && !editingProduct.image.startsWith('data:')) {
        document.getElementById('adm-image').value = editingProduct.image;
      }

      mount.querySelectorAll('[data-admin-tab]').forEach((btn) => {
        btn.addEventListener('click', () => { activeTab = btn.dataset.adminTab; editingId = null; renderAdmin(); });
      });

      document.getElementById('admin-reset-catalog')?.addEventListener('click', () => {
        writeStorage(STORAGE_KEYS.CATALOG, BASE_PRODUCTS);
        writeStorage(STORAGE_KEYS.COUPONS_LIST, DEFAULT_COUPONS);
        writeStorage(STORAGE_KEYS.BANNERS, DEFAULT_BANNERS);
        editingId = null;
        showToast('Demo catalog, coupons & banners reset.');
        renderAdmin();
      });

      document.getElementById('admin-product-form')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('adm-name').value.trim();
        const gender = document.getElementById('adm-gender').value;
        const category = document.getElementById('adm-category').value;
        const presetImage = document.getElementById('adm-image').value;
        const uploadInput = document.getElementById('adm-upload-img');
        const price = Number(document.getElementById('adm-price').value);
        const originalPrice = Number(document.getElementById('adm-orig-price').value) || null;
        const stock = Math.max(0, Number(document.getElementById('adm-stock').value) || 0);
        const description = document.getElementById('adm-desc').value.trim() || 'Signature SS IMPERIO royal luxury silhouette.';

        if (!name || price <= 0) { showToast('Enter a valid product name and price.'); return; }

        let finalImage = presetImage;
        if (uploadInput && uploadInput.files && uploadInput.files[0] && window.SS_FIREBASE_BRIDGE) {
          const uploadedUrl = await window.SS_FIREBASE_BRIDGE.uploadProductImage(uploadInput.files[0]);
          if (uploadedUrl) finalImage = uploadedUrl;
        }

        const list = getProducts();
        if (editingId) {
          const idx = list.findIndex((p) => p.id === editingId);
          if (idx !== -1) {
            list[idx] = { ...list[idx], name, gender, category, image: finalImage, gallery: [finalImage], price, originalPrice: originalPrice > price ? originalPrice : null, stock, description };
          }
          editingId = null;
          showToast(`Updated "${name}".`);
        } else {
          list.unshift({
            id: 'custom-' + Date.now(),
            name,
            gender,
            category,
            brand: 'SS Imperio Atelier',
            price,
            originalPrice: originalPrice > price ? originalPrice : null,
            rating: 4.9,
            reviews: 1,
            popularityScore: 95,
            salesCount: 1,
            releaseOrder: 99,
            sizes: ['S', 'M', 'L', 'XL'],
            colors: [{ name: 'Royal Black', family: 'Black', hex: '#101010' }, { name: 'Burgundy', family: 'Maroon', hex: '#541D2B' }],
            image: finalImage,
            gallery: [finalImage],
            collections: ['royal'],
            isNewArrival: true,
            isTrending: true,
            isBestSeller: false,
            isPremiumCollection: true,
            isRoyalExclusive: true,
            isDeal: originalPrice > price,
            isLimitedEdition: false,
            stock,
            fabric: 'Atelier Royal Blend',
            description
          });
          showToast(`Added "${name}" to live store.`);
        }
        saveProducts(list);
        if (window.SS_FIREBASE_BRIDGE) {
          const savedTarget = editingId ? list.find((p) => p.id === editingId) : list[0];
          if (savedTarget) window.SS_FIREBASE_BRIDGE.saveProduct(savedTarget);
        }
        renderAdmin();
      });

      document.getElementById('adm-cancel-edit')?.addEventListener('click', () => { editingId = null; renderAdmin(); });
      mount.querySelectorAll('[data-adm-edit]').forEach((btn) => { btn.addEventListener('click', () => { editingId = btn.dataset.admEdit; renderAdmin(); window.scrollTo({ top: 0, behavior: 'smooth' }); }); });
      mount.querySelectorAll('[data-adm-del]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.admDel;
          saveProducts(getProducts().filter((p) => p.id !== id));
          if (window.SS_FIREBASE_BRIDGE) window.SS_FIREBASE_BRIDGE.deleteProduct(id);
          showToast('Product deleted.');
          renderAdmin();
        });
      });
      mount.querySelectorAll('[data-adm-stock-dec]').forEach((btn) => {
        btn.addEventListener('click', () => { const list = getProducts(); const item = list.find((p) => p.id === btn.dataset.admStockDec); if (item) item.stock = Math.max(0, (item.stock || 0) - 1); saveProducts(list); renderAdmin(); });
      });
      mount.querySelectorAll('[data-adm-stock-inc]').forEach((btn) => {
        btn.addEventListener('click', () => { const list = getProducts(); const item = list.find((p) => p.id === btn.dataset.admStockInc); if (item) item.stock = (item.stock || 0) + 1; saveProducts(list); renderAdmin(); });
      });

      document.getElementById('adm-cat-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = document.getElementById('adm-new-cat').value.trim();
        if (!val) return;
        const cats = getCustomCategories();
        if (!cats.includes(val)) { cats.push(val); saveCustomCategories(cats); showToast(`Added "${val}".`); }
        renderAdmin();
      });
      mount.querySelectorAll('[data-adm-del-cat]').forEach((btn) => {
        btn.addEventListener('click', () => { saveCustomCategories(getCustomCategories().filter((c) => c !== btn.dataset.admDelCat)); renderAdmin(); });
      });

      mount.querySelectorAll('[data-adm-order-status]').forEach((sel) => {
        sel.addEventListener('change', () => {
          const ordersList = getOrders();
          const idx = Number(sel.dataset.admOrderStatus);
          if (ordersList[idx]) {
            ordersList[idx].status = sel.value;
            if (window.SS_FIREBASE_BRIDGE) window.SS_FIREBASE_BRIDGE.updateOrderStatus(ordersList[idx].ref, sel.value);
          }
          saveOrders(ordersList);
          showToast(`Order status updated to ${sel.value}.`);
        });
      });

      function downloadCSV(filename, rows) {
        const csv = rows.map((r) => r.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      }

      document.getElementById('adm-export-sales-csv')?.addEventListener('click', () => {
        const rows = [['Segment', 'Product Count', 'Estimated Segment Revenue (INR)']];
        segTotals.forEach((s) => rows.push([s.label, s.count, s.estRev]));
        downloadCSV('ss-imperio-sales-report.csv', rows);
        showToast('Sales report CSV downloaded.');
      });

      document.getElementById('adm-export-orders-csv')?.addEventListener('click', () => {
        const rows = [['Order Ref', 'Date', 'Customer', 'Email', 'City', 'Items', 'Total (INR)', 'Status']];
        getOrders().forEach((o) => rows.push([o.ref, o.date, o.customer, o.email || '', o.city || '', o.itemCount, o.total, o.status || 'Confirmed']));
        downloadCSV('ss-imperio-orders-report.csv', rows);
        showToast('Orders CSV downloaded.');
      });

      mount.querySelectorAll('[data-adm-del-cust]').forEach((btn) => {
        btn.addEventListener('click', () => { const list = getCustomers(); list.splice(Number(btn.dataset.admDelCust), 1); saveCustomers(list); renderAdmin(); });
      });

      document.getElementById('adm-coupon-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const code = document.getElementById('adm-cpn-code').value.trim().toUpperCase();
        const type = document.getElementById('adm-cpn-type').value;
        const value = Number(document.getElementById('adm-cpn-val').value);
        const minSubtotal = Number(document.getElementById('adm-cpn-min').value) || 0;
        if (!code || value <= 0) return;
        const map = getCoupons();
        map[code] = { type, value, minSubtotal, label: type === 'percent' ? `${value}% off` : `₹${value} off`, active: true };
        saveCoupons(map);
        if (window.SS_FIREBASE_BRIDGE) window.SS_FIREBASE_BRIDGE.saveCoupon(code, map[code]);
        showToast(`Created coupon ${code}.`);
        renderAdmin();
      });
      mount.querySelectorAll('[data-adm-cpn-toggle]').forEach((btn) => {
        btn.addEventListener('click', () => { const map = getCoupons(); if (map[btn.dataset.admCpnToggle]) map[btn.dataset.admCpnToggle].active = map[btn.dataset.admCpnToggle].active === false; saveCoupons(map); renderAdmin(); });
      });
      mount.querySelectorAll('[data-adm-cpn-del]').forEach((btn) => {
        btn.addEventListener('click', () => { const map = getCoupons(); delete map[btn.dataset.admCpnDel]; saveCoupons(map); renderAdmin(); });
      });

      document.getElementById('adm-banners-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const updated = banners.map((b, i) => ({
          ...b,
          eyebrow: document.querySelector(`[data-bn-eyebrow="${i}"]`)?.value || b.eyebrow,
          title: document.querySelector(`[data-bn-title="${i}"]`)?.value || b.title,
          copy: document.querySelector(`[data-bn-copy="${i}"]`)?.value || b.copy,
          ctaText: document.querySelector(`[data-bn-cta="${i}"]`)?.value || b.ctaText,
          ctaLink: document.querySelector(`[data-bn-link="${i}"]`)?.value || b.ctaLink
        }));
        saveBanners(updated);
        showToast('Homepage promotional banners updated.');
        renderAdmin();
      });

      mount.querySelectorAll('[data-adm-del-rev]').forEach((btn) => {
        btn.addEventListener('click', () => { const list = getReviews(); list.splice(Number(btn.dataset.admDelRev), 1); saveReviews(list); showToast('Review removed.'); renderAdmin(); });
      });
    }

    renderAdmin();
  }

  /* ---------- Contact & FAQ Page ---------- */
  function initContactPage() {
    document.querySelectorAll('.faq-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        if (item) item.classList.toggle('open');
      });
    });

    const form = document.getElementById('contact-form');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const msg = document.getElementById('contact-message').value.trim();
      const fb = document.getElementById('contact-feedback');

      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || msg.length < 8) {
        if (fb) { fb.textContent = 'Please enter your name, a valid email, and a message of at least 8 characters.'; fb.className = 'form-feedback dark-error'; }
        return;
      }

      if (fb) { fb.textContent = `Thank you, ${name}. Your message has been received by the SS IMPERIO Concierge (demo confirmation).`; fb.className = 'form-feedback dark-success'; }
      showToast('Inquiry submitted to SS IMPERIO Concierge.');
      form.reset();
    });
  }

  function initScrollReveal() {
    const targets = document.querySelectorAll('.section-header, .collection-card, .seasonal-card, .testimonial-card, .promo-banner-card');
    if (!targets.length || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        el.classList.add('reveal-on-scroll', 'is-revealed');
      } else {
        el.classList.add('reveal-on-scroll');
        observer.observe(el);
      }
    });
  }

  function initLoginScrollComic() {
    const root = document.getElementById('imperio-scroll-comic');
    const scroller = document.getElementById('isc-scroll');
    const track = document.getElementById('isc-track');
    const stage = document.getElementById('isc-stage');
    const A = document.getElementById('isc-panel-a');
    const Bp = document.getElementById('isc-panel-b');
    const C = document.getElementById('isc-panel-c');
    const disc = document.getElementById('isc-disc');
    const outroEl = document.getElementById('isc-outro');
    if (!root || !scroller || !track || !stage || !A || !Bp || !C || !disc || !outroEl) return;

    const still = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    const span = (p, a, b) => clamp((p - a) / (b - a));
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);
    const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const lerp = (a, b, t) => a + (b - a) * t;
    const damp = (dt, tau) => 1 - Math.exp(-dt / tau);
    const cover = (iw, ih, fw, fh, z, fx, fy) => {
      const s = Math.max(fw / iw, fh / ih) * z;
      const w = iw * s;
      const h = ih * s;
      const x = clamp(fw / 2 - fx * w, fw - w, 0);
      const y = clamp(fh / 2 - fy * h, fh - h, 0);
      return { x, y, w, h };
    };

    const WALK = { w: 1376, h: 768, fx: 0.52, fy: 0.45 };
    const FACE = { w: 896, h: 1200, fx: 0.5, fy: 0.34 };
    const STEPS = { w: 896, h: 1200, fx: 0.5, fy: 0.36 };
    const MOON = { x: 0.58, y: 0.08, s: 0.24 };
    const DISC = { x: 0.5, y: 0.42, r: 0.055 };

    const BEATS = {
      pullBack: [0, 0.1],
      cap: [[0, 0.05], [0.19, 0.25], [0.42, 0.47], [0.47, 0.53], [0.68, 0.73], [0.75, 0.8]],
      handIn: [0.07, 0.13],
      faceIn: [0.14, 0.2],
      aOut: [0.28, 0.38],
      faceGrow: [0.3, 0.42],
      bOut: [0.55, 0.61],
      cIn: [0.6, 0.68],
      moonRise: [0.61, 0.74],
      bootIn: [0.71, 0.77],
      push: [0.8, 0.93],
      flood: [0.88, 0.95],
      outro: [0.94, 0.995]
    };

    const CAPTIONS = [
      'Chapter I. Every signature look begins with timeless elegance.',
      'Crafted for Men, Women & Royal occasions across India.',
      'Then effortless sophistication arrives from the side.',
      'SS IMPERIO curates Blazers, Sarees, Watches & Limited Edits.',
      'Stitch by stitch, royal heritage meets modern silhouette.',
      'Until the SS IMPERIO crimson crest is all you see.'
    ];

    const aCam = A.querySelector('.isc-cam');
    const bCam = Bp.querySelector('.isc-cam');
    const cCam = C.querySelector('.isc-cam');
    const aImg = A.querySelector('.isc-img');
    const bImg = Bp.querySelector('.isc-img');
    const cImg = document.getElementById('isc-steps-img');
    const moon = document.getElementById('isc-moon');
    const title = A.querySelector('.isc-title');
    const titleChars = Array.from(title.querySelectorAll('.isc-title-ch'));
    const hand = document.getElementById('isc-inset-hand');
    const boot = document.getElementById('isc-inset-boot');
    const chRef = document.getElementById('isc-ch');
    const hintRef = document.getElementById('isc-hint');
    const capEls = Array.from(root.querySelectorAll('[data-isc-cap]'));
    const typedEls = Array.from(root.querySelectorAll('[data-isc-typed]'));

    let W = 0; let H = 0; let G = 24; let portrait = false;
    let wide = { x: 0, y: 0, w: 0, h: 0 };
    let tall = { x: 0, y: 0, w: 0, h: 0 };
    let insetW = 92;

    function placeCaps() {
      const narrowB = W < tall.w + 2 * 220 + G * 2;
      const layoutMap = [
        { p: A, l: null, t: 0.08, r: 0.04, b: null, mw: portrait ? 0.62 : 0.44 },
        { p: A, l: portrait ? 0.08 : 0.34, t: null, r: null, b: 0.06, mw: portrait ? 0.66 : 0.44 },
        narrowB ? { p: Bp, l: 0.05, t: 0.06, r: null, b: null, mw: 0.72 } : { p: Bp, l: 0.04, t: 0.14, r: null, b: null, mw: 0.48 },
        narrowB ? { p: Bp, l: null, t: null, r: 0.05, b: 0.06, mw: 0.78 } : { p: Bp, l: null, t: null, r: 0.04, b: 0.12, mw: 0.56 },
        { p: C, l: 0.04, t: 0.06, r: null, b: null, mw: portrait ? 0.58 : 0.4 },
        { p: C, l: 0.04, t: null, r: null, b: 0.06, mw: portrait ? 0.58 : 0.4 }
      ];
      capEls.forEach((el, i) => {
        const c = layoutMap[i];
        if (!c) return;
        const pw = c.p === Bp ? tall.w : wide.w;
        const ph = c.p === Bp ? tall.h : wide.h;
        el.style.maxWidth = Math.max(150, pw * c.mw) + 'px';
        el.style.width = 'max-content';
        const bw = el.offsetWidth;
        const bh = el.offsetHeight;
        let x = c.l !== null ? c.l * pw : pw - (c.r || 0) * pw - bw;
        let y = c.t !== null ? c.t * ph : ph - (c.b || 0) * ph - bh;
        if (i === 0 && portrait) {
          const fs = parseFloat(title.style.fontSize) || 40;
          x = pw * 0.05;
          y = ph * 0.06 + fs + 12;
        }
        el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
      });
    }

    function layout() {
      const r = stage.getBoundingClientRect();
      W = r.width || 560;
      H = r.height || 540;
      G = W < 540 ? 14 : 24;
      portrait = W < H * 0.9;
      root.style.setProperty('--isc-g', G + 'px');
      track.style.height = (H * 5.8) + 'px';
      const top = 54; const bottom = 36;
      const aw = W - G * 2; const ah = H - top - bottom;
      let fw = Math.min(aw, ah * 1.45); let fh = fw / 1.45;
      if (portrait) { fw = aw; fh = Math.min(ah, fw * 1.15); }
      wide = { x: (W - fw) / 2, y: top + (ah - fh) / 2, w: fw, h: fh };
      let tw = Math.min(aw, ah * 0.72); let th = tw / 0.72;
      if (portrait) { tw = aw; th = Math.min(ah, tw * 1.18); }
      tall = { x: (W - tw) / 2, y: top + (ah - th) / 2, w: tw, h: th };
      insetW = Math.max(76, Math.min(wide.w * (portrait ? 0.28 : 0.2), 148));
      root.style.setProperty('--isc-cap-fs', (W < 520 ? 11 : 12) + 'px');

      [A, C].forEach((P) => {
        P.style.width = wide.w + 'px';
        P.style.height = wide.h + 'px';
      });
      [hand, boot].forEach((el) => {
        if (!el) return;
        el.style.width = insetW + 'px';
        el.style.height = (insetW * 1.04) + 'px';
      });
      title.style.fontSize = '48px';
      const tw0 = title.getBoundingClientRect().width || 220;
      title.style.fontSize = Math.min((wide.w * 0.56 * 48) / tw0, wide.h * 0.2) + 'px';
      const ts = parseFloat(title.style.fontSize);
      title.style.transform = `translate3d(${(wide.w * 0.05).toFixed(1)}px,${(wide.h * 0.06 + ts * 0.06).toFixed(1)}px,0)`;
      outroEl.style.top = (H * 0.36) + 'px';
      const ot = outroEl.querySelector('.isc-outro-t');
      if (ot) ot.style.fontSize = Math.min(W * 0.065, 34) + 'px';
      placeCaps();
    }

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(layout);
      ro.observe(stage);
    }
    window.addEventListener('resize', layout);
    layout();

    let target = 0; let p = 0; const t0 = performance.now(); let last = t0;
    scroller.addEventListener('scroll', () => {
      const max = scroller.scrollHeight - scroller.clientHeight;
      target = max > 0 ? scroller.scrollTop / max : 0;
    }, { passive: true });

    const cam = (camEl, img, I, fw, fh, z, fx, fy) => {
      const c = cover(I.w, I.h, fw, fh, z, fx, fy);
      camEl.style.width = c.w + 'px';
      camEl.style.height = c.h + 'px';
      camEl.style.transform = `translate3d(${c.x.toFixed(2)}px,${c.y.toFixed(2)}px,0)`;
      img.style.width = c.w + 'px';
      img.style.height = c.h + 'px';
      return c;
    };
    const place = (el, x, y, extra = '') => {
      el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)${extra}`;
    };

    function frame(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      p = still ? target : p + (target - p) * damp(dt, 0.18);
      const intro = still ? 1 : clamp((now - t0) / 1000 / 1.9);

      const open = easeOut(span(intro, 0.02, 0.4));
      const aOut = easeInOut(span(p, BEATS.aOut[0], BEATS.aOut[1]));
      A.style.clipPath = open < 1 ? `inset(0 0 ${((1 - open) * 100).toFixed(2)}% 0)` : '';
      place(A, wide.x, wide.y - aOut * (wide.y + wide.h + 40), ` rotateX(${(aOut * 30).toFixed(2)}deg)`);
      A.style.visibility = aOut >= 1 ? 'hidden' : 'visible';
      const zA = lerp(1.26, 1.1, easeOut(span(intro, 0.05, 0.9))) - 0.1 * easeInOut(span(p, BEATS.pullBack[0], BEATS.pullBack[1]));
      cam(aCam, aImg, WALK, wide.w, wide.h, zA, WALK.fx, WALK.fy);

      titleChars.forEach((ch, i) => {
        const k = easeOut(span(intro, 0.25 + i * 0.04, 0.55 + i * 0.04));
        ch.style.opacity = String(k);
        ch.style.transform = `translate3d(0,${((1 - k) * 0.24).toFixed(3)}em,0)`;
      });

      const handK = easeOut(span(p, BEATS.handIn[0], BEATS.handIn[1]));
      if (hand) {
        place(hand, -Math.min(insetW * 0.18, wide.x - 6) - (1 - handK) * (wide.x + insetW * 1.2), wide.h * 0.5, ` rotate(${((1 - handK) * -10 - 2).toFixed(2)}deg)`);
        hand.style.visibility = handK > 0 ? 'visible' : 'hidden';
      }

      const faceK = easeOut(span(p, BEATS.faceIn[0], BEATS.faceIn[1]));
      const grow = easeInOut(span(p, BEATS.faceGrow[0], BEATS.faceGrow[1]));
      const bOut = easeInOut(span(p, BEATS.bOut[0], BEATS.bOut[1]));
      const iw = insetW * 1.05; const ih = iw * 1.25;
      const ix = wide.x + wide.w - iw + Math.min(iw * 0.18, W - wide.x - wide.w - 6) + (1 - faceK) * (W - wide.x - wide.w + iw * 1.2);
      const iy = wide.y + wide.h * 0.36;
      const bx = lerp(ix, tall.x, grow); const by = lerp(iy, tall.y, grow) - bOut * (tall.y + tall.h + 40);
      const bw = lerp(iw, tall.w, grow); const bh = lerp(ih, tall.h, grow);
      Bp.style.width = bw + 'px';
      Bp.style.height = bh + 'px';
      place(Bp, bx, by, ` rotate(${((1 - grow) * 3).toFixed(2)}deg) rotateX(${(bOut * 28).toFixed(2)}deg)`);
      Bp.style.visibility = faceK > 0 && bOut < 1 ? 'visible' : 'hidden';
      const zB = lerp(1.9, 1.0, grow) + 0.04 * span(p, BEATS.faceGrow[1], BEATS.bOut[0]);
      cam(bCam, bImg, FACE, bw, bh, zB, lerp(0.54, FACE.fx, grow), lerp(0.3, FACE.fy, grow));

      const cIn = easeOut(span(p, BEATS.cIn[0], BEATS.cIn[1]));
      const pushT = span(p, BEATS.push[0], BEATS.push[1]);
      const push = pushT * pushT;
      const aim = easeInOut(pushT);
      place(C, wide.x, wide.y + (1 - cIn) * (H - wide.y + 40), ` rotateX(${((1 - cIn) * -18).toFixed(2)}deg)`);
      C.style.visibility = cIn > 0 ? 'visible' : 'hidden';
      const zC = 1.0 + 1.55 * push;
      const cc = cam(cCam, cImg, STEPS, wide.w, wide.h, zC, lerp(STEPS.fx, DISC.x, aim), lerp(STEPS.fy, DISC.y, aim));
      const blur = span(pushT, 0.25, 1) * 8;
      if (cImg) cImg.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : '';
      if (moon) {
        moon.style.filter = cImg ? cImg.style.filter : '';
        const rise = easeOut(span(p, BEATS.moonRise[0], BEATS.moonRise[1]));
        moon.style.width = (cc.w * MOON.s) + 'px';
        moon.style.height = (cc.w * MOON.s) + 'px';
        place(moon, cc.w * MOON.x, cc.h * MOON.y + (1 - rise) * cc.h * 0.55);
      }
      const bootK = easeOut(span(p, BEATS.bootIn[0], BEATS.bootIn[1]));
      if (boot) {
        place(boot, wide.w - insetW + Math.min(insetW * 0.18, W - wide.x - wide.w - 6) + (1 - bootK) * (W - wide.x - wide.w + insetW * 1.2), wide.h * 0.44, ` rotate(${((1 - bootK) * 10 + 2).toFixed(2)}deg)`);
        boot.style.visibility = bootK > 0 ? 'visible' : 'hidden';
      }

      const flood = easeInOut(span(p, BEATS.flood[0], BEATS.flood[1]));
      if (cIn >= 1 && p >= BEATS.flood[0]) {
        const cx = wide.x + cc.x + DISC.x * cc.w; const cy = wide.y + cc.y + DISC.y * cc.h;
        const r0 = DISC.r * cc.w;
        const far = Math.max(Math.hypot(cx, cy), Math.hypot(W - cx, cy), Math.hypot(cx, H - cy), Math.hypot(W - cx, H - cy)) + 4;
        const r = lerp(r0, far, flood);
        disc.style.width = (r * 2) + 'px';
        disc.style.height = (r * 2) + 'px';
        place(disc, cx - r, cy - r);
        disc.style.visibility = 'visible';
      } else {
        disc.style.visibility = 'hidden';
      }

      const oi = easeOut(span(p, BEATS.outro[0], BEATS.outro[1]));
      outroEl.style.opacity = String(oi);
      outroEl.style.transform = `translate3d(0,${((1 - oi) * 22).toFixed(1)}px,0)`;
      outroEl.style.visibility = oi > 0 ? 'visible' : 'hidden';
      root.style.setProperty('--isc-ink-ui', flood >= 1 ? '#F8F6F0' : '#101010');

      capEls.forEach((el, i) => {
        const sp = typedEls[i];
        if (!el || !sp) return;
        const [a, b] = BEATS.cap[i];
        let t = span(p, a, b);
        if (i === 0) t = Math.max(t, span(intro, 0.55, 1));
        if (i === 2 || i === 3) t = grow >= 1 ? t : 0;
        const txt = CAPTIONS[i] || '';
        const n = Math.round(txt.length * clamp(t));
        if (sp.dataset.n !== String(n)) {
          sp.dataset.n = String(n);
          sp.textContent = txt.slice(0, n);
        }
        const caret = sp.nextElementSibling;
        if (caret) caret.style.display = t > 0 && t < 1 ? 'inline-block' : 'none';
        el.style.visibility = t > 0 ? 'visible' : 'hidden';
      });

      if (chRef) {
        const ch = p < BEATS.aOut[1] ? 'I' : (p < BEATS.cIn[0] ? 'II' : 'III');
        if (chRef.dataset.ch !== ch) { chRef.dataset.ch = ch; chRef.textContent = `Ch. ${ch} / III`; }
      }
      if (hintRef) hintRef.style.opacity = String(0.7 * span(intro, 0.75, 1) * (1 - span(p, 0.01, 0.05)));

      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  function initScrollMorphShowcase() {
    const shell = document.getElementById('imperio-scroll-morph');
    const stage = document.getElementById('smh-stage');
    const introCopy = document.getElementById('smh-intro-copy');
    const arcCopy = document.getElementById('smh-arc-copy');
    const scrubber = document.getElementById('smh-scrubber');
    const btnCircle = document.getElementById('smh-btn-circle');
    const btnArc = document.getElementById('smh-btn-arc');
    const btnReplay = document.getElementById('smh-btn-replay');
    if (!shell || !stage) return;

    const items = getProducts().slice(0, 20);
    if (!items.length) return;
    const TOTAL = items.length;
    const MAX_SCROLL = 3000;
    const lerp = (a, b, t) => a * (1 - t) + b * t;
    const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

    stage.innerHTML = items.map((p, i) => `
      <div class="smh-card" data-smh-idx="${i}">
        <div class="smh-card-inner">
          <div class="smh-card-face smh-card-front">
            <img src="${resolvePath(p.image)}" alt="${escapeHtml(p.name)}">
          </div>
          <a href="${resolvePath('pages/product.html?id=' + encodeURIComponent(p.id))}" class="smh-card-face smh-card-back" aria-label="View ${escapeHtml(p.name)}">
            <span class="smh-card-back-eyebrow">SS Imperio</span>
            <span class="smh-card-back-price">${formatINR(p.price)}</span>
            <span class="smh-card-back-link">Details</span>
          </a>
        </div>
      </div>
    `).join('');

    const cards = Array.from(stage.querySelectorAll('.smh-card'));
    let phase = 'scatter';
    let scatterPos = [];
    let currentPos = [];
    let targetScroll = 0;
    let smoothScroll = 0;
    let targetParallax = 0;
    let smoothParallax = 0;
    let width = shell.clientWidth;
    let height = shell.clientHeight;
    let t1; let t2;

    function buildScatter() {
      scatterPos = items.map(() => ({
        x: (Math.random() - 0.5) * 1100,
        y: (Math.random() - 0.5) * 700,
        r: (Math.random() - 0.5) * 160,
        s: 0.6,
        o: 0
      }));
      currentPos = scatterPos.map((c) => ({ ...c }));
    }

    function startIntro() {
      clearTimeout(t1);
      clearTimeout(t2);
      targetScroll = 0;
      smoothScroll = 0;
      if (scrubber) scrubber.value = '0';
      buildScatter();
      phase = 'scatter';
      t1 = setTimeout(() => { phase = 'line'; }, 350);
      t2 = setTimeout(() => { phase = 'circle'; }, 1800);
    }

    const updateSize = () => {
      width = shell.clientWidth || 900;
      height = shell.clientHeight || 580;
    };
    window.addEventListener('resize', updateSize);
    startIntro();

    /* Non-trapping virtual wheel & touch handler: releases page scroll cleanly at 0 and MAX_SCROLL */
    shell.addEventListener('wheel', (e) => {
      if (phase !== 'circle') phase = 'circle';
      const next = clamp(targetScroll + e.deltaY * 1.1, 0, MAX_SCROLL);
      if ((e.deltaY > 0 && targetScroll < MAX_SCROLL) || (e.deltaY < 0 && targetScroll > 0)) {
        e.preventDefault();
        targetScroll = next;
        if (scrubber) scrubber.value = String(Math.round(targetScroll));
      }
    }, { passive: false });

    let touchY = 0;
    shell.addEventListener('touchstart', (e) => { touchY = e.touches[0].clientY; }, { passive: true });
    shell.addEventListener('touchmove', (e) => {
      const dy = touchY - e.touches[0].clientY;
      touchY = e.touches[0].clientY;
      if (phase !== 'circle') phase = 'circle';
      targetScroll = clamp(targetScroll + dy * 1.4, 0, MAX_SCROLL);
      if (scrubber) scrubber.value = String(Math.round(targetScroll));
    }, { passive: true });

    shell.addEventListener('mousemove', (e) => {
      const rect = shell.getBoundingClientRect();
      const norm = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      targetParallax = norm * 85;
    });
    shell.addEventListener('mouseleave', () => { targetParallax = 0; });

    scrubber?.addEventListener('input', () => {
      phase = 'circle';
      targetScroll = Number(scrubber.value);
    });
    btnCircle?.addEventListener('click', () => {
      phase = 'circle';
      targetScroll = 0;
      if (scrubber) scrubber.value = '0';
    });
    btnArc?.addEventListener('click', () => {
      phase = 'circle';
      targetScroll = 900;
      if (scrubber) scrubber.value = '900';
    });
    btnReplay?.addEventListener('click', startIntro);

    function tick() {
      smoothScroll += (targetScroll - smoothScroll) * 0.1;
      smoothParallax += (targetParallax - smoothParallax) * 0.08;

      const morph = clamp(smoothScroll / 600, 0, 1);
      const scrollProgress = clamp((smoothScroll - 600) / (MAX_SCROLL - 600), 0, 1);

      if (introCopy) {
        const showIntro = phase === 'circle' && morph < 0.5;
        introCopy.style.opacity = showIntro ? String(Math.max(0, 1 - morph * 2)) : (phase === 'line' ? '0.6' : '0');
      }
      if (arcCopy) {
        const arcVis = clamp((morph - 0.72) / 0.28, 0, 1);
        arcCopy.style.opacity = String(arcVis);
        arcCopy.style.transform = `translate(-50%, ${((1 - arcVis) * 16).toFixed(1)}px)`;
      }

      const isMobile = width < 768;
      const minDim = Math.min(width, height);
      const circleR = Math.min(minDim * 0.34, 240);
      const baseR = Math.min(width, height * 1.45);
      const arcR = baseR * (isMobile ? 1.35 : 1.05);
      const arcApexY = height * (isMobile ? 0.36 : 0.26);
      const arcCenterY = arcApexY + arcR - height * 0.5;
      const spread = isMobile ? 96 : 126;
      const startAng = -90 - spread / 2;
      const step = TOTAL > 1 ? spread / (TOTAL - 1) : 0;
      const boundedRot = -scrollProgress * spread * 0.78;

      cards.forEach((card, i) => {
        let tgt;
        if (phase === 'scatter') {
          tgt = scatterPos[i];
        } else if (phase === 'line') {
          const sp = isMobile ? 42 : 62;
          tgt = { x: i * sp - (TOTAL * sp) / 2, y: 0, r: 0, s: 1, o: 1 };
        } else {
          const cAng = (i / TOTAL) * 360;
          const cRad = (cAng * Math.PI) / 180;
          const cPos = { x: Math.cos(cRad) * circleR, y: Math.sin(cRad) * circleR, r: cAng + 90 };

          const aAng = startAng + i * step + boundedRot;
          const aRad = (aAng * Math.PI) / 180;
          const aPos = {
            x: Math.cos(aRad) * arcR + smoothParallax,
            y: Math.sin(aRad) * arcR + arcCenterY,
            r: aAng + 90,
            s: isMobile ? 1.35 : 1.72
          };

          tgt = {
            x: lerp(cPos.x, aPos.x, morph),
            y: lerp(cPos.y, aPos.y, morph),
            r: lerp(cPos.r, aPos.r, morph),
            s: lerp(1, aPos.s, morph),
            o: 1
          };
        }

        const cur = currentPos[i];
        cur.x += (tgt.x - cur.x) * 0.14;
        cur.y += (tgt.y - cur.y) * 0.14;
        cur.r += (tgt.r - cur.r) * 0.14;
        cur.s += (tgt.s - cur.s) * 0.14;
        cur.o += (tgt.o - cur.o) * 0.16;

        card.style.opacity = cur.o.toFixed(3);
        card.style.transform = `translate3d(${cur.x.toFixed(1)}px, ${cur.y.toFixed(1)}px, 0) rotate(${cur.r.toFixed(1)}deg) scale(${cur.s.toFixed(3)})`;
      });

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  /* ---------- Bootstrap ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    injectShell();
    bindGlobalCardDelegation();

    const page = document.body.dataset.page || '';
    if (page === 'home') initHomePage();
    if (page === 'catalog') initCatalogPage();
    if (page === 'product') initProductDetailPage();
    if (page === 'wishlist') initWishlistPage();
    if (page === 'cart') initCartPage();
    if (page === 'checkout') initCheckoutPage();
    if (page === 'login') { initLoginScrollComic(); initAuthPage('login'); }
    if (page === 'register') initAuthPage('register');
    if (page === 'profile' || page === 'user') initProfilePage();
    if (page === 'orders') initOrdersPage();
    if (page === 'tracking') initTrackingPage();
    if (page === 'admin') initAdminPage();
    if (page === 'contact') initContactPage();

    initScrollReveal();
  });
})();
