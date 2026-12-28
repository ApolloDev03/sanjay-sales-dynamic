/* =========================================================
   SITE DATA
   All repeated content of the home page lives here so the
   inner pages can reuse it (menu, footer, product lists…).
========================================================= */

export interface NavItem {
  title: string;
  href: string;
}

export interface ProductCategory {
  title: string;
  image: string;
  href: string;
}

export interface HeroSlide {
  image: string;
  alt: string;
  kickerIcon: string;
  kicker: string;
  /* heading is split in 3 parts: before / highlighted <span> / after */
  titleStart: string;
  titleHighlight: string;
  titleEnd: string;
  text: string;
  buttonText: string;
  buttonHref: string;
}

export interface CounterItem {
  icon: string;
  value: number;
  label: string;
}

export interface SocialLink {
  label: string;
  href: string;
  /* bootstrap-icons class (top bar) */
  biIcon: string;
  /* font-awesome class (footer) */
  faIcon: string;
}

export const CONTACT = {
  phone: "+91 93749 91103",
  phoneHref: "tel:+919374991103",
  email: "san_shah120@yahoo.com",
  emailHref: "mailto:san_shah120@yahoo.com",
  address:
    "10, Mangal Estate, Nr, Chakudia Mahadev Temple, Rakhial, Ahmedabad - 380023.",
  catalogue: "/assets/pdf/sanjay-sales-catalogue.pdf",
};

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "Facebook", href: "#", biIcon: "bi bi-facebook", faIcon: "fa-brands fa-facebook-f" },
  { label: "Instagram", href: "#", biIcon: "bi bi-instagram", faIcon: "fa-brands fa-instagram" },
  { label: "LinkedIn", href: "#", biIcon: "bi bi-linkedin", faIcon: "fa-brands fa-linkedin-in" },
  { label: "YouTube", href: "#", biIcon: "bi bi-youtube", faIcon: "fa-brands fa-youtube" },
];

/* ---------------------------------------------------------
   ROUTES
   Change these when the inner pages are created.
--------------------------------------------------------- */
export const ROUTES = {
  home: "/",
  about: "/about",
  products: "/products",
  gallery: "/gallery",
  blog: "/blog",
  contact: "/contact",
};

/* Main menu items (Products is rendered separately with the mega menu) */
export const NAV_BEFORE_PRODUCTS: NavItem[] = [
  { title: "Home", href: ROUTES.home },
  { title: "About Us", href: ROUTES.about },
];

export const NAV_AFTER_PRODUCTS: NavItem[] = [
  { title: "Gallery", href: ROUTES.gallery },
  { title: "Blog", href: ROUTES.blog },
  { title: "Contact Us", href: ROUTES.contact },
];

const IMG = "/assets/images/categories";

/* Categories shown in the header mega menu */
export const MEGA_MENU_CATEGORIES: ProductCategory[] = [
  { title: "Welding Machines", image: `${IMG}/welding-machine.jpg`, href: "/products" },
  { title: "CNC Cutting Machines", image: `${IMG}/cnc-cutting-machine.jpg`, href: "#" },
  { title: "Plasma Cutting", image: `${IMG}/plasma-cutting.jpg`, href: "#" },
  { title: "Power Tools", image: `${IMG}/power-tools.jpg`, href: "#" },
  { title: "Hand Tools", image: `${IMG}/hand-tools.jpg`, href: "#" },
  { title: "Safety PPE", image: `${IMG}/safety-ppe.png`, href: "#" },
  { title: "Hand Gloves", image: `${IMG}/hand-gloves.jpg`, href: "#" },
  { title: "Cut-off Wheels", image: `${IMG}/cut-off-wheel.jpg`, href: "#" },
  { title: "Grinding Wheels", image: `${IMG}/grinding-wheels.jpeg`, href: "#" },
  { title: "Measuring Tools", image: `${IMG}/measuring-instrument-tools.jpg`, href: "#" },
  { title: "Plain Wheel", image: `${IMG}/plain-wheels.jpg`, href: "#" },
  { title: "Pulling & Lifting Materials", image: `${IMG}/lifting-material.jpg`, href: "#" },
  { title: "Welding Electrodes", image: `${IMG}/welding-electrodes.jpg`, href: "#" },
  { title: "Accessories", image: `${IMG}/accessories.jpg`, href: "#" },
];

/* Categories shown in the home page category slider */
export const HOME_CATEGORIES: ProductCategory[] = [
  { title: "Welding Machines", image: `${IMG}/welding-machine.jpg`, href: "/products" },
  { title: "CNC Cutting Machines", image: `${IMG}/cnc-cutting-machine.jpg`, href: "#" },
  { title: "Plasma Cutting", image: `${IMG}/plasma-cutting.jpg`, href: "#" },
  { title: "Power Tools", image: `${IMG}/power-tools.jpg`, href: "#" },
  { title: "Hand Tools", image: `${IMG}/hand-tools.jpg`, href: "#" },
  { title: "Safety PPE", image: `${IMG}/safety-ppe.png`, href: "#" },
  { title: "Hand Gloves", image: `${IMG}/hand-gloves.jpg`, href: "#" },
  { title: "Cut-off Wheels", image: `${IMG}/cut-off-wheel.jpg`, href: "#" },
  { title: "Grinding Wheels", image: `${IMG}/grinding-wheels.jpeg`, href: "#" },
  { title: "Measuring Tools", image: `${IMG}/measuring-instrument-tools.jpg`, href: "#" },
  { title: "Welding Electrodes", image: `${IMG}/welding-electrodes.jpg`, href: "#" },
  { title: "Accessories", image: `${IMG}/accessories.jpg`, href: "#" },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    image: "/assets/images/hero-7.jpg",
    alt: "Industrial Welding Equipment and Machines",
    kickerIcon: "fa-solid fa-industry",
    kicker: "ADVANCED WELDING EQUIPMENT",
    titleStart: "Powering",
    titleHighlight: "Welding",
    titleEnd: "Excellence.",
    text: "Advanced welding machines engineered for precision, reliability and superior performance across industrial and professional applications.",
    buttonText: "Explore Products",
    buttonHref: `${ROUTES.products}?category=welding-machines`,
  },
  {
    image: "/assets/images/hero2.jpg",
    alt: "Premium Welding Electrodes, Wires and Consumables",
    kickerIcon: "fa-solid fa-bolt",
    kicker: "ELECTRODES • WELDING WIRES • CONSUMABLES",
    titleStart: "Stronger Welds.",
    titleHighlight: "Superior",
    titleEnd: "Performance.",
    text: "Explore our extensive range of welding electrodes, filler wires, welding flux and premium consumables designed for consistent weld quality, exceptional strength and reliable industrial performance.",
    buttonText: "Explore Products",
    buttonHref: `${ROUTES.products}?category=welding-electrodes`,
},
  {
    image: "/assets/images/hero3.jpg",
    alt: "Industrial Cutting and Grinding Abrasives",
    kickerIcon: "fa-solid fa-gears",
    kicker: "CUTTING • GRINDING • ABRASIVES",
    titleStart: "Precision",
    titleHighlight: "In Every",
    titleEnd: "Finish.",
    text: "High-performance cutting discs, grinding wheels and abrasive solutions designed for superior finishing, accuracy and industrial productivity.",
    buttonText: "Explore Products",
    buttonHref: `${ROUTES.products}?category=grinding-wheel`,
  },
  {
    image: "/assets/images/hero4.jpg",
    alt: "Industrial Welding Electrodes and Consumables",
    kickerIcon: "fa-solid fa-bolt",
    kicker: "WELDING CONSUMABLES",
    titleStart: "Stronger Welds.",
    titleHighlight: "Superior",
    titleEnd: "Results.",
    text: "Premium welding electrodes, filler wires, welding flux and consumables for consistent weld quality, dependable strength and professional performance.",
    buttonText: "Explore Products",
    buttonHref: `${ROUTES.products}?category=welding-cutting-accessories`,
  },
];

export const COUNTERS: CounterItem[] = [
  { icon: "fa-solid fa-calendar-check", value: 40, label: "Years Experience" },
  { icon: "fa-solid fa-boxes-stacked", value: 5000, label: "Products Supplied" },
  { icon: "fa-solid fa-users", value: 1000, label: "Satisfied Clients" },
  { icon: "fa-solid fa-handshake", value: 25, label: "Trusted Brands" },
];

export const CLIENT_LOGOS: string[] = Array.from(
  { length: 8 },
  (_, i) => `/assets/images/clients/logo-${i + 1}.jpg`
);

export const FOOTER_QUICK_LINKS: NavItem[] = [
  { title: "Home", href: ROUTES.home },
  { title: "About Us", href: "/about" },
  // { title: "Our Products", href: "#" },
  { title: "Gallery", href: "/gallery" },
  { title: "Blog", href: "/blog" },
  { title: "Contact Us", href: "/contact" },
];

export const FOOTER_PRODUCT_LINKS: NavItem[] = [
  { title: "Welding Machines", href: "#" },
  { title: "CNC Cutting Machines", href: "#" },
  { title: "Plasma Cutting", href: "#" },
  { title: "Power Tools", href: "#" },
  { title: "Safety PPE", href: "#" },
  { title: "Accessories", href: "#" },
];
