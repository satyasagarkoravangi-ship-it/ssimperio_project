/* ==========================================================================
   SS IMPERIO — THE ART OF ROYAL FASHION
   Complete Structured Product Catalogue & Trending Collections
   ========================================================================== */

(function (global) {
  'use strict';

  const CATEGORY_GROUPS = [
  {
    "group": "men",
    "label": "Trending Men's Collection",
    "items": [
      {
        "key": "men:All",
        "label": "All Men",
        "gender": "men",
        "category": "All"
      },
      {
        "key": "men:Oversized T-shirts",
        "label": "Oversized T-shirts",
        "gender": "men",
        "category": "Oversized T-shirts"
      },
      {
        "key": "men:Premium T-shirts",
        "label": "Premium T-shirts",
        "gender": "men",
        "category": "Premium T-shirts"
      },
      {
        "key": "men:Polo T-shirts",
        "label": "Polo T-shirts",
        "gender": "men",
        "category": "Polo T-shirts"
      },
      {
        "key": "men:Casual Shirts",
        "label": "Casual Shirts",
        "gender": "men",
        "category": "Casual Shirts"
      },
      {
        "key": "men:Linen Shirts",
        "label": "Linen Shirts",
        "gender": "men",
        "category": "Linen Shirts"
      },
      {
        "key": "men:Formal Shirts",
        "label": "Formal Shirts",
        "gender": "men",
        "category": "Formal Shirts"
      },
      {
        "key": "men:Baggy Jeans",
        "label": "Baggy Jeans",
        "gender": "men",
        "category": "Baggy Jeans"
      },
      {
        "key": "men:Slim Fit Jeans",
        "label": "Slim Fit Jeans",
        "gender": "men",
        "category": "Slim Fit Jeans"
      },
      {
        "key": "men:Cargo Pants",
        "label": "Cargo Pants",
        "gender": "men",
        "category": "Cargo Pants"
      },
      {
        "key": "men:Formal Trousers",
        "label": "Formal Trousers",
        "gender": "men",
        "category": "Formal Trousers"
      },
      {
        "key": "men:Hoodies",
        "label": "Hoodies",
        "gender": "men",
        "category": "Hoodies"
      },
      {
        "key": "men:Sweatshirts",
        "label": "Sweatshirts",
        "gender": "men",
        "category": "Sweatshirts"
      },
      {
        "key": "men:Blazers",
        "label": "Blazers",
        "gender": "men",
        "category": "Blazers"
      },
      {
        "key": "men:Jackets",
        "label": "Jackets",
        "gender": "men",
        "category": "Jackets"
      },
      {
        "key": "men:Co-ord Sets",
        "label": "Co-ord Sets",
        "gender": "men",
        "category": "Co-ord Sets"
      },
      {
        "key": "men:Ethnic Wear",
        "label": "Ethnic Wear",
        "gender": "men",
        "category": "Ethnic Wear"
      }
    ]
  },
  {
    "group": "women",
    "label": "Trending Women's Collection",
    "items": [
      {
        "key": "women:All",
        "label": "All Women",
        "gender": "women",
        "category": "All"
      },
      {
        "key": "women:Western Dresses",
        "label": "Western Dresses",
        "gender": "women",
        "category": "Western Dresses"
      },
      {
        "key": "women:Crop Tops",
        "label": "Crop Tops",
        "gender": "women",
        "category": "Crop Tops"
      },
      {
        "key": "women:Premium Tops",
        "label": "Premium Tops",
        "gender": "women",
        "category": "Premium Tops"
      },
      {
        "key": "women:Oversized T-shirts",
        "label": "Oversized T-shirts",
        "gender": "women",
        "category": "Oversized T-shirts"
      },
      {
        "key": "women:Casual Shirts",
        "label": "Casual Shirts",
        "gender": "women",
        "category": "Casual Shirts"
      },
      {
        "key": "women:Wide-Leg Jeans",
        "label": "Wide-Leg Jeans",
        "gender": "women",
        "category": "Wide-Leg Jeans"
      },
      {
        "key": "women:Baggy Jeans",
        "label": "Baggy Jeans",
        "gender": "women",
        "category": "Baggy Jeans"
      },
      {
        "key": "women:Trousers",
        "label": "Trousers",
        "gender": "women",
        "category": "Trousers"
      },
      {
        "key": "women:Co-ord Sets",
        "label": "Co-ord Sets",
        "gender": "women",
        "category": "Co-ord Sets"
      },
      {
        "key": "women:Ethnic Wear",
        "label": "Ethnic Wear",
        "gender": "women",
        "category": "Ethnic Wear"
      },
      {
        "key": "women:Kurtis",
        "label": "Kurtis",
        "gender": "women",
        "category": "Kurtis"
      },
      {
        "key": "women:Party Wear",
        "label": "Party Wear",
        "gender": "women",
        "category": "Party Wear"
      },
      {
        "key": "women:Casual Dresses",
        "label": "Casual Dresses",
        "gender": "women",
        "category": "Casual Dresses"
      },
      {
        "key": "women:Hoodies",
        "label": "Hoodies",
        "gender": "women",
        "category": "Hoodies"
      },
      {
        "key": "women:Premium Collections",
        "label": "Premium Collections",
        "gender": "women",
        "category": "Premium Collections"
      }
    ]
  },
  {
    "group": "trending-collections",
    "label": "Trending Collections",
    "items": [
      {
        "key": "exclusive:new-arrivals",
        "label": "New Arrivals",
        "exclusive": "new-arrivals"
      },
      {
        "key": "exclusive:best-sellers",
        "label": "Best Sellers",
        "exclusive": "best-sellers"
      },
      {
        "key": "exclusive:trending",
        "label": "Trending Now",
        "exclusive": "trending"
      },
      {
        "key": "exclusive:most-popular",
        "label": "Most Popular",
        "exclusive": "most-popular"
      },
      {
        "key": "exclusive:premium",
        "label": "Premium Collection",
        "exclusive": "premium"
      },
      {
        "key": "exclusive:festive",
        "label": "Festive Collection",
        "exclusive": "festive"
      },
      {
        "key": "exclusive:summer",
        "label": "Summer Collection",
        "exclusive": "summer"
      },
      {
        "key": "exclusive:winter",
        "label": "Winter Collection",
        "exclusive": "winter"
      },
      {
        "key": "exclusive:limited-edition",
        "label": "Limited Edition",
        "exclusive": "limited-edition"
      },
      {
        "key": "exclusive:under-499",
        "label": "Under ₹499",
        "exclusive": "under-499"
      },
      {
        "key": "exclusive:under-999",
        "label": "Under ₹999",
        "exclusive": "under-999"
      }
    ]
  },
  {
    "group": "accessories-more",
    "label": "Accessories, Kids & Lifestyle",
    "items": [
      {
        "key": "accessories:All",
        "label": "All Accessories",
        "gender": "accessories",
        "category": "All"
      },
      {
        "key": "accessories:Watches",
        "label": "Watches",
        "gender": "accessories",
        "category": "Watches"
      },
      {
        "key": "accessories:Shoes",
        "label": "Shoes",
        "gender": "accessories",
        "category": "Shoes"
      },
      {
        "key": "accessories:Sneakers",
        "label": "Sneakers",
        "gender": "accessories",
        "category": "Sneakers"
      },
      {
        "key": "accessories:Handbags",
        "label": "Handbags",
        "gender": "accessories",
        "category": "Handbags"
      },
      {
        "key": "accessories:Sunglasses",
        "label": "Sunglasses",
        "gender": "accessories",
        "category": "Sunglasses"
      },
      {
        "key": "accessories:Wallets",
        "label": "Wallets & Belts",
        "gender": "accessories",
        "category": "Wallets & Belts"
      },
      {
        "key": "accessories:Jewellery",
        "label": "Jewellery",
        "gender": "accessories",
        "category": "Jewellery"
      },
      {
        "key": "women:Sarees",
        "label": "Royal Sarees",
        "gender": "women",
        "category": "Sarees"
      },
      {
        "key": "kids:All",
        "label": "Kids Wear",
        "gender": "kids",
        "category": "All"
      },
      {
        "key": "home-needs:All",
        "label": "Home Needs",
        "gender": "home-needs",
        "category": "All"
      },
      {
        "key": "beauty:All",
        "label": "Beauty Products",
        "gender": "beauty",
        "category": "All"
      }
    ]
  }
];

  const COLLECTION_INFO = {
  "all": {
    "title": "All Royal Collections",
    "subtitle": "Curated modern luxury, royal ethnic wear, sarees, and kids fashion at honest Indian prices."
  },
  "new-arrivals": {
    "title": "New Arrivals",
    "subtitle": "Fresh off the SS IMPERIO atelier table — seasonal luxury unveiled."
  },
  "trending": {
    "title": "Trending Collections",
    "subtitle": "The most coveted silhouettes embraced by modern tastemakers."
  },
  "best-sellers": {
    "title": "Best Sellers",
    "subtitle": "Signature patron favorites praised for tailoring, fabric, and value."
  },
  "premium": {
    "title": "Premium Collections",
    "subtitle": "Couture-inspired blazers, silk sarees, sherwanis, and palace-grade craftsmanship."
  },
  "royal": {
    "title": "Royal Collection",
    "subtitle": "Regal velvet, Banarasi sarees, Sherwanis, Bandhgalas, and zari-work pieces."
  },
  "sarees": {
    "title": "Royal Saree Atelier",
    "subtitle": "Handwoven-inspired Banarasi silk, Kanjeevaram tissue, and modern organza sarees."
  },
  "old-money": {
    "title": "Old Money Collection",
    "subtitle": "Quiet luxury tailoring in ivory, champagne, and timeless neutral weaves."
  },
  "streetwear": {
    "title": "Streetwear Collection",
    "subtitle": "Heavyweight fleece, Supima tees, and sharp urban silhouettes with gold crest polish."
  },
  "imperial-elite": {
    "title": "Imperial Elite Collection",
    "subtitle": "Signature limited-edition tailoring crafted for grand occasions."
  },
  "limited-edition": {
    "title": "Limited Edition Collection",
    "subtitle": "Rare palace-atelier creations produced in numbered runs."
  },
  "watches": {
    "title": "Luxury Watches",
    "subtitle": "Gold chronographs and heritage leather dress timepieces."
  },
  "shoes": {
    "title": "Royal Shoes & Footwear",
    "subtitle": "Velvet loafers, zari-embroidered mojaris, and champagne evening heels."
  },
  "home-needs": {
    "title": "Royal Home Needs",
    "subtitle": "Palace oud candles, reed diffusers, and velvet-silk home accents."
  },
  "beauty": {
    "title": "SS Imperio Beauty",
    "subtitle": "Royal Oud fragrances, velvet matte lip couture, and 24K saffron elixirs."
  },
  "accessories": {
    "title": "Luxury Accessories",
    "subtitle": "Watches, handbags, wallets, royal footwear, sneakers, belts & eyewear."
  },
  "most-popular": {
    "title": "Most Popular",
    "subtitle": "Highest-rated and most sought-after SS IMPERIO designs."
  },
  "festive": {
    "title": "Festive Collection",
    "subtitle": "Royal ethnic wear, sarees, kurtis, and evening tailoring for grand celebrations."
  },
  "summer": {
    "title": "Summer Collection",
    "subtitle": "European flax linen, Supima cotton tees, crop tops, and breezy dresses."
  },
  "winter": {
    "title": "Winter Collection",
    "subtitle": "Heavyweight fleece hoodies, brushed sweatshirts, blazers, and jackets."
  },
  "under-499": {
    "title": "Luxury Under ₹499",
    "subtitle": "Elevated everyday Supima tees, crop tops, and essentials at ₹499 and under."
  },
  "under-999": {
    "title": "Affordable Luxury Under ₹999",
    "subtitle": "Curated shirts, kurtis, beauty, home fragrance, and streetwear under ₹999."
  }
};

  const PRODUCTS = [
  {
    "id": "m-nawab-sherwani",
    "name": "Nawab Zardozi Royal Sherwani",
    "gender": "men",
    "category": "Ethnic Wear",
    "price": 2799,
    "originalPrice": 3499,
    "rating": 5,
    "reviews": 198,
    "popularityScore": 99,
    "salesCount": 420,
    "releaseOrder": 31,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Ivory & Antique Gold",
        "family": "Ivory",
        "hex": "#F8F5EF"
      },
      {
        "name": "Champagne",
        "family": "Champagne",
        "hex": "#E8DCC5"
      }
    ],
    "brand": "Imperio Heritage",
    "image": "assets/images/men/sherwani-ivory.jpg",
    "gallery": [
      "assets/images/men/sherwani-ivory.jpg",
      "assets/images/men/blazer-velvet.jpg"
    ],
    "collections": [
      "royal",
      "imperial-elite",
      "most-popular",
      "festive"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": true,
    "stock": 15,
    "fabric": "Raw Silk Blend with Hand-Inspired Zardozi Work",
    "description": "Majestic ivory achkan sherwani detailed with heritage gold collar and cuff embroidery, paired with tailored churidar trousers."
  },
  {
    "id": "m-jodhpuri-bandhgala",
    "name": "Jodhpuri Velvet Royal Bandhgala",
    "gender": "men",
    "category": "Suits",
    "price": 2399,
    "originalPrice": 2999,
    "rating": 4.9,
    "reviews": 175,
    "popularityScore": 97,
    "salesCount": 495,
    "releaseOrder": 30,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Deep Maroon",
        "family": "Maroon",
        "hex": "#3B0715"
      },
      {
        "name": "Charcoal Black",
        "family": "Black",
        "hex": "#171717"
      }
    ],
    "brand": "Imperio Privé",
    "image": "assets/images/men/bandhgala-maroon.jpg",
    "gallery": [
      "assets/images/men/bandhgala-maroon.jpg",
      "assets/images/men/blazer-velvet.jpg"
    ],
    "collections": [
      "royal",
      "imperial-elite",
      "most-popular",
      "winter"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": true,
    "stock": 22,
    "fabric": "Plush Royal Velvet & Silk Pocket Square",
    "description": "Regal mandarin-collar Jodhpuri Bandhgala jacket in deep royal maroon velvet accented by brushed metallic gold crest buttons."
  },
  {
    "id": "m-maharaja-blazer",
    "name": "Maharaja Structured Velvet Blazer",
    "gender": "men",
    "category": "Blazers",
    "price": 2499,
    "originalPrice": 2999,
    "rating": 5,
    "reviews": 276,
    "popularityScore": 98,
    "salesCount": 615,
    "releaseOrder": 23,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Charcoal Black",
        "family": "Black",
        "hex": "#171717"
      },
      {
        "name": "Deep Maroon",
        "family": "Maroon",
        "hex": "#3B0715"
      }
    ],
    "brand": "Imperio Urban",
    "image": "assets/images/men/blazer-velvet.jpg",
    "gallery": [
      "assets/images/men/blazer-velvet.jpg",
      "assets/images/men/blazer-velvet.jpg"
    ],
    "collections": [
      "royal",
      "imperial-elite",
      "most-popular",
      "festive",
      "winter"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": true,
    "stock": 29,
    "fabric": "Plush Micro-Velvet with Satin Lining",
    "description": "Signature SS IMPERIO evening blazer sculpted with peak lapels, gold-trimmed inner piping, and regal evening poise."
  },
  {
    "id": "m-monarch-blazer",
    "name": "Monarch Tailored Evening Blazer",
    "gender": "men",
    "category": "Blazers",
    "price": 2199,
    "originalPrice": 2699,
    "rating": 4.8,
    "reviews": 109,
    "popularityScore": 87,
    "salesCount": 290,
    "releaseOrder": 13,
    "sizes": [
      "XS",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Charcoal Black",
        "family": "Black",
        "hex": "#171717"
      },
      {
        "name": "Charcoal",
        "family": "Charcoal",
        "hex": "#2B2B2B"
      }
    ],
    "brand": "SS Imperio Atelier",
    "image": "assets/images/men/blazer-velvet.jpg",
    "gallery": [
      "assets/images/men/blazer-velvet.jpg",
      "assets/images/men/blazer-velvet.jpg"
    ],
    "collections": [
      "old-money",
      "royal",
      "festive",
      "winter"
    ],
    "isNewArrival": false,
    "isTrending": false,
    "isBestSeller": false,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": true,
    "stock": 8,
    "fabric": "Textured Wool-Touch Suiting",
    "description": "Clean single-breasted tailoring engineered for effortless layering over silk shirts or fine knit turtlenecks."
  },
  {
    "id": "m-aurelius-tee",
    "name": "Aurelius Supima Crew Tee",
    "gender": "men",
    "category": "Premium T-shirts",
    "price": 499,
    "originalPrice": 699,
    "rating": 4.9,
    "reviews": 184,
    "popularityScore": 96,
    "salesCount": 640,
    "releaseOrder": 21,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Charcoal Black",
        "family": "Black",
        "hex": "#171717"
      },
      {
        "name": "Deep Maroon",
        "family": "Maroon",
        "hex": "#3B0715"
      },
      {
        "name": "Ivory White",
        "family": "Ivory",
        "hex": "#F8F5EF"
      }
    ],
    "brand": "Imperio Heritage",
    "image": "assets/images/men/tshirt-black.jpg",
    "gallery": [
      "assets/images/men/tshirt-black.jpg",
      "assets/images/men/blazer-velvet.jpg"
    ],
    "collections": [
      "streetwear",
      "old-money",
      "most-popular",
      "summer"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": false,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 15,
    "fabric": "220 GSM Combed Supima Cotton",
    "description": "Cut from long-staple Supima cotton with subtle antique-gold crest embroidery on the chest. Tailored for crisp everyday refinement."
  },
  {
    "id": "m-sovereign-tee",
    "name": "Sovereign Crest Essential Tee",
    "gender": "men",
    "category": "Premium T-shirts",
    "price": 599,
    "originalPrice": 749,
    "rating": 4.7,
    "reviews": 92,
    "popularityScore": 84,
    "salesCount": 310,
    "releaseOrder": 15,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Charcoal Black",
        "family": "Black",
        "hex": "#171717"
      },
      {
        "name": "Charcoal",
        "family": "Charcoal",
        "hex": "#2B2B2B"
      }
    ],
    "brand": "Imperio Privé",
    "image": "assets/images/men/tshirt-black.jpg",
    "gallery": [
      "assets/images/men/tshirt-black.jpg",
      "assets/images/men/blazer-velvet.jpg"
    ],
    "collections": [
      "streetwear",
      "summer"
    ],
    "isNewArrival": false,
    "isTrending": true,
    "isBestSeller": false,
    "isPremiumCollection": false,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 22,
    "fabric": "240 GSM Mercerized Cotton Jersey",
    "description": "Structured shoulder drape with a breathable mercerized finish, blending modern streetwear weight with understated luxury."
  },
  {
    "id": "m-regent-polo",
    "name": "Regent Piqué Knit Polo",
    "gender": "men",
    "category": "Polo T-shirts",
    "price": 649,
    "originalPrice": 799,
    "rating": 4.8,
    "reviews": 147,
    "popularityScore": 89,
    "salesCount": 480,
    "releaseOrder": 18,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Charcoal Black",
        "family": "Black",
        "hex": "#171717"
      },
      {
        "name": "Champagne",
        "family": "Champagne",
        "hex": "#E8DCC5"
      },
      {
        "name": "Deep Maroon",
        "family": "Maroon",
        "hex": "#3B0715"
      }
    ],
    "brand": "Imperio Urban",
    "image": "assets/images/men/tshirt-black.jpg",
    "gallery": [
      "assets/images/men/tshirt-black.jpg",
      "assets/images/men/blazer-velvet.jpg"
    ],
    "collections": [
      "old-money",
      "imperial-elite",
      "summer"
    ],
    "isNewArrival": true,
    "isTrending": false,
    "isBestSeller": true,
    "isPremiumCollection": false,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": true,
    "stock": 29,
    "fabric": "Breathable Honeycomb Cotton Piqué",
    "description": "A refined Old Money knit silhouette finished with a structured collar and mother-of-pearl style tonal buttons."
  },
  {
    "id": "m-crown-polo",
    "name": "Crown Heritage Collar Polo",
    "gender": "men",
    "category": "Polo T-shirts",
    "price": 549,
    "originalPrice": 699,
    "rating": 4.6,
    "reviews": 76,
    "popularityScore": 79,
    "salesCount": 245,
    "releaseOrder": 11,
    "sizes": [
      "XS",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Ivory White",
        "family": "Ivory",
        "hex": "#F8F5EF"
      },
      {
        "name": "Charcoal",
        "family": "Charcoal",
        "hex": "#2B2B2B"
      }
    ],
    "brand": "SS Imperio Atelier",
    "image": "assets/images/men/shirt-ivory.jpg",
    "gallery": [
      "assets/images/men/shirt-ivory.jpg",
      "assets/images/men/blazer-velvet.jpg"
    ],
    "collections": [
      "old-money",
      "summer"
    ],
    "isNewArrival": false,
    "isTrending": true,
    "isBestSeller": false,
    "isPremiumCollection": false,
    "isRoyalExclusive": false,
    "isDeal": false,
    "isLimitedEdition": false,
    "stock": 8,
    "fabric": "100% Giza Cotton Blend",
    "description": "Tailored smart-casual polo engineered for effortless transitions from daytime clubhouses to evening lounges."
  },
  {
    "id": "m-verona-casual-shirt",
    "name": "Verona Ivory Linen Casual Shirt",
    "gender": "men",
    "category": "Casual Shirts",
    "price": 899,
    "originalPrice": 1199,
    "rating": 4.9,
    "reviews": 210,
    "popularityScore": 95,
    "salesCount": 590,
    "releaseOrder": 20,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Ivory White",
        "family": "Ivory",
        "hex": "#F8F5EF"
      },
      {
        "name": "Champagne",
        "family": "Champagne",
        "hex": "#E8DCC5"
      }
    ],
    "brand": "Imperio Heritage",
    "image": "assets/images/men/shirt-ivory.jpg",
    "gallery": [
      "assets/images/men/shirt-ivory.jpg",
      "assets/images/men/blazer-velvet.jpg"
    ],
    "collections": [
      "old-money",
      "most-popular",
      "summer"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": false,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 15,
    "fabric": "European Flax Linen & Cotton Weave",
    "description": "Airy ivory linen-cotton shirt with rolled cuff detailing and a relaxed aristocratic drape designed for warm Indian evenings."
  },
  {
    "id": "m-imperio-oxford-shirt",
    "name": "Imperio Royal Oxford Shirt",
    "gender": "men",
    "category": "Casual Shirts",
    "price": 999,
    "originalPrice": 1299,
    "rating": 4.8,
    "reviews": 164,
    "popularityScore": 88,
    "salesCount": 410,
    "releaseOrder": 14,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Ivory White",
        "family": "Ivory",
        "hex": "#F8F5EF"
      },
      {
        "name": "Charcoal Black",
        "family": "Black",
        "hex": "#171717"
      },
      {
        "name": "Champagne",
        "family": "Champagne",
        "hex": "#E8DCC5"
      }
    ],
    "brand": "Imperio Privé",
    "image": "assets/images/men/shirt-ivory.jpg",
    "gallery": [
      "assets/images/men/shirt-ivory.jpg",
      "assets/images/men/blazer-velvet.jpg"
    ],
    "collections": [
      "royal",
      "imperial-elite",
      "summer"
    ],
    "isNewArrival": false,
    "isTrending": false,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": true,
    "stock": 22,
    "fabric": "Two-Ply Crisp Egyptian Oxford Cotton",
    "description": "Crisp spread collar, French-seam tailoring, and lustrous finish built for smart-casual evenings, boardrooms, and royal receptions."
  },
  {
    "id": "m-obsidian-jeans",
    "name": "Obsidian Slim Tapered Jeans",
    "gender": "men",
    "category": "Slim Fit Jeans",
    "price": 1099,
    "originalPrice": 1399,
    "rating": 4.7,
    "reviews": 118,
    "popularityScore": 86,
    "salesCount": 355,
    "releaseOrder": 17,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Charcoal",
        "family": "Charcoal",
        "hex": "#2B2B2B"
      },
      {
        "name": "Charcoal Black",
        "family": "Black",
        "hex": "#171717"
      }
    ],
    "brand": "Imperio Urban",
    "image": "assets/images/men/trousers-pleated.jpg",
    "gallery": [
      "assets/images/men/trousers-pleated.jpg",
      "assets/images/men/blazer-velvet.jpg"
    ],
    "collections": [
      "streetwear"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": false,
    "isPremiumCollection": false,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 29,
    "fabric": "12 oz Stretch Selvedge Cotton Denim",
    "description": "Clean dark-wash tapered denim with antique-gold hardware rivets and comfort stretch for all-day movement."
  },
  {
    "id": "m-regal-indigo-jeans",
    "name": "Regal Indigo Heritage Denim",
    "gender": "men",
    "category": "Jeans",
    "price": 1199,
    "originalPrice": 1499,
    "rating": 4.6,
    "reviews": 84,
    "popularityScore": 78,
    "salesCount": 230,
    "releaseOrder": 10,
    "sizes": [
      "XS",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Indigo Charcoal",
        "family": "Indigo",
        "hex": "#232834"
      },
      {
        "name": "Charcoal Black",
        "family": "Black",
        "hex": "#171717"
      }
    ],
    "brand": "SS Imperio Atelier",
    "image": "assets/images/men/trousers-pleated.jpg",
    "gallery": [
      "assets/images/men/trousers-pleated.jpg",
      "assets/images/men/blazer-velvet.jpg"
    ],
    "collections": [
      "old-money",
      "streetwear"
    ],
    "isNewArrival": false,
    "isTrending": false,
    "isBestSeller": false,
    "isPremiumCollection": false,
    "isRoyalExclusive": false,
    "isDeal": false,
    "isLimitedEdition": false,
    "stock": 8,
    "fabric": "12.5 oz Ring-Spun Indigo Denim",
    "description": "Clean tailored silhouette with understated tonal stitching and gold-accented waist hardware."
  },
  {
    "id": "m-belvedere-trousers",
    "name": "Belvedere Double-Pleated Trousers",
    "gender": "men",
    "category": "Formal Trousers",
    "price": 1149,
    "originalPrice": 1399,
    "rating": 4.9,
    "reviews": 195,
    "popularityScore": 93,
    "salesCount": 520,
    "releaseOrder": 19,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Warm Charcoal",
        "family": "Charcoal",
        "hex": "#4B463F"
      },
      {
        "name": "Charcoal Black",
        "family": "Black",
        "hex": "#171717"
      },
      {
        "name": "Champagne",
        "family": "Champagne",
        "hex": "#E8DCC5"
      }
    ],
    "brand": "Imperio Heritage",
    "image": "assets/images/men/trousers-pleated.jpg",
    "gallery": [
      "assets/images/men/trousers-pleated.jpg",
      "assets/images/men/blazer-velvet.jpg"
    ],
    "collections": [
      "old-money",
      "imperial-elite"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": true,
    "stock": 15,
    "fabric": "Italian-Inspired Twill Suiting Blend",
    "description": "Architectural double pleats with a sharp central crease and tailored ankle taper—quintessential Old Money elegance."
  },
  {
    "id": "m-noir-hoodie",
    "name": "Noir Crest Heavyweight Hoodie",
    "gender": "men",
    "category": "Hoodies",
    "price": 1199,
    "originalPrice": 1499,
    "rating": 4.9,
    "reviews": 232,
    "popularityScore": 97,
    "salesCount": 685,
    "releaseOrder": 22,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Charcoal Black",
        "family": "Black",
        "hex": "#171717"
      },
      {
        "name": "Charcoal",
        "family": "Charcoal",
        "hex": "#2B2B2B"
      },
      {
        "name": "Deep Maroon",
        "family": "Maroon",
        "hex": "#3B0715"
      }
    ],
    "brand": "Imperio Privé",
    "image": "assets/images/men/hoodie-noir.jpg",
    "gallery": [
      "assets/images/men/hoodie-noir.jpg",
      "assets/images/men/blazer-velvet.jpg"
    ],
    "collections": [
      "streetwear",
      "imperial-elite",
      "most-popular",
      "winter"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": false,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 22,
    "fabric": "400 GSM French Terry Loopback Fleece",
    "description": "Plush heavyweight loopback fleece elevated by a brushed metallic gold shield crest and structured double-lined hood."
  },
  {
    "id": "w-banarasi-maroon-saree",
    "name": "Rani Banarasi Gold-Zari Silk Saree",
    "gender": "women",
    "category": "Sarees",
    "price": 1899,
    "originalPrice": 2499,
    "rating": 5,
    "reviews": 312,
    "popularityScore": 100,
    "salesCount": 780,
    "releaseOrder": 32,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Deep Maroon & Gold",
        "family": "Maroon",
        "hex": "#3B0715"
      },
      {
        "name": "Champagne",
        "family": "Champagne",
        "hex": "#E8DCC5"
      }
    ],
    "brand": "Imperio Urban",
    "image": "assets/images/sarees/saree-royal-maroon.jpg",
    "gallery": [
      "assets/images/sarees/saree-royal-maroon.jpg",
      "assets/images/women/ethnic-anarkali.jpg"
    ],
    "collections": [
      "royal",
      "imperial-elite",
      "sarees",
      "most-popular",
      "festive"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 29,
    "fabric": "Katan Banarasi Silk Blend with Unstitched Blouse Piece",
    "description": "Heirloom-inspired deep maroon Banarasi saree woven with rich antique-gold zari floral motifs and grand bridal pallu."
  },
  {
    "id": "w-kanjeevaram-ivory-saree",
    "name": "Maharani Ivory Kanjeevaram Tissue Saree",
    "gender": "women",
    "category": "Sarees",
    "price": 2199,
    "originalPrice": 2799,
    "rating": 4.9,
    "reviews": 224,
    "popularityScore": 96,
    "salesCount": 540,
    "releaseOrder": 30,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Ivory & Champagne Gold",
        "family": "Ivory",
        "hex": "#F8F5EF"
      },
      {
        "name": "Champagne",
        "family": "Champagne",
        "hex": "#E8DCC5"
      }
    ],
    "brand": "SS Imperio Atelier",
    "image": "assets/images/sarees/saree-ivory-gold.jpg",
    "gallery": [
      "assets/images/sarees/saree-ivory-gold.jpg",
      "assets/images/women/ethnic-anarkali.jpg"
    ],
    "collections": [
      "royal",
      "old-money",
      "sarees",
      "most-popular",
      "festive"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": true,
    "stock": 8,
    "fabric": "Luminous Tissue Silk with Zari Temple Border",
    "description": "Ethereal ivory-gold tissue drape shimmering softly under evening lights, complete with woven gold border and matching blouse fabric."
  },
  {
    "id": "w-organza-noir-saree",
    "name": "Noor Midnight Organza Sequin Saree",
    "gender": "women",
    "category": "Sarees",
    "price": 1699,
    "originalPrice": 2199,
    "rating": 4.8,
    "reviews": 168,
    "popularityScore": 93,
    "salesCount": 410,
    "releaseOrder": 29,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Charcoal Black",
        "family": "Black",
        "hex": "#171717"
      },
      {
        "name": "Deep Maroon",
        "family": "Maroon",
        "hex": "#3B0715"
      }
    ],
    "brand": "Imperio Heritage",
    "image": "assets/images/sarees/saree-black-organza.jpg",
    "gallery": [
      "assets/images/sarees/saree-black-organza.jpg",
      "assets/images/women/ethnic-anarkali.jpg"
    ],
    "collections": [
      "imperial-elite",
      "royal",
      "sarees",
      "festive"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": false,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 15,
    "fabric": "Featherlight Silk Organza & Scalloped Gold Border",
    "description": "Contemporary cocktail saree in sheer obsidian organza framed by delicate metallic gold sequin scallops."
  },
  {
    "id": "w-royal-maroon-lehenga",
    "name": "Rajkumari Zardozi Maroon Lehenga Choli",
    "gender": "women",
    "category": "Ethnic Wear",
    "price": 2499,
    "originalPrice": 3199,
    "rating": 5,
    "reviews": 256,
    "popularityScore": 98,
    "salesCount": 590,
    "releaseOrder": 28,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Deep Maroon",
        "family": "Maroon",
        "hex": "#3B0715"
      },
      {
        "name": "Champagne",
        "family": "Champagne",
        "hex": "#E8DCC5"
      }
    ],
    "brand": "Imperio Privé",
    "image": "assets/images/women/lehenga-maroon.jpg",
    "gallery": [
      "assets/images/women/lehenga-maroon.jpg",
      "assets/images/products/royal-imperial.jpg"
    ],
    "collections": [
      "royal",
      "imperial-elite",
      "most-popular",
      "festive"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 22,
    "fabric": "Velvet-Touch Silk & Embroidered Organza Dupatta",
    "description": "Palace-grade royal maroon lehenga skirt enriched with heritage gold motifs, sculpted choli, and bordered net dupatta."
  },
  {
    "id": "w-begum-anarkali",
    "name": "Begum Zari-Border Anarkali Set",
    "gender": "women",
    "category": "Ethnic Wear",
    "price": 1499,
    "originalPrice": 1899,
    "rating": 5,
    "reviews": 288,
    "popularityScore": 97,
    "salesCount": 710,
    "releaseOrder": 22,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Ivory White",
        "family": "Ivory",
        "hex": "#F8F5EF"
      },
      {
        "name": "Deep Maroon",
        "family": "Maroon",
        "hex": "#3B0715"
      }
    ],
    "brand": "Imperio Urban",
    "image": "assets/images/women/ethnic-anarkali.jpg",
    "gallery": [
      "assets/images/women/ethnic-anarkali.jpg",
      "assets/images/products/royal-imperial.jpg"
    ],
    "collections": [
      "royal",
      "imperial-elite",
      "most-popular",
      "festive"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": true,
    "stock": 29,
    "fabric": "Chanderi Silk Blend & Organza Dupatta",
    "description": "Regal ivory Anarkali kurta bordered with intricate antique-gold zari embroidery and paired with a sheer organza drape."
  },
  {
    "id": "w-noor-kaftan-ethnic",
    "name": "Noor Royal Gold-Trimmed Kaftan",
    "gender": "women",
    "category": "Ethnic Wear",
    "price": 2199,
    "originalPrice": 2699,
    "rating": 4.9,
    "reviews": 152,
    "popularityScore": 91,
    "salesCount": 340,
    "releaseOrder": 17,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Ivory White",
        "family": "Ivory",
        "hex": "#F8F5EF"
      },
      {
        "name": "Champagne",
        "family": "Champagne",
        "hex": "#E8DCC5"
      }
    ],
    "brand": "SS Imperio Atelier",
    "image": "assets/images/products/royal-imperial.jpg",
    "gallery": [
      "assets/images/products/royal-imperial.jpg",
      "assets/images/hero.jpg"
    ],
    "collections": [
      "royal",
      "imperial-elite",
      "festive"
    ],
    "isNewArrival": true,
    "isTrending": false,
    "isBestSeller": false,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 8,
    "fabric": "Fluid Silk-Crepe with Metallic Threadwork",
    "description": "Draped ivory couture kaftan featuring regal gold-work borders along the neckline and sleeves from our Imperial Palace capsule."
  },
  {
    "id": "w-champagne-cowl-top",
    "name": "Champagne Silk-Touch Cowl Top",
    "gender": "women",
    "category": "Premium Tops",
    "price": 649,
    "originalPrice": 799,
    "rating": 4.8,
    "reviews": 168,
    "popularityScore": 92,
    "salesCount": 510,
    "releaseOrder": 18,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Champagne",
        "family": "Champagne",
        "hex": "#E8DCC5"
      },
      {
        "name": "Ivory White",
        "family": "Ivory",
        "hex": "#F8F5EF"
      },
      {
        "name": "Deep Maroon",
        "family": "Maroon",
        "hex": "#3B0715"
      }
    ],
    "brand": "Imperio Heritage",
    "image": "assets/images/women/top-champagne.jpg",
    "gallery": [
      "assets/images/women/top-champagne.jpg",
      "assets/images/products/royal-imperial.jpg"
    ],
    "collections": [
      "royal",
      "imperial-elite",
      "summer"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": false,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 15,
    "fabric": "Fluid Matte Charmeuse Satin",
    "description": "Luminous champagne cowl neckline that cascades softly over the collarbone—crafted for candlelit dinners and gala evenings."
  },
  {
    "id": "w-ivory-atelier-top",
    "name": "Ivory Atelier Ribbed Knit Top",
    "gender": "women",
    "category": "Premium Tops",
    "price": 499,
    "originalPrice": 649,
    "rating": 4.7,
    "reviews": 114,
    "popularityScore": 83,
    "salesCount": 380,
    "releaseOrder": 12,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Ivory White",
        "family": "Ivory",
        "hex": "#F8F5EF"
      },
      {
        "name": "Charcoal Black",
        "family": "Black",
        "hex": "#171717"
      }
    ],
    "brand": "Imperio Privé",
    "image": "assets/images/products/casual-overshirt.jpg",
    "gallery": [
      "assets/images/products/casual-overshirt.jpg",
      "assets/images/hero.jpg"
    ],
    "collections": [
      "old-money",
      "summer"
    ],
    "isNewArrival": false,
    "isTrending": false,
    "isBestSeller": true,
    "isPremiumCollection": false,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": true,
    "stock": 22,
    "fabric": "Fine-Gauge Modal Cotton Rib",
    "description": "Sculpting ribbed knit base layer with clean neckline binding—pair effortlessly with tailored trousers or wide denim."
  },
  {
    "id": "w-duchess-satin-dress",
    "name": "Duchess Bias-Cut Satin Midi Dress",
    "gender": "women",
    "category": "Western Dresses",
    "price": 1299,
    "originalPrice": 1599,
    "rating": 4.9,
    "reviews": 245,
    "popularityScore": 98,
    "salesCount": 625,
    "releaseOrder": 21,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Deep Maroon",
        "family": "Maroon",
        "hex": "#3B0715"
      },
      {
        "name": "Champagne",
        "family": "Champagne",
        "hex": "#E8DCC5"
      },
      {
        "name": "Charcoal Black",
        "family": "Black",
        "hex": "#171717"
      }
    ],
    "brand": "Imperio Urban",
    "image": "assets/images/women/dress-satin.jpg",
    "gallery": [
      "assets/images/women/dress-satin.jpg",
      "assets/images/products/royal-imperial.jpg"
    ],
    "collections": [
      "royal",
      "imperial-elite",
      "most-popular"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 29,
    "fabric": "Heavyweight Bias-Cut Luxe Satin",
    "description": "Fluid deep maroon slip silhouette with delicate gold chain shoulder accents that skim the frame with timeless grace."
  },
  {
    "id": "w-midnight-velvet-dress",
    "name": "Midnight Velvet Sculpted Dress",
    "gender": "women",
    "category": "Western Dresses",
    "price": 1399,
    "originalPrice": 1799,
    "rating": 4.8,
    "reviews": 139,
    "popularityScore": 91,
    "salesCount": 390,
    "releaseOrder": 20,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Charcoal Black",
        "family": "Black",
        "hex": "#171717"
      },
      {
        "name": "Deep Maroon",
        "family": "Maroon",
        "hex": "#3B0715"
      }
    ],
    "brand": "SS Imperio Atelier",
    "image": "assets/images/products/dress-velvet.jpg",
    "gallery": [
      "assets/images/products/dress-velvet.jpg",
      "assets/images/hero.jpg"
    ],
    "collections": [
      "imperial-elite",
      "royal"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": false,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 8,
    "fabric": "Stretch Couture Velvet",
    "description": "Sculpted midnight-black evening midi dress accented by a brushed-gold waist clasp for dramatic red-carpet poise."
  },
  {
    "id": "w-riviera-coord",
    "name": "Riviera Champagne Tailored Co-ord",
    "gender": "women",
    "category": "Co-ord Sets",
    "price": 1349,
    "originalPrice": 1699,
    "rating": 4.9,
    "reviews": 192,
    "popularityScore": 94,
    "salesCount": 540,
    "releaseOrder": 19,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Champagne",
        "family": "Champagne",
        "hex": "#D9C3A1"
      },
      {
        "name": "Ivory White",
        "family": "Ivory",
        "hex": "#F8F5EF"
      }
    ],
    "brand": "Imperio Heritage",
    "image": "assets/images/products/coord-champagne.jpg",
    "gallery": [
      "assets/images/products/coord-champagne.jpg",
      "assets/images/hero.jpg"
    ],
    "collections": [
      "old-money",
      "imperial-elite",
      "most-popular"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": true,
    "stock": 15,
    "fabric": "Brushed Wool-Touch Twill & Ivory Crepe",
    "description": "Two-piece tailored camel-champagne overshirt and fluid ivory wide-leg trouser ensemble curated for effortless Old Money charm."
  },
  {
    "id": "w-solstice-coord",
    "name": "Solstice Ivory Relaxed Co-ord Set",
    "gender": "women",
    "category": "Co-ord Sets",
    "price": 1199,
    "originalPrice": 1499,
    "rating": 4.7,
    "reviews": 88,
    "popularityScore": 82,
    "salesCount": 270,
    "releaseOrder": 16,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Champagne",
        "family": "Champagne",
        "hex": "#E8DCC5"
      },
      {
        "name": "Ivory White",
        "family": "Ivory",
        "hex": "#F8F5EF"
      }
    ],
    "brand": "Imperio Privé",
    "image": "assets/images/products/casual-overshirt.jpg",
    "gallery": [
      "assets/images/products/casual-overshirt.jpg",
      "assets/images/hero.jpg"
    ],
    "collections": [
      "old-money",
      "streetwear"
    ],
    "isNewArrival": false,
    "isTrending": false,
    "isBestSeller": false,
    "isPremiumCollection": false,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 22,
    "fabric": "Soft Brushed Cotton Twill",
    "description": "Relaxed luxury two-piece layering ensemble crafted with horn-tone buttons and clean architectural trousers."
  },
  {
    "id": "w-empress-cape-blazer",
    "name": "Empress Embroidered Cape Blazer",
    "gender": "women",
    "category": "Premium Collections",
    "price": 2399,
    "originalPrice": 2899,
    "rating": 4.9,
    "reviews": 204,
    "popularityScore": 95,
    "salesCount": 465,
    "releaseOrder": 21,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Charcoal Black",
        "family": "Black",
        "hex": "#171717"
      },
      {
        "name": "Ivory White",
        "family": "Ivory",
        "hex": "#F8F5EF"
      }
    ],
    "brand": "Imperio Urban",
    "image": "assets/images/women/blazer-cape.jpg",
    "gallery": [
      "assets/images/women/blazer-cape.jpg",
      "assets/images/products/royal-imperial.jpg"
    ],
    "collections": [
      "royal",
      "imperial-elite",
      "most-popular"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 29,
    "fabric": "Tailored Barathea Crepe with Zardozi Trim",
    "description": "Commanding black royal cape blazer adorned with delicate gold lapel embroidery—crafted to turn every entrance into an occasion."
  },
  {
    "id": "w-atelier-wide-jeans",
    "name": "Atelier High-Rise Wide Denim",
    "gender": "women",
    "category": "Wide-Leg Jeans",
    "price": 1199,
    "originalPrice": 1399,
    "rating": 4.7,
    "reviews": 130,
    "popularityScore": 85,
    "salesCount": 360,
    "releaseOrder": 9,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Indigo Charcoal",
        "family": "Indigo",
        "hex": "#232834"
      },
      {
        "name": "Charcoal Black",
        "family": "Black",
        "hex": "#171717"
      }
    ],
    "brand": "SS Imperio Atelier",
    "image": "assets/images/women/jeans-wide.jpg",
    "gallery": [
      "assets/images/women/jeans-wide.jpg",
      "assets/images/products/royal-imperial.jpg"
    ],
    "collections": [
      "streetwear",
      "old-money"
    ],
    "isNewArrival": false,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": false,
    "isRoyalExclusive": false,
    "isDeal": false,
    "isLimitedEdition": true,
    "stock": 8,
    "fabric": "Structured Organic Cotton Denim",
    "description": "Elongating high-rise silhouette styled with tailored wide-leg volume and subtle gold-tone buckle detailing."
  },
  {
    "id": "k-yuvraj-kurta-nehru",
    "name": "Yuvraj Kurta & Maroon Nehru Jacket",
    "gender": "kids",
    "category": "Kids Ethnic Wear",
    "price": 999,
    "originalPrice": 1299,
    "rating": 4.9,
    "reviews": 164,
    "popularityScore": 95,
    "salesCount": 430,
    "releaseOrder": 30,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Deep Maroon & Ivory",
        "family": "Maroon",
        "hex": "#3B0715"
      },
      {
        "name": "Ivory White",
        "family": "Ivory",
        "hex": "#F8F5EF"
      }
    ],
    "brand": "Imperio Heritage",
    "image": "assets/images/kids/kids-boy-kurta.jpg",
    "gallery": [
      "assets/images/kids/kids-boy-kurta.jpg",
      "assets/images/kids/kids-boy-kurta.jpg"
    ],
    "collections": [
      "royal",
      "imperial-elite",
      "most-popular",
      "festive"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 15,
    "fabric": "Soft Silk-Cotton Kurta & Embroidered Velvet Jacket",
    "description": "Festive 3-piece boys royal ensemble in breathable ivory kurta pajama and gold-embroidered maroon Nehru jacket (Ages 4–12)."
  },
  {
    "id": "k-sovereign-boys-blazer",
    "name": "Junior Sovereign Velvet Blazer Set",
    "gender": "kids",
    "category": "Kids Blazers & Suits",
    "price": 1299,
    "originalPrice": 1599,
    "rating": 4.8,
    "reviews": 112,
    "popularityScore": 90,
    "salesCount": 280,
    "releaseOrder": 27,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Charcoal Black",
        "family": "Black",
        "hex": "#171717"
      },
      {
        "name": "Deep Maroon",
        "family": "Maroon",
        "hex": "#3B0715"
      }
    ],
    "brand": "Imperio Privé",
    "image": "assets/images/kids/kids-boy-blazer.jpg",
    "gallery": [
      "assets/images/kids/kids-boy-blazer.jpg",
      "assets/images/kids/kids-boy-kurta.jpg"
    ],
    "collections": [
      "royal",
      "old-money",
      "winter"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": false,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 22,
    "fabric": "Soft Micro-Velvet & Satin Lining",
    "description": "Tailored boys evening blazer featuring brushed-gold crest pocket embroidery over crisp ivory shirt and formal trousers (Ages 4–12)."
  },
  {
    "id": "k-regent-boys-polo",
    "name": "Little Regent Champagne Polo & Chinos",
    "gender": "kids",
    "category": "Kids Casual Sets",
    "price": 749,
    "originalPrice": 999,
    "rating": 4.8,
    "reviews": 94,
    "popularityScore": 86,
    "salesCount": 315,
    "releaseOrder": 25,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Champagne",
        "family": "Champagne",
        "hex": "#E8DCC5"
      },
      {
        "name": "Charcoal",
        "family": "Charcoal",
        "hex": "#2B2B2B"
      }
    ],
    "brand": "Imperio Urban",
    "image": "assets/images/kids/kids-boy-polo.jpg",
    "gallery": [
      "assets/images/kids/kids-boy-polo.jpg",
      "assets/images/kids/kids-boy-kurta.jpg"
    ],
    "collections": [
      "old-money",
      "streetwear"
    ],
    "isNewArrival": true,
    "isTrending": false,
    "isBestSeller": true,
    "isPremiumCollection": false,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": true,
    "stock": 29,
    "fabric": "100% Breathable Piqué Cotton & Stretch Twill",
    "description": "Smart-casual Old Money boys duo pairing a gold-crested champagne knit polo with comfortable charcoal chinos (Ages 4–12)."
  },
  {
    "id": "k-princess-champagne-lehenga",
    "name": "Rajkumari Champagne Zari Lehenga Set",
    "gender": "kids",
    "category": "Kids Lehengas",
    "price": 1399,
    "originalPrice": 1799,
    "rating": 5,
    "reviews": 205,
    "popularityScore": 98,
    "salesCount": 510,
    "releaseOrder": 31,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Champagne Gold",
        "family": "Champagne",
        "hex": "#E8DCC5"
      },
      {
        "name": "Ivory White",
        "family": "Ivory",
        "hex": "#F8F5EF"
      }
    ],
    "brand": "SS Imperio Atelier",
    "image": "assets/images/kids/kids-girl-lehenga.jpg",
    "gallery": [
      "assets/images/kids/kids-girl-lehenga.jpg",
      "assets/images/kids/kids-boy-kurta.jpg"
    ],
    "collections": [
      "royal",
      "imperial-elite",
      "most-popular"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 8,
    "fabric": "Soft Silk Blend & Scalloped Organza Dupatta",
    "description": "Lightweight girls festive lehenga choli embellished with delicate gold threadwork and comfortable cotton lining (Ages 4–12)."
  },
  {
    "id": "k-duchess-velvet-dress",
    "name": "Duchess Junior Maroon Velvet Party Dress",
    "gender": "kids",
    "category": "Kids Party Dresses",
    "price": 1099,
    "originalPrice": 1399,
    "rating": 4.9,
    "reviews": 141,
    "popularityScore": 92,
    "salesCount": 360,
    "releaseOrder": 28,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Deep Maroon",
        "family": "Maroon",
        "hex": "#3B0715"
      },
      {
        "name": "Champagne",
        "family": "Champagne",
        "hex": "#E8DCC5"
      }
    ],
    "brand": "Imperio Heritage",
    "image": "assets/images/kids/kids-girl-dress.jpg",
    "gallery": [
      "assets/images/kids/kids-girl-dress.jpg",
      "assets/images/kids/kids-boy-kurta.jpg"
    ],
    "collections": [
      "royal",
      "imperial-elite"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": false,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 15,
    "fabric": "Soft Velvet Bodice & Satin Pleated Skirt",
    "description": "Princess-cut girls party frock combining plush deep maroon velvet with a flowing pleated skirt and gold sash ribbon (Ages 4–12)."
  },
  {
    "id": "wt-sovereign-chrono",
    "name": "Imperio Sovereign Gold Chronograph",
    "gender": "accessories",
    "category": "Watches",
    "price": 2499,
    "originalPrice": 3299,
    "rating": 4.9,
    "reviews": 186,
    "popularityScore": 96,
    "salesCount": 410,
    "releaseOrder": 35,
    "sizes": [
      "40mm",
      "42mm"
    ],
    "colors": [
      {
        "name": "Royal Maroon & Gold",
        "family": "Maroon",
        "hex": "#2B0711"
      },
      {
        "name": "Charcoal Black",
        "family": "Black",
        "hex": "#171717"
      }
    ],
    "brand": "Imperio Privé",
    "image": "assets/images/watches/watch-sovereign-gold.jpg",
    "gallery": [
      "assets/images/watches/watch-sovereign-gold.jpg",
      "assets/images/watches/watch-atelier-champagne.jpg"
    ],
    "collections": [
      "royal",
      "imperial-elite",
      "most-popular"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": true,
    "stock": 14,
    "fabric": "Brushed Gold-Tone Alloy Case & Leather Strap",
    "description": "Precision quartz chronograph framed in brushed metallic gold with a deep royal maroon sunburst dial."
  },
  {
    "id": "wt-atelier-champagne",
    "name": "Atelier Champagne Dress Watch",
    "gender": "accessories",
    "category": "Watches",
    "price": 1899,
    "originalPrice": 2399,
    "rating": 4.8,
    "reviews": 132,
    "popularityScore": 91,
    "salesCount": 340,
    "releaseOrder": 33,
    "sizes": [
      "36mm",
      "38mm"
    ],
    "colors": [
      {
        "name": "Champagne & Ivory",
        "family": "Champagne",
        "hex": "#E8DCC5"
      },
      {
        "name": "Ivory White",
        "family": "Ivory",
        "hex": "#F8F1E7"
      }
    ],
    "brand": "Imperio Urban",
    "image": "assets/images/watches/watch-atelier-champagne.jpg",
    "gallery": [
      "assets/images/watches/watch-atelier-champagne.jpg",
      "assets/images/watches/watch-atelier-champagne.jpg"
    ],
    "collections": [
      "old-money",
      "royal"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": false,
    "isPremiumCollection": true,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 19,
    "fabric": "Slim Gold Bezel & Stitched Calfskin-Feel Strap",
    "description": "Understated Old Money dress timepiece featuring an ivory minimalist dial and slim metallic gold case."
  },
  {
    "id": "wt-maharaja-dual",
    "name": "Maharaja Obsidian Royal Timepiece",
    "gender": "accessories",
    "category": "Watches",
    "price": 2799,
    "originalPrice": 3499,
    "rating": 5,
    "reviews": 158,
    "popularityScore": 95,
    "salesCount": 295,
    "releaseOrder": 34,
    "sizes": [
      "42mm",
      "44mm"
    ],
    "colors": [
      {
        "name": "Charcoal Black",
        "family": "Black",
        "hex": "#171717"
      },
      {
        "name": "Royal Maroon",
        "family": "Maroon",
        "hex": "#2B0711"
      }
    ],
    "brand": "SS Imperio Atelier",
    "image": "assets/images/accessories/watch-noir-gold.jpg",
    "gallery": [
      "assets/images/accessories/watch-noir-gold.jpg",
      "assets/images/watches/watch-sovereign-gold.jpg",
      "assets/images/watches/watch-atelier-champagne.jpg"
    ],
    "collections": [
      "royal",
      "imperial-elite",
      "most-popular"
    ],
    "isNewArrival": true,
    "isTrending": false,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": true,
    "stock": 9,
    "fabric": "Sapphire-Coated Mineral Glass & Gold Crown",
    "description": "Statement evening timepiece built with twin sub-dials, gold indices, and water-resistant royal casing."
  },
  {
    "id": "sh-royal-velvet-loafer",
    "name": "Nawab Maroon Velvet Crest Loafer",
    "gender": "accessories",
    "category": "Shoes",
    "price": 1499,
    "originalPrice": 1999,
    "rating": 4.9,
    "reviews": 214,
    "popularityScore": 96,
    "salesCount": 530,
    "releaseOrder": 35,
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ],
    "colors": [
      {
        "name": "Deep Maroon",
        "family": "Maroon",
        "hex": "#2B0711"
      },
      {
        "name": "Charcoal Black",
        "family": "Black",
        "hex": "#171717"
      }
    ],
    "brand": "Imperio Heritage",
    "image": "assets/images/shoes/shoe-royal-loafer.jpg",
    "gallery": [
      "assets/images/shoes/shoe-royal-loafer.jpg",
      "assets/images/accessories/sneaker-ivory.jpg"
    ],
    "collections": [
      "royal",
      "imperial-elite",
      "most-popular"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 16,
    "fabric": "Plush Velvet Upper & Cushioned Leatherette Sole",
    "description": "Hand-finished deep maroon evening loafers crowned with an antique metallic gold crest buckle."
  },
  {
    "id": "sh-duchess-heel",
    "name": "Duchess Champagne Gold Stiletto Heel",
    "gender": "accessories",
    "category": "Shoes",
    "price": 1299,
    "originalPrice": 1699,
    "rating": 4.8,
    "reviews": 174,
    "popularityScore": 93,
    "salesCount": 445,
    "releaseOrder": 34,
    "sizes": [
      "UK 4",
      "UK 5",
      "UK 6",
      "UK 7",
      "UK 8"
    ],
    "colors": [
      {
        "name": "Champagne Gold",
        "family": "Champagne",
        "hex": "#E8DCC5"
      },
      {
        "name": "Ivory White",
        "family": "Ivory",
        "hex": "#F8F1E7"
      }
    ],
    "brand": "Imperio Privé",
    "image": "assets/images/shoes/shoe-duchess-heel.jpg",
    "gallery": [
      "assets/images/shoes/shoe-duchess-heel.jpg",
      "assets/images/accessories/sneaker-ivory.jpg"
    ],
    "collections": [
      "royal",
      "old-money"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 22,
    "fabric": "Metallic Champagne Satin & Memory-Foam Footbed",
    "description": "Sculpted metallic champagne evening heels engineered to pair effortlessly with Royal Sarees and satin gowns."
  },
  {
    "id": "sh-zari-mojari",
    "name": "Zari Heritage Royal Velvet Mojari",
    "gender": "accessories",
    "category": "Shoes",
    "price": 1199,
    "originalPrice": 1499,
    "rating": 4.9,
    "reviews": 149,
    "popularityScore": 90,
    "salesCount": 380,
    "releaseOrder": 32,
    "sizes": [
      "UK 6",
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ],
    "colors": [
      {
        "name": "Royal Maroon",
        "family": "Maroon",
        "hex": "#4A101E"
      },
      {
        "name": "Champagne Gold",
        "family": "Champagne",
        "hex": "#E8DCC5"
      }
    ],
    "brand": "Imperio Urban",
    "image": "assets/images/shoes/shoe-royal-loafer.jpg",
    "gallery": [
      "assets/images/shoes/shoe-royal-loafer.jpg",
      "assets/images/accessories/sneaker-ivory.jpg"
    ],
    "collections": [
      "royal",
      "imperial-elite"
    ],
    "isNewArrival": false,
    "isTrending": true,
    "isBestSeller": false,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": true,
    "stock": 12,
    "fabric": "Velvet Upper with Cushioned Artisan Sole",
    "description": "Traditional royal mojari reimagined with modern sole cushioning to complete Sherwanis and Bandhgalas."
  },
  {
    "id": "hm-palace-candle",
    "name": "Palace Amber & Oud Gold-Lid Candle",
    "gender": "home-needs",
    "category": "Home Fragrance",
    "price": 599,
    "originalPrice": 799,
    "rating": 4.9,
    "reviews": 230,
    "popularityScore": 95,
    "salesCount": 670,
    "releaseOrder": 36,
    "sizes": [
      "220g",
      "400g"
    ],
    "colors": [
      {
        "name": "Ivory & Gold",
        "family": "Ivory",
        "hex": "#F8F1E7"
      },
      {
        "name": "Royal Maroon",
        "family": "Maroon",
        "hex": "#2B0711"
      }
    ],
    "brand": "SS Imperio Atelier",
    "image": "assets/images/home/home-royal-candle.jpg",
    "gallery": [
      "assets/images/home/home-royal-candle.jpg",
      "assets/images/hero.jpg"
    ],
    "collections": [
      "royal",
      "old-money",
      "most-popular"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": false,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 28,
    "fabric": "100% Natural Soy-Beeswax Blend (45-Hr Burn)",
    "description": "Hand-poured luxury scented candle infusing warm royal amber, Mysore sandalwood, and spiced oud."
  },
  {
    "id": "hm-velvet-cushion",
    "name": "Imperial Velvet & Silk Cushion Duo",
    "gender": "home-needs",
    "category": "Royal Decor & Linen",
    "price": 899,
    "originalPrice": 1199,
    "rating": 4.8,
    "reviews": 128,
    "popularityScore": 89,
    "salesCount": 310,
    "releaseOrder": 33,
    "sizes": [
      "16x16 in",
      "20x20 in"
    ],
    "colors": [
      {
        "name": "Deep Maroon & Ivory",
        "family": "Maroon",
        "hex": "#2B0711"
      },
      {
        "name": "Champagne",
        "family": "Champagne",
        "hex": "#E8DCC5"
      }
    ],
    "brand": "Imperio Heritage",
    "image": "assets/images/home/home-velvet-cushion.jpg",
    "gallery": [
      "assets/images/home/home-velvet-cushion.jpg",
      "assets/images/hero.jpg"
    ],
    "collections": [
      "royal",
      "old-money"
    ],
    "isNewArrival": true,
    "isTrending": false,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 20,
    "fabric": "Plush Royal Velvet & Raw Silk Piping",
    "description": "Set of two regal sofa and bedroom accent cushions finished with metallic gold crest embroidery and concealed zippers."
  },
  {
    "id": "hm-rosewood-diffuser",
    "name": "Sovereign Sandalwood Reed Diffuser",
    "gender": "home-needs",
    "category": "Home Fragrance",
    "price": 699,
    "originalPrice": 899,
    "rating": 4.7,
    "reviews": 95,
    "popularityScore": 84,
    "salesCount": 255,
    "releaseOrder": 31,
    "sizes": [
      "150ml",
      "250ml"
    ],
    "colors": [
      {
        "name": "Ivory & Gold",
        "family": "Ivory",
        "hex": "#F8F1E7"
      },
      {
        "name": "Charcoal",
        "family": "Charcoal",
        "hex": "#292929"
      }
    ],
    "brand": "Imperio Privé",
    "image": "assets/images/home/home-royal-candle.jpg",
    "gallery": [
      "assets/images/home/home-royal-candle.jpg",
      "assets/images/hero.jpg"
    ],
    "collections": [
      "old-money"
    ],
    "isNewArrival": false,
    "isTrending": true,
    "isBestSeller": false,
    "isPremiumCollection": false,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 24,
    "fabric": "Essential Oil Blend & Natural Rattan Reeds",
    "description": "Long-lasting royal home fragrance diffuser blending Damask rosewood, cedar, and warm vanilla."
  },
  {
    "id": "bt-royal-oud-parfum",
    "name": "SS Imperio Royal Oud Eau de Parfum",
    "gender": "beauty",
    "category": "Royal Perfumes",
    "price": 1299,
    "originalPrice": 1699,
    "rating": 5,
    "reviews": 304,
    "popularityScore": 99,
    "salesCount": 740,
    "releaseOrder": 36,
    "sizes": [
      "50ml",
      "100ml"
    ],
    "colors": [
      {
        "name": "Deep Maroon Flacon",
        "family": "Maroon",
        "hex": "#2B0711"
      },
      {
        "name": "Champagne Edition",
        "family": "Champagne",
        "hex": "#E8DCC5"
      }
    ],
    "brand": "Imperio Urban",
    "image": "assets/images/beauty/beauty-royal-oud.jpg",
    "gallery": [
      "assets/images/beauty/beauty-royal-oud.jpg",
      "assets/images/hero.jpg"
    ],
    "collections": [
      "royal",
      "imperial-elite",
      "most-popular"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": true,
    "stock": 18,
    "fabric": "22% Extrait-Grade Fragrance Concentration",
    "description": "Signature unisex luxury scent opening with saffron and bergamot over smoked agarwood oud and velvet amber."
  },
  {
    "id": "bt-velvet-lip-elixir",
    "name": "Velvet Maroon Matte Lip & Gold Duo",
    "gender": "beauty",
    "category": "Lip & Skin Couture",
    "price": 799,
    "originalPrice": 999,
    "rating": 4.9,
    "reviews": 192,
    "popularityScore": 94,
    "salesCount": 490,
    "releaseOrder": 35,
    "sizes": [
      "Standard",
      "Gift Box"
    ],
    "colors": [
      {
        "name": "Royal Maroon",
        "family": "Maroon",
        "hex": "#4A101E"
      },
      {
        "name": "Champagne Nude",
        "family": "Champagne",
        "hex": "#E8DCC5"
      }
    ],
    "brand": "SS Imperio Atelier",
    "image": "assets/images/beauty/beauty-lip-elixir.jpg",
    "gallery": [
      "assets/images/beauty/beauty-lip-elixir.jpg",
      "assets/images/hero.jpg"
    ],
    "collections": [
      "royal",
      "imperial-elite",
      "most-popular"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": false,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 26,
    "fabric": "Shea-Enriched Velvet Matte & Botanical Serum",
    "description": "High-pigment Royal Maroon velvet lipstick paired with a hydrating botanical glow serum in gold-plated casing."
  },
  {
    "id": "bt-saffron-glow-elixir",
    "name": "Kashmiri Saffron 24K Glow Elixir",
    "gender": "beauty",
    "category": "Skincare & Grooming",
    "price": 949,
    "originalPrice": 1249,
    "rating": 4.8,
    "reviews": 146,
    "popularityScore": 90,
    "salesCount": 365,
    "releaseOrder": 33,
    "sizes": [
      "30ml",
      "50ml"
    ],
    "colors": [
      {
        "name": "Champagne Gold",
        "family": "Champagne",
        "hex": "#E8DCC5"
      },
      {
        "name": "Deep Burgundy",
        "family": "Maroon",
        "hex": "#4A101E"
      }
    ],
    "brand": "Imperio Heritage",
    "image": "assets/images/beauty/beauty-lip-elixir.jpg",
    "gallery": [
      "assets/images/beauty/beauty-lip-elixir.jpg",
      "assets/images/hero.jpg"
    ],
    "collections": [
      "royal",
      "old-money"
    ],
    "isNewArrival": true,
    "isTrending": false,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 21,
    "fabric": "Saffron Extract, Rosehip & Niacinamide Serum",
    "description": "Lightweight luminous facial oil-serum formulated for radiant bridal and evening skin preparation."
  },
  {
    "id": "m-formal-poplin-shirt",
    "name": "Imperial Crisp White Formal Shirt",
    "gender": "men",
    "category": "Formal Shirts",
    "price": 1099,
    "originalPrice": 1399,
    "rating": 4.9,
    "reviews": 144,
    "popularityScore": 91,
    "salesCount": 415,
    "releaseOrder": 36,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Royal Ivory",
        "family": "Ivory",
        "hex": "#F5F0E6"
      },
      {
        "name": "Royal Black",
        "family": "Black",
        "hex": "#101010"
      }
    ],
    "brand": "Imperio Privé",
    "image": "assets/images/men/shirt-ivory.jpg",
    "gallery": [
      "assets/images/men/shirt-ivory.jpg",
      "assets/images/men/blazer-velvet.jpg"
    ],
    "collections": [
      "old-money",
      "royal",
      "summer"
    ],
    "isNewArrival": true,
    "isTrending": false,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 22,
    "fabric": "100% Double-Mercerized Giza Cotton",
    "description": "Tailored spread-collar formal shirt with French seams and pearlized buttons for boardrooms and black-tie galas."
  },
  {
    "id": "m-atelier-bomber-jacket",
    "name": "Imperio Obsidian Tailored Jacket",
    "gender": "men",
    "category": "Jackets",
    "price": 1799,
    "originalPrice": 2299,
    "rating": 4.8,
    "reviews": 121,
    "popularityScore": 93,
    "salesCount": 340,
    "releaseOrder": 37,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Royal Black",
        "family": "Black",
        "hex": "#101010"
      },
      {
        "name": "Burgundy",
        "family": "Maroon",
        "hex": "#541D2B"
      }
    ],
    "brand": "Imperio Urban",
    "image": "assets/images/men/hoodie-noir.jpg",
    "gallery": [
      "assets/images/men/hoodie-noir.jpg",
      "assets/images/men/blazer-velvet.jpg"
    ],
    "collections": [
      "streetwear",
      "imperial-elite",
      "winter"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": false,
    "isPremiumCollection": true,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 15,
    "fabric": "Structured Matte Twill with Satin Lining",
    "description": "Sleek architectural outer jacket finished with metallic gold zipper hardware and crest chest detail."
  },
  {
    "id": "m-imperial-velvet-collection",
    "name": "Imperio Privé Gold-Crest Evening Coat",
    "gender": "men",
    "category": "Premium Collections",
    "price": 2999,
    "originalPrice": 3699,
    "rating": 5,
    "reviews": 162,
    "popularityScore": 98,
    "salesCount": 280,
    "releaseOrder": 38,
    "sizes": [
      "XS",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Royal Black",
        "family": "Black",
        "hex": "#101010"
      },
      {
        "name": "Burgundy",
        "family": "Maroon",
        "hex": "#541D2B"
      }
    ],
    "brand": "SS Imperio Atelier",
    "image": "assets/images/men/blazer-velvet.jpg",
    "gallery": [
      "assets/images/men/blazer-velvet.jpg",
      "assets/images/men/blazer-velvet.jpg"
    ],
    "collections": [
      "royal",
      "imperial-elite",
      "most-popular"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": true,
    "stock": 7,
    "fabric": "Bespoke Italian-Weight Velvet & Silk Piping",
    "description": "Numbered Privé collection evening coat crafted for red-carpet receptions and royal celebrations."
  },
  {
    "id": "w-casual-overshirt",
    "name": "Solstice Champagne Casual Overshirt",
    "gender": "women",
    "category": "Casual Wear",
    "price": 999,
    "originalPrice": 1249,
    "rating": 4.8,
    "reviews": 118,
    "popularityScore": 88,
    "salesCount": 310,
    "releaseOrder": 34,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Champagne",
        "family": "Champagne",
        "hex": "#E8DCC5"
      },
      {
        "name": "Royal Ivory",
        "family": "Ivory",
        "hex": "#F5F0E6"
      }
    ],
    "brand": "Imperio Heritage",
    "image": "assets/images/products/casual-overshirt.jpg",
    "gallery": [
      "assets/images/products/casual-overshirt.jpg",
      "assets/images/hero.jpg"
    ],
    "collections": [
      "old-money",
      "streetwear"
    ],
    "isNewArrival": true,
    "isTrending": false,
    "isBestSeller": true,
    "isPremiumCollection": false,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 19,
    "fabric": "Brushed Cotton Twill",
    "description": "Effortless daywear overshirt tailored for brunches, travel, and smart casual layering."
  },
  {
    "id": "w-formal-blazer-suit",
    "name": "Aurelia Sculpted Formal Blazer",
    "gender": "women",
    "category": "Formal Wear",
    "price": 2199,
    "originalPrice": 2699,
    "rating": 4.9,
    "reviews": 156,
    "popularityScore": 95,
    "salesCount": 390,
    "releaseOrder": 37,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Royal Black",
        "family": "Black",
        "hex": "#101010"
      },
      {
        "name": "Royal Ivory",
        "family": "Ivory",
        "hex": "#F5F0E6"
      }
    ],
    "brand": "Imperio Privé",
    "image": "assets/images/women/blazer-cape.jpg",
    "gallery": [
      "assets/images/women/blazer-cape.jpg",
      "assets/images/products/royal-imperial.jpg"
    ],
    "collections": [
      "imperial-elite",
      "royal",
      "most-popular"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 14,
    "fabric": "Tailored Crepe Suiting",
    "description": "Sharp boardroom-to-evening blazer with clean lapels and subtle gold button closures."
  },
  {
    "id": "w-royal-kurti",
    "name": "Noor Ivory Chanderi Gold Kurti",
    "gender": "women",
    "category": "Kurtis",
    "price": 899,
    "originalPrice": 1199,
    "rating": 4.9,
    "reviews": 189,
    "popularityScore": 94,
    "salesCount": 510,
    "releaseOrder": 36,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Royal Ivory",
        "family": "Ivory",
        "hex": "#F5F0E6"
      },
      {
        "name": "Burgundy",
        "family": "Maroon",
        "hex": "#541D2B"
      }
    ],
    "brand": "Imperio Urban",
    "image": "assets/images/women/ethnic-anarkali.jpg",
    "gallery": [
      "assets/images/women/ethnic-anarkali.jpg",
      "assets/images/products/royal-imperial.jpg"
    ],
    "collections": [
      "royal",
      "most-popular",
      "festive"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": false,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 25,
    "fabric": "Handloom-Touch Chanderi Silk Blend",
    "description": "Graceful straight-cut festive kurti trimmed with delicate metallic gold gota borders."
  },
  {
    "id": "w-pleated-trousers",
    "name": "Riviera High-Waist Tailored Trousers",
    "gender": "women",
    "category": "Trousers",
    "price": 1149,
    "originalPrice": 1449,
    "rating": 4.8,
    "reviews": 134,
    "popularityScore": 90,
    "salesCount": 345,
    "releaseOrder": 35,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Royal Ivory",
        "family": "Ivory",
        "hex": "#F5F0E6"
      },
      {
        "name": "Charcoal",
        "family": "Charcoal",
        "hex": "#292929"
      }
    ],
    "brand": "SS Imperio Atelier",
    "image": "assets/images/products/coord-champagne.jpg",
    "gallery": [
      "assets/images/products/coord-champagne.jpg",
      "assets/images/hero.jpg"
    ],
    "collections": [
      "old-money"
    ],
    "isNewArrival": true,
    "isTrending": false,
    "isBestSeller": true,
    "isPremiumCollection": false,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 20,
    "fabric": "Fluid Italian-Touch Crepe",
    "description": "Elongating wide-leg tailored trousers designed to pair seamlessly with silk camisoles and formal blazers."
  },
  {
    "id": "acc-royal-handbag",
    "name": "Empress Burgundy Structured Handbag",
    "gender": "accessories",
    "category": "Handbags",
    "price": 1899,
    "originalPrice": 2499,
    "rating": 4.9,
    "reviews": 178,
    "popularityScore": 96,
    "salesCount": 410,
    "releaseOrder": 38,
    "sizes": [
      "Standard"
    ],
    "colors": [
      {
        "name": "Burgundy & Gold",
        "family": "Maroon",
        "hex": "#541D2B"
      },
      {
        "name": "Royal Black",
        "family": "Black",
        "hex": "#101010"
      }
    ],
    "brand": "Imperio Heritage",
    "image": "assets/images/accessories/handbag-royal.jpg",
    "gallery": [
      "assets/images/accessories/handbag-royal.jpg",
      "assets/images/accessories/wallet-obsidian.jpg"
    ],
    "collections": [
      "royal",
      "imperial-elite",
      "most-popular"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": true,
    "stock": 11,
    "fabric": "Pebbled Vegan Leather & Gold Clasp Hardware",
    "description": "Architectural top-handle tote featuring metallic gold crest clasp, detachable strap, and suede-feel interior."
  },
  {
    "id": "acc-obsidian-wallet",
    "name": "Sovereign Obsidian Crest Bifold Wallet",
    "gender": "accessories",
    "category": "Wallets",
    "price": 799,
    "originalPrice": 999,
    "rating": 4.8,
    "reviews": 165,
    "popularityScore": 91,
    "salesCount": 495,
    "releaseOrder": 34,
    "sizes": [
      "Standard"
    ],
    "colors": [
      {
        "name": "Royal Black",
        "family": "Black",
        "hex": "#101010"
      },
      {
        "name": "Burgundy",
        "family": "Maroon",
        "hex": "#541D2B"
      }
    ],
    "brand": "Imperio Privé",
    "image": "assets/images/accessories/wallet-obsidian.jpg",
    "gallery": [
      "assets/images/accessories/wallet-obsidian.jpg",
      "assets/images/accessories/wallet-obsidian.jpg"
    ],
    "collections": [
      "old-money",
      "royal"
    ],
    "isNewArrival": true,
    "isTrending": false,
    "isBestSeller": true,
    "isPremiumCollection": false,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 30,
    "fabric": "Full-Grain Textured Leatherette & RFID Shield",
    "description": "Slim 8-slot bifold wallet embossed with metallic gold SS IMPERIO monogram."
  },
  {
    "id": "acc-espresso-wallet-belt-set",
    "name": "Imperial Espresso Leather Wallet & Belt Set",
    "gender": "accessories",
    "category": "Wallets",
    "price": 1299,
    "originalPrice": 1799,
    "rating": 4.9,
    "reviews": 192,
    "popularityScore": 95,
    "salesCount": 460,
    "releaseOrder": 40,
    "sizes": [
      "Gift Box (M-32)",
      "Gift Box (L-34)",
      "Gift Box (XL-36)"
    ],
    "colors": [
      {
        "name": "Espresso Leather",
        "family": "Black",
        "hex": "#38241C"
      },
      {
        "name": "Royal Black",
        "family": "Black",
        "hex": "#101010"
      }
    ],
    "brand": "SS Imperio Atelier",
    "image": "assets/images/accessories/wallets-belt-espresso.jpg",
    "gallery": [
      "assets/images/accessories/wallets-belt-espresso.jpg",
      "assets/images/accessories/wallet-obsidian.jpg",
      "assets/images/accessories/belt-gold-buckle.jpg"
    ],
    "collections": [
      "royal",
      "old-money",
      "festive",
      "most-popular"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 24,
    "fabric": "Full-Grain Stitched Espresso Leather & Matte Gunmetal Buckle",
    "description": "Signature SS IMPERIO presentation box pairing a contrast-stitched espresso bifold wallet, cardholder, and solid buckle belt."
  },
  {
    "id": "acc-royal-jewellery-set",
    "name": "Sovereign 18K Gold-Plated Rings & Chain Jewellery Set",
    "gender": "accessories",
    "category": "Jewellery",
    "price": 999,
    "originalPrice": 1499,
    "rating": 4.9,
    "reviews": 176,
    "popularityScore": 94,
    "salesCount": 510,
    "releaseOrder": 41,
    "sizes": [
      "Adjustable Set",
      "Standard Box"
    ],
    "colors": [
      {
        "name": "Champagne Gold",
        "family": "Gold",
        "hex": "#C6A15B"
      }
    ],
    "brand": "Imperio Privé",
    "image": "assets/images/accessories/jewellery-gold-set.jpg",
    "gallery": [
      "assets/images/accessories/jewellery-gold-set.jpg",
      "assets/images/accessories/handbag-royal.jpg"
    ],
    "collections": [
      "royal",
      "festive",
      "under-999",
      "most-popular"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 28,
    "fabric": "Hypoallergenic Brass with 18K Champagne Gold Vermeil Finish",
    "description": "Curated luxury jewellery suite combining sculptural band rings, stackable bracelets, and layered fine gold chains."
  },
  {
    "id": "acc-ivory-sneaker",
    "name": "Imperio Court Ivory & Gold Sneakers",
    "gender": "accessories",
    "category": "Sneakers",
    "price": 1599,
    "originalPrice": 1999,
    "rating": 4.9,
    "reviews": 204,
    "popularityScore": 95,
    "salesCount": 520,
    "releaseOrder": 37,
    "sizes": [
      "UK 6",
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ],
    "colors": [
      {
        "name": "Royal Ivory & Gold",
        "family": "Ivory",
        "hex": "#F5F0E6"
      },
      {
        "name": "Royal Black",
        "family": "Black",
        "hex": "#101010"
      }
    ],
    "brand": "Imperio Urban",
    "image": "assets/images/accessories/sneaker-ivory.jpg",
    "gallery": [
      "assets/images/accessories/sneaker-ivory.jpg",
      "assets/images/accessories/wallet-obsidian.jpg"
    ],
    "collections": [
      "streetwear",
      "old-money",
      "most-popular"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 18,
    "fabric": "Supple Matte Upper & Cushioned Gum-Gold Sole",
    "description": "Minimalist luxury low-top court sneakers elevated by a burgundy heel tab and metallic gold sole accent."
  },
  {
    "id": "acc-gold-belt",
    "name": "Monarch Gold-Buckle Reversible Belt",
    "gender": "accessories",
    "category": "Belts",
    "price": 699,
    "originalPrice": 899,
    "rating": 4.8,
    "reviews": 142,
    "popularityScore": 89,
    "salesCount": 440,
    "releaseOrder": 33,
    "sizes": [
      "S (30)",
      "M (32)",
      "L (34)",
      "XL (36)"
    ],
    "colors": [
      {
        "name": "Black / Burgundy Reversible",
        "family": "Black",
        "hex": "#101010"
      }
    ],
    "brand": "SS Imperio Atelier",
    "image": "assets/images/accessories/belt-gold-buckle.jpg",
    "gallery": [
      "assets/images/accessories/belt-gold-buckle.jpg",
      "assets/images/accessories/wallet-obsidian.jpg"
    ],
    "collections": [
      "old-money",
      "royal"
    ],
    "isNewArrival": false,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": false,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 27,
    "fabric": "Reversible Calfskin-Feel Strap & Brushed Brass Buckle",
    "description": "Two belts in one—twist the brushed-gold buckle to alternate between Royal Black and Deep Burgundy."
  },
  {
    "id": "acc-gold-sunglasses",
    "name": "Atelier Gold-Rim Square Sunglasses",
    "gender": "accessories",
    "category": "Sunglasses",
    "price": 899,
    "originalPrice": 1199,
    "rating": 4.9,
    "reviews": 171,
    "popularityScore": 93,
    "salesCount": 380,
    "releaseOrder": 36,
    "sizes": [
      "Standard"
    ],
    "colors": [
      {
        "name": "Gold & Obsidian Tint",
        "family": "Black",
        "hex": "#101010"
      },
      {
        "name": "Champagne Tortoise",
        "family": "Champagne",
        "hex": "#E8DCC5"
      }
    ],
    "brand": "Imperio Heritage",
    "image": "assets/images/accessories/sunglasses-noir-gold.jpg",
    "gallery": [
      "assets/images/accessories/sunglasses-noir-gold.jpg",
      "assets/images/accessories/sunglasses-gold.jpg"
    ],
    "collections": [
      "old-money",
      "imperial-elite"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": false,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 20,
    "fabric": "UV400 Polarized Lenses & Gold-Plated Frame",
    "description": "Architectural square sunglasses housed in an SS IMPERIO velvet presentation case."
  },
  {
    "id": "acc-fashion-cufflinks",
    "name": "Royal Crest Cufflink & Pocket Square Set",
    "gender": "accessories",
    "category": "Fashion Accessories",
    "price": 599,
    "originalPrice": 799,
    "rating": 4.9,
    "reviews": 129,
    "popularityScore": 88,
    "salesCount": 360,
    "releaseOrder": 32,
    "sizes": [
      "Gift Box"
    ],
    "colors": [
      {
        "name": "Burgundy & Gold",
        "family": "Maroon",
        "hex": "#541D2B"
      },
      {
        "name": "Ivory & Gold",
        "family": "Ivory",
        "hex": "#F5F0E6"
      }
    ],
    "brand": "Imperio Privé",
    "image": "assets/images/accessories/belt-gold-buckle.jpg",
    "gallery": [
      "assets/images/accessories/belt-gold-buckle.jpg",
      "assets/images/accessories/wallet-obsidian.jpg"
    ],
    "collections": [
      "royal",
      "imperial-elite"
    ],
    "isNewArrival": false,
    "isTrending": false,
    "isBestSeller": true,
    "isPremiumCollection": false,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 32,
    "fabric": "Pure Mulberry Silk Pocket Square & Gold-Plated Cufflinks",
    "description": "Curated gifting box pairing gold-crested cufflinks with a hand-rolled silk pocket square."
  },
  {
    "id": "m-oversized-drop-tee",
    "name": "Noir Drop-Shoulder Oversized Tee",
    "gender": "men",
    "category": "Oversized T-shirts",
    "price": 499,
    "originalPrice": 799,
    "rating": 4.9,
    "reviews": 218,
    "popularityScore": 98,
    "salesCount": 720,
    "releaseOrder": 45,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Jet Black",
        "family": "Black",
        "hex": "#101010"
      },
      {
        "name": "Champagne",
        "family": "Champagne",
        "hex": "#E8D5B5"
      }
    ],
    "brand": "Imperio Urban",
    "image": "assets/images/men/tshirt-black.jpg",
    "gallery": [
      "assets/images/men/tshirt-black.jpg",
      "assets/images/men/hoodie-noir.jpg"
    ],
    "collections": [
      "streetwear",
      "summer",
      "most-popular"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": false,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 30,
    "fabric": "260 GSM Heavyweight Combed Cotton",
    "description": "Relaxed oversized streetwear tee featuring a clean drop shoulder and subtle metallic gold crest print."
  },
  {
    "id": "m-linen-riviera-shirt",
    "name": "Amalfi Ivory Pure Linen Shirt",
    "gender": "men",
    "category": "Linen Shirts",
    "price": 949,
    "originalPrice": 1299,
    "rating": 4.9,
    "reviews": 184,
    "popularityScore": 96,
    "salesCount": 510,
    "releaseOrder": 44,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Ivory",
        "family": "Ivory",
        "hex": "#F8F5EE"
      },
      {
        "name": "Champagne",
        "family": "Champagne",
        "hex": "#E8D5B5"
      }
    ],
    "brand": "SS Imperio Atelier",
    "image": "assets/images/men/shirt-ivory.jpg",
    "gallery": [
      "assets/images/men/shirt-ivory.jpg",
      "assets/images/men/trousers-pleated.jpg"
    ],
    "collections": [
      "old-money",
      "summer",
      "most-popular"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 22,
    "fabric": "100% Breathable European Flax Linen",
    "description": "Breezy tailored linen shirt crafted for effortless warm-weather elegance and resort evenings."
  },
  {
    "id": "m-baggy-selvedge-jeans",
    "name": "Atelier Charcoal Baggy Jeans",
    "gender": "men",
    "category": "Baggy Jeans",
    "price": 1199,
    "originalPrice": 1599,
    "rating": 4.8,
    "reviews": 152,
    "popularityScore": 94,
    "salesCount": 410,
    "releaseOrder": 43,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Charcoal",
        "family": "Charcoal",
        "hex": "#292929"
      },
      {
        "name": "Jet Black",
        "family": "Black",
        "hex": "#101010"
      }
    ],
    "brand": "Imperio Urban",
    "image": "assets/images/men/trousers-pleated.jpg",
    "gallery": [
      "assets/images/men/trousers-pleated.jpg",
      "assets/images/men/hoodie-noir.jpg"
    ],
    "collections": [
      "streetwear",
      "most-popular"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": false,
    "isPremiumCollection": false,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 18,
    "fabric": "12.5 oz Wide-Cut Cotton Denim",
    "description": "Relaxed straight-baggy denim silhouette with clean pocket stitching and brushed gold rivets."
  },
  {
    "id": "m-cargo-utility-pants",
    "name": "Monarch Tailored Cargo Pants",
    "gender": "men",
    "category": "Cargo Pants",
    "price": 999,
    "originalPrice": 1399,
    "rating": 4.8,
    "reviews": 138,
    "popularityScore": 92,
    "salesCount": 385,
    "releaseOrder": 42,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Charcoal",
        "family": "Charcoal",
        "hex": "#292929"
      },
      {
        "name": "Jet Black",
        "family": "Black",
        "hex": "#101010"
      }
    ],
    "brand": "Imperio Urban",
    "image": "assets/images/men/trousers-pleated.jpg",
    "gallery": [
      "assets/images/men/trousers-pleated.jpg",
      "assets/images/men/tshirt-black.jpg"
    ],
    "collections": [
      "streetwear",
      "winter"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": false,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 20,
    "fabric": "Heavy Stretch Cotton Twill",
    "description": "Refined six-pocket cargo trousers with concealed gussets and sleek tapered cuffs."
  },
  {
    "id": "m-imperial-sweatshirt",
    "name": "Crest Heavyweight Fleece Sweatshirt",
    "gender": "men",
    "category": "Sweatshirts",
    "price": 899,
    "originalPrice": 1199,
    "rating": 4.9,
    "reviews": 164,
    "popularityScore": 93,
    "salesCount": 440,
    "releaseOrder": 41,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Jet Black",
        "family": "Black",
        "hex": "#101010"
      },
      {
        "name": "Ivory",
        "family": "Ivory",
        "hex": "#F8F5EE"
      }
    ],
    "brand": "Imperio Urban",
    "image": "assets/images/men/hoodie-noir.jpg",
    "gallery": [
      "assets/images/men/hoodie-noir.jpg",
      "assets/images/men/tshirt-black.jpg"
    ],
    "collections": [
      "winter",
      "streetwear"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": false,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 25,
    "fabric": "380 GSM Brushed French Terry",
    "description": "Minimalist crew-neck winter sweatshirt finished with ribbed cuffs and subtle champagne-gold crest."
  },
  {
    "id": "m-heritage-coord-set",
    "name": "Regent Velvet-Trimmed Co-ord Set",
    "gender": "men",
    "category": "Co-ord Sets",
    "price": 1499,
    "originalPrice": 1999,
    "rating": 4.9,
    "reviews": 129,
    "popularityScore": 94,
    "salesCount": 310,
    "releaseOrder": 40,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Ivory",
        "family": "Ivory",
        "hex": "#F8F5EE"
      },
      {
        "name": "Jet Black",
        "family": "Black",
        "hex": "#101010"
      }
    ],
    "brand": "Imperio Heritage",
    "image": "assets/images/men/shirt-ivory.jpg",
    "gallery": [
      "assets/images/men/shirt-ivory.jpg",
      "assets/images/men/trousers-pleated.jpg"
    ],
    "collections": [
      "old-money",
      "summer",
      "festive"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": false,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": true,
    "stock": 14,
    "fabric": "Textured Linen-Cotton Two-Piece Set",
    "description": "Coordinated overshirt and drawstring tailored trousers crafted for resort luxury and festive evenings."
  },
  {
    "id": "w-champagne-crop-top",
    "name": "Aurelia Champagne Ribbed Crop Top",
    "gender": "women",
    "category": "Crop Tops",
    "price": 449,
    "originalPrice": 699,
    "rating": 4.8,
    "reviews": 196,
    "popularityScore": 95,
    "salesCount": 610,
    "releaseOrder": 45,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Champagne",
        "family": "Champagne",
        "hex": "#E8D5B5"
      },
      {
        "name": "Ivory",
        "family": "Ivory",
        "hex": "#F8F5EE"
      }
    ],
    "brand": "SS Imperio Atelier",
    "image": "assets/images/women/top-champagne.jpg",
    "gallery": [
      "assets/images/women/top-champagne.jpg",
      "assets/images/products/casual-overshirt.jpg"
    ],
    "collections": [
      "summer",
      "streetwear",
      "most-popular"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": false,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 28,
    "fabric": "Stretch Modal Satin Knit",
    "description": "Sculpting cropped silhouette with luminous champagne sheen—ideal with high-rise wide denim."
  },
  {
    "id": "w-oversized-atelier-tee",
    "name": "Imperio Ivory Oversized Boxy Tee",
    "gender": "women",
    "category": "Oversized T-shirts",
    "price": 479,
    "originalPrice": 699,
    "rating": 4.8,
    "reviews": 158,
    "popularityScore": 92,
    "salesCount": 490,
    "releaseOrder": 44,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Ivory",
        "family": "Ivory",
        "hex": "#F8F5EE"
      },
      {
        "name": "Jet Black",
        "family": "Black",
        "hex": "#101010"
      }
    ],
    "brand": "Imperio Urban",
    "image": "assets/images/products/casual-overshirt.jpg",
    "gallery": [
      "assets/images/products/casual-overshirt.jpg",
      "assets/images/women/jeans-wide.jpg"
    ],
    "collections": [
      "summer",
      "streetwear"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": false,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 32,
    "fabric": "220 GSM Combed Supima Cotton",
    "description": "Effortless boxy oversized fit finished with tonal crest embroidery for elevated off-duty days."
  },
  {
    "id": "w-ivory-casual-shirt",
    "name": "Riviera Relaxed Poplin Casual Shirt",
    "gender": "women",
    "category": "Casual Shirts",
    "price": 799,
    "originalPrice": 1099,
    "rating": 4.8,
    "reviews": 132,
    "popularityScore": 90,
    "salesCount": 360,
    "releaseOrder": 43,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Champagne",
        "family": "Champagne",
        "hex": "#E8D5B5"
      },
      {
        "name": "Ivory",
        "family": "Ivory",
        "hex": "#F8F5EE"
      }
    ],
    "brand": "SS Imperio Atelier",
    "image": "assets/images/products/coord-champagne.jpg",
    "gallery": [
      "assets/images/products/coord-champagne.jpg",
      "assets/images/products/casual-overshirt.jpg"
    ],
    "collections": [
      "old-money",
      "summer"
    ],
    "isNewArrival": true,
    "isTrending": false,
    "isBestSeller": true,
    "isPremiumCollection": false,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 21,
    "fabric": "Crisp Breathable Cotton Poplin",
    "description": "Relaxed boyfriend-cut casual shirt tailored with pearlized buttons and French cuffs."
  },
  {
    "id": "w-baggy-atelier-jeans",
    "name": "Sovereign Dark Wash Baggy Jeans",
    "gender": "women",
    "category": "Baggy Jeans",
    "price": 1249,
    "originalPrice": 1599,
    "rating": 4.8,
    "reviews": 141,
    "popularityScore": 93,
    "salesCount": 375,
    "releaseOrder": 42,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Indigo",
        "family": "Indigo",
        "hex": "#232834"
      },
      {
        "name": "Jet Black",
        "family": "Black",
        "hex": "#101010"
      }
    ],
    "brand": "Imperio Urban",
    "image": "assets/images/women/jeans-wide.jpg",
    "gallery": [
      "assets/images/women/jeans-wide.jpg",
      "assets/images/products/casual-overshirt.jpg"
    ],
    "collections": [
      "streetwear",
      "most-popular"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": false,
    "isPremiumCollection": false,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 19,
    "fabric": "Organic Cotton Relaxed Denim",
    "description": "Ultra-modern relaxed baggy fit with high-waisted tailoring and gold-tone waist button."
  },
  {
    "id": "w-velvet-party-wear",
    "name": "Empress Velvet Cocktail Party Gown",
    "gender": "women",
    "category": "Party Wear",
    "price": 1899,
    "originalPrice": 2499,
    "rating": 5,
    "reviews": 215,
    "popularityScore": 98,
    "salesCount": 530,
    "releaseOrder": 45,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Jet Black",
        "family": "Black",
        "hex": "#101010"
      },
      {
        "name": "Champagne",
        "family": "Champagne",
        "hex": "#E8D5B5"
      }
    ],
    "brand": "Imperio Privé",
    "image": "assets/images/products/dress-velvet.jpg",
    "gallery": [
      "assets/images/products/dress-velvet.jpg",
      "assets/images/women/dress-satin.jpg"
    ],
    "collections": [
      "festive",
      "royal",
      "imperial-elite",
      "most-popular"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": true,
    "stock": 12,
    "fabric": "Couture Stretch Velvet with Gold Clasp",
    "description": "Show-stopping party wear silhouette sculpted for evening galas, cocktail nights, and celebrations."
  },
  {
    "id": "w-casual-summer-dress",
    "name": "Solstice Ivory Linen Casual Dress",
    "gender": "women",
    "category": "Casual Dresses",
    "price": 949,
    "originalPrice": 1249,
    "rating": 4.8,
    "reviews": 147,
    "popularityScore": 91,
    "salesCount": 390,
    "releaseOrder": 41,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Ivory",
        "family": "Ivory",
        "hex": "#F8F5EE"
      },
      {
        "name": "Champagne",
        "family": "Champagne",
        "hex": "#E8D5B5"
      }
    ],
    "brand": "SS Imperio Atelier",
    "image": "assets/images/products/coord-champagne.jpg",
    "gallery": [
      "assets/images/products/coord-champagne.jpg",
      "assets/images/women/top-champagne.jpg"
    ],
    "collections": [
      "summer",
      "old-money"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": false,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 24,
    "fabric": "Airy Cotton-Linen Blend",
    "description": "Breezy tailored daytime midi dress with clean waist definition for brunch and summer getaways."
  },
  {
    "id": "w-atelier-winter-hoodie",
    "name": "Monarch Noir Cropped Crest Hoodie",
    "gender": "women",
    "category": "Hoodies",
    "price": 1099,
    "originalPrice": 1399,
    "rating": 4.9,
    "reviews": 173,
    "popularityScore": 94,
    "salesCount": 440,
    "releaseOrder": 43,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Jet Black",
        "family": "Black",
        "hex": "#101010"
      },
      {
        "name": "Charcoal",
        "family": "Charcoal",
        "hex": "#292929"
      }
    ],
    "brand": "Imperio Urban",
    "image": "assets/images/men/hoodie-noir.jpg",
    "gallery": [
      "assets/images/men/hoodie-noir.jpg",
      "assets/images/women/jeans-wide.jpg"
    ],
    "collections": [
      "winter",
      "streetwear"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": false,
    "isPremiumCollection": false,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 19,
    "fabric": "380 GSM Plush Loopback Fleece",
    "description": "Cozy luxury winter hoodie embroidered with our brushed metallic gold emblem."
  },
  {
    "id": "acc-leather-weekender",
    "name": "Leather Weekender",
    "gender": "accessories",
    "category": "Handbags",
    "price": 2499,
    "originalPrice": 3299,
    "rating": 4.9,
    "reviews": 168,
    "popularityScore": 95,
    "salesCount": 390,
    "releaseOrder": 42,
    "sizes": [
      "Cabin Carry (45L)"
    ],
    "colors": [
      {
        "name": "Obsidian Pebbled Black",
        "family": "Black",
        "hex": "#101010"
      }
    ],
    "brand": "SS Imperio Atelier",
    "image": "assets/images/accessories/leather-weekender-noir.jpg",
    "gallery": [
      "assets/images/accessories/leather-weekender-noir.jpg",
      "assets/images/accessories/handbag-royal.jpg"
    ],
    "collections": [
      "winter",
      "royal",
      "old-money",
      "most-popular"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 14,
    "fabric": "Full-Grain Pebbled Leatherette & Brushed Metal Hardware",
    "description": "Structured black cabin weekender duffle bag crafted with reinforced twin handles and detachable shoulder strap."
  },
  {
    "id": "m-velvet-bomber",
    "name": "Velvet Bomber Jacket",
    "gender": "men",
    "category": "Jackets",
    "price": 2299,
    "originalPrice": 2999,
    "rating": 4.9,
    "reviews": 184,
    "popularityScore": 94,
    "salesCount": 420,
    "releaseOrder": 43,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Royal Noir Velvet",
        "family": "Black",
        "hex": "#101010"
      }
    ],
    "brand": "Imperio Privé",
    "image": "assets/images/men/velvet-bomber-noir.jpg",
    "gallery": [
      "assets/images/men/velvet-bomber-noir.jpg",
      "assets/images/men/blazer-velvet.jpg"
    ],
    "collections": [
      "winter",
      "imperial-elite",
      "most-popular"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 16,
    "fabric": "Plush Cotton-Silk Evening Velvet",
    "description": "Architectural noir velvet bomber jacket tailored with metallic zipper hardware and ribbed cuff trims."
  },
  {
    "id": "m-cashmere-overcoat",
    "name": "Cashmere Overcoat",
    "gender": "men",
    "category": "Jackets",
    "price": 2999,
    "originalPrice": 3999,
    "rating": 5.0,
    "reviews": 152,
    "popularityScore": 96,
    "salesCount": 310,
    "releaseOrder": 44,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Deep Charcoal",
        "family": "Charcoal",
        "hex": "#292929"
      }
    ],
    "brand": "SS Imperio Atelier",
    "image": "assets/images/men/cashmere-overcoat-noir.jpg",
    "gallery": [
      "assets/images/men/cashmere-overcoat-noir.jpg",
      "assets/images/men/bandhgala-maroon.jpg"
    ],
    "collections": [
      "winter",
      "old-money",
      "royal",
      "limited-edition"
    ],
    "isNewArrival": true,
    "isTrending": true,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": true,
    "isDeal": true,
    "isLimitedEdition": true,
    "stock": 10,
    "fabric": "Brushed Cashmere-Wool Heavyweight Blend",
    "description": "Tailored single-breasted winter overcoat sculpted with notch lapels and satin-lined interior."
  },
  {
    "id": "m-merino-sweater",
    "name": "Merino Wool Sweater",
    "gender": "men",
    "category": "Sweatshirts",
    "price": 1399,
    "originalPrice": 1899,
    "rating": 4.8,
    "reviews": 146,
    "popularityScore": 91,
    "salesCount": 410,
    "releaseOrder": 45,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Midnight Navy",
        "family": "Navy",
        "hex": "#1B2436"
      }
    ],
    "brand": "Imperio Heritage",
    "image": "assets/images/men/merino-sweater-navy.jpg",
    "gallery": [
      "assets/images/men/merino-sweater-navy.jpg",
      "assets/images/men/hoodie-noir.jpg"
    ],
    "collections": [
      "winter",
      "old-money"
    ],
    "isNewArrival": true,
    "isTrending": false,
    "isBestSeller": true,
    "isPremiumCollection": true,
    "isRoyalExclusive": false,
    "isDeal": true,
    "isLimitedEdition": false,
    "stock": 22,
    "fabric": "Extra-Fine Combed Merino Wool Knit",
    "description": "Breathable heavyweight crew-neck merino sweater finished with ribbed collar and cuffs."
  }
];

  global.SS_IMPERIO_DATA = {
    CATEGORY_GROUPS,
    COLLECTION_INFO,
    PRODUCTS
  };
})(window);
