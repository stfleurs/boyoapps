export type ProductStatus = "live" | "development" | "concept";

export type Product = {
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  longDescription: string;
  website?: string;
  // Dedicated websites are linked directly; never create a duplicate work detail page.
  externalOnly?: boolean;
  // Canonical marketing website, with EN root and FR subdirectory.
  standaloneWebsite?: boolean;
  googlePlay?: string;
  iconColor: string;
  capabilities: string[];
  featured: boolean;
  status: ProductStatus;
  heroImage?: string;
};

export const products: Product[] = [
  {
    slug: "vendrex-pos",
    name: "Vendrex",
    category: "POS & Business Management",
    shortDescription:
      "Complete POS and inventory management software with offline support, multi-currency operations and business management tools.",
    longDescription:
      "Boyo Apps developed Vendrex to help businesses manage sales, inventory, customers, employees and reporting from a modern mobile and web platform.",
    website: "https://vendrex.store/",
    googlePlay: "https://play.google.com/store/apps/details?id=vendrex.pos",
    iconColor: "#2563eb",
    capabilities: [
      "POS",
      "Inventory",
      "Multi-currency",
      "Offline functionality",
      "Barcode scanning",
      "Purchase orders",
      "Employee management",
      "Reporting",
      "Android",
      "Web",
    ],
    featured: true,
    status: "live",
  },
  {
    slug: "tally-cart",
    name: "Tally Cart",
    category: "Shopping & Budget Application",
    shortDescription:
      "Shared grocery lists and budget tracking with real-time collaboration, shelf-price scanning and shopping totals.",
    longDescription:
      "Tally Cart makes grocery shopping collaborative and budget-aware with real-time list sharing, price tracking, and expense management.",
    website: "https://tallycart.org/",
    googlePlay:
      "https://play.google.com/store/apps/details?hl=en_IN&id=tally.cart",
    iconColor: "#059669",
    capabilities: [
      "Real-time collaboration",
      "Price tracking",
      "Barcode scanning",
      "Offline functionality",
      "Budget tracking",
      "Shopping lists",
      "Internationalization",
      "Android",
    ],
    featured: true,
    status: "live",
  },
  {
    slug: "solar-align",
    name: "Solar Align Pro",
    category: "Solar Optimization",
    shortDescription:
      "Solar panel alignment and ROI tools using device sensors, location data and specialized calculations.",
    longDescription:
      "Solar Align Pro helps solar energy professionals and enthusiasts optimize panel positioning using device sensors and location-based calculations.",
    website: "https://solaralign.app/",
    googlePlay: "https://play.google.com/store/apps/details?id=com.solaralign",
    iconColor: "#0f172a",
    capabilities: [
      "Device sensors",
      "Location-based calculations",
      "ROI analysis",
      "Solar panel positioning",
      "Android",
      "Offline functionality",
    ],
    featured: true,
    status: "live",
  },
  {
    slug: "receet-pro",
    name: "Receet Pro",
    category: "Personal Finance",
    shortDescription:
      "Personal finance management with receipt scanning, multi-currency tracking, budgets and financial insights.",
    longDescription:
      "Receet Pro simplifies personal finance by combining receipt scanning, multi-currency expense tracking, and budgeting in one application.",
    website: "https://receetpro.web.app/",
    googlePlay: "https://play.google.com/store/apps/details?id=receet.pro",
    iconColor: "#0d9488",
    capabilities: [
      "Receipt scanning",
      "Multi-currency tracking",
      "Budget management",
      "Financial insights",
      "Expense categorization",
      "Android",
    ],
    featured: true,
    status: "live",
  },
  {
    slug: "gqrly",
    name: "GQRLY",
    category: "QR Code Analytics",
    shortDescription:
      "QR code generation and analytics platform with real-time tracking and campaign management.",
    longDescription:
      "GQRLY provides QR code generation with detailed analytics, scan tracking, and campaign management for businesses.",
    website: "https://gqrly.cc/",
    googlePlay: "https://play.google.com/store/apps/details?id=qrtrack.hub",
    iconColor: "#7c3aed",
    capabilities: [
      "QR code generation",
      "Scan analytics",
      "Campaign management",
      "Real-time tracking",
      "Web",
    ],
    featured: false,
    status: "live",
  },
  {
    slug: "next-up",
    website: "https://boyoapps-next-up.web.app/",
    standaloneWebsite: true,
    name: "NeXT Up",
    category: "Productivity",
    shortDescription:
      "Cross-device reminder and productivity application with cloud synchronization.",
    longDescription:
      "NeXT Up keeps you organized across devices with smart reminders, task management, and seamless cloud sync.",
    googlePlay: "https://play.google.com/store/apps/details?hl=en&id=com.next.up",
    iconColor: "#1e3a5f",
    capabilities: [
      "Task management",
      "Smart reminders",
      "Cloud synchronization",
      "Cross-device",
      "Android",
    ],
    featured: false,
    status: "live",
  },
  {
    slug: "boyomart",
    name: "BoyoMart",
    category: "Marketplace",
    shortDescription:
      "Local buy-and-sell marketplace with listings, location-based discovery, messaging and search.",
    longDescription:
      "BoyoMart is a local marketplace platform connecting buyers and sellers with location-based discovery, in-app messaging, and powerful search.",
    website: "https://boyomart--boyomart-prod.us-east4.hosted.app/",
    googlePlay: "https://play.google.com/store/apps/details?id=com.boyomart.app",
    iconColor: "#e11d48",
    status: "live",
    capabilities: [
      "Listings",
      "Location-based discovery",
      "In-app messaging",
      "Search & filtering",
      "Seller profiles",
      "Android",
    ],
    featured: false,
  },
  {
    "slug": "solar-merge",
    "name": "Solar Merge",
    "category": "Strategy Puzzle",
    "shortDescription": "Connect and merge matching energy tiles, plan your moves and chase a higher score.",
    "longDescription": "A solar-themed strategy puzzle for Android. Grow your energy grid through tile merges while making room for the next move.",
    "website": "https://solargridgame.web.app/",
    "googlePlay": "https://play.google.com/store/apps/details?id=com.solar.merge",
    "iconColor": "#d97706",
    "capabilities": [
      "Merge matching tiles",
      "Plan moves on a crowded grid",
      "Unlock new energy-themed tile forms",
      "Android"
    ],
    "featured": false,
    "status": "live"
  },
  {
    "slug": "powerwave",
    website: "https://boyoapps-powerwave.web.app/",
    standaloneWebsite: true,
    "name": "PowerWave",
    "category": "Charging & Battery Diagnostics",
    "shortDescription": "See live battery current, estimate charging power and compare your chargers and cables.",
    "longDescription": "PowerWave helps Android users understand charging performance with live readings, charging tests, previous sessions and comparison tools.",
    "googlePlay": "https://play.google.com/store/apps/details?id=com.powerwave.app",
    "iconColor": "#0284c7",
    "capabilities": [
      "Live net battery current",
      "Estimated charging power",
      "Charger and cable tests",
      "Session history",
      "Home-screen widget"
    ],
    "featured": false,
    "status": "live"
  },
  {
    "slug": "duct-tape-protocol",
    website: "https://boyoapps-duct-tape.web.app/",
    standaloneWebsite: true,
    "name": "Duct Tape Protocol",
    "category": "Sci-Fi Repair Game",
    "shortDescription": "Keep a malfunctioning spaceship together with tape, tools and quick thinking.",
    "longDescription": "Play as Chief Nadine Baptiste and survive timed repairs aboard a supposedly indestructible spaceship.",
    "googlePlay": "https://play.google.com/store/apps/details?id=com.boyoapps.ducttapeprotocol",
    "iconColor": "#7c3aed",
    "capabilities": [
      "Timed repairs",
      "Gesture-based minigames",
      "Different ship rooms",
      "Daily shifts and badges",
      "Android"
    ],
    "featured": false,
    "status": "live"
  },
  {
    "slug": "ti-pwen-ti-kwa",
    website: "https://boyoapps-ti-pwen.web.app/",
    standaloneWebsite: true,
    "name": "Ti Pwen Ti Kwa",
    "category": "Five-in-a-Row Game",
    "shortDescription": "A Haitian notebook-inspired five-in-a-row game. Play solo or with a friend offline.",
    "longDescription": "Make a line of five dots or crosses in this strategy game inspired by school notebooks. The Android release is being prepared.",
    "iconColor": "#0f766e",
    "capabilities": [
      "Offline five-in-a-row",
      "Computer opponents",
      "Pass-and-play",
      "Classic, blitz and daily challenges",
      "Haitian Creole, English and French"
    ],
    "featured": false,
    "status": "development"
  },
  {
    "slug": "wovia-transit",
    "name": "Wovia Transit",
    "category": "Transit & Travel",
    "shortDescription": "Bus schedules, routes and maps for supported transit networks.",
    "longDescription": "Explore supported bus networks with Wovia Transit.",
    "website": "https://woviatransit.web.app/",
    "externalOnly": true,
    "googlePlay": "https://play.google.com/store/apps/details?id=com.stfleurs.com",
    "iconColor": "#0284c7",
    "capabilities": [
      "Transit routes",
      "Bus schedules",
      "Maps"
    ],
    "featured": false,
    "status": "live"
  },
  {
    "slug": "media-relay",
    "name": "Media Relay",
    "category": "Media Backup",
    "shortDescription": "Back up and organize chat media on Android.",
    "longDescription": "Keep track of chat media with Media Relay's backup tools for Android.",
    "website": "https://mediarelayapp.web.app/",
    "externalOnly": true,
    "googlePlay": "https://play.google.com/store/apps/details?id=media.relay.app",
    "iconColor": "#0f766e",
    "capabilities": [
      "Media backup",
      "Media management"
    ],
    "featured": false,
    "status": "live"
  },
  {
    "slug": "kalkil",
    "name": "Kalkil",
    "category": "Educational Game",
    "shortDescription": "Practice arithmetic and build confidence with a child-friendly, ad-free math game.",
    "longDescription": "Kalkil is an educational arithmetic game designed for children.",
    "website": "https://kalkil.pages.dev/",
    "externalOnly": true,
    "googlePlay": "https://play.google.com/store/apps/details?id=com.boyoapps.kalkil",
    "iconColor": "#ea580c",
    "capabilities": [
      "Math practice",
      "Ad-free learning"
    ],
    "featured": false,
    "status": "live"
  },
];

export const featuredProducts = products.filter((p) => p.featured);

export function standaloneUrl(product: Product, locale: string): string | undefined {
  if (!product.standaloneWebsite || !product.website) return undefined;
  return new URL(locale === "fr" ? "/fr/" : "/", product.website).href;
}
