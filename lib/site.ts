/**
 * Single source of truth for restaurant details, navigation and menu content.
 * Update values here; every section reads from this file.
 */

export const site = {
  name: "Lucknowi",
  tagline: "Taste of Tradition",
  operator: "The Food House",
  description:
    "Indian and Pakistani cooking on Khilji Road, Dhaka. Nihari, kebabs, dum biryani and Lucknowi galouti, served the traditional way.",
  address: {
    line1: "22, 15 Khilji Road",
    line2: "Dhaka 1207",
    full: "22, 15 Khilji Rd, Dhaka 1207",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Lucknowi+22%2C+15+Khilji+Rd%2C+Dhaka+1207",
  },
  phone: {
    display: "01643-400490",
    href: "tel:+8801643400490",
  },
  pricePerPerson: "৳200 to ৳1,000 per person",
  hours: [
    // TODO(client): confirm closing time for dinner service.
    { days: "Every day", service: "Lunch & dinner", time: "From 4:00 PM" },
    {
      days: "Thursday to Saturday",
      service: "Breakfast",
      time: "7:30 AM to 10:30 AM",
    },
  ],
  social: [
    { label: "Facebook", href: "https://www.facebook.com/LucknowiByTFH" },
    { label: "Instagram", href: "https://www.instagram.com/lucknowibytfh" },
  ],
  // TODO(client): replace each platform home page with Lucknowi's own listing
  // URL, and remove any platform the restaurant is not on.
  delivery: [
    { label: "Foodpanda", href: "https://www.foodpanda.com.bd/" },
    { label: "Foodi", href: "https://foodibd.com/" },
    { label: "Pathao Food", href: "https://food.pathao.com/" },
  ],
} as const;

export const navLinks = [
  { id: "story", label: "Our Story" },
  { id: "gallery", label: "Gallery" },
  { id: "dishes", label: "Signature Dishes" },
  { id: "breakfast", label: "Weekend Breakfast" },
  { id: "menu", label: "Full Menu" },
  { id: "contact", label: "Reservations" },
] as const;

export type Dish = {
  id: string;
  name: string;
  description: string;
  image: string;
  price?: number;
  note?: string;
};

/** Dishes photographed by the restaurant. Prices only where the printed menu lists them. */
export const signatureDishes: Dish[] = [
  {
    id: "beef-bihari-masala",
    name: "Beef Bihari Masala",
    description:
      "Tender beef in a dark, slow-reduced masala, finished with a swirl of cream.",
    image: "/images/dish-beef-bihari-masala.jpg",
    note: "New",
  },
  {
    id: "nalli-nihari",
    name: "Nalli Maghaz Nihari",
    description:
      "Beef shank and marrow in a deep nihari gravy, topped with ginger and green chilli.",
    image: "/images/dish-nalli-nihari.jpg",
    price: 320,
  },
  {
    id: "galouti-keema",
    name: "Lucknowi Chicken Galouti Keema",
    description:
      "Finely minced chicken cooked soft with Awadhi spices, served over a bed of cream. Serves two.",
    image: "/images/dish-galouti-keema.jpg",
    price: 350,
  },
  {
    id: "awadhi-biryani",
    name: "Beef Awadhi Biryani",
    description:
      "Long-grain basmati layered with beef and saffron, sealed and cooked dum style.",
    image: "/images/dish-awadhi-biryani.jpg",
    note: "New",
  },
  {
    id: "galouti-kofta",
    name: "Lucknowi Beef Galouti Kofta",
    description:
      "Melt-soft beef kofta in a rich, cream-swirled gravy. Serves two.",
    image: "/images/dish-galouti-kofta.jpg",
    price: 450,
  },
  {
    id: "beef-namkeen-gosht",
    name: "Beef Namkeen Gosht",
    description:
      "Tender beef cooked in a light, Pakistani-style salted gravy with ginger.",
    image: "/images/dish-beef-namkeen-gosht.jpg",
    note: "New",
  },
  {
    id: "layali-lubnan",
    name: "Layali Lubnan",
    description:
      "Chilled semolina pudding with cream, pistachio and dried rose petals.",
    image: "/images/dish-layali-lubnan.jpg",
    note: "Dessert",
  },
];

export const breakfastDishes = [
  {
    id: "bakri-ki-paya",
    name: "Bakri Ki Paya",
    description:
      "Goat trotters simmered in a spiced broth, finished with fried onion, coriander and julienned ginger.",
    image: "/images/feature-bakri-ki-paya.jpg",
  },
  {
    id: "saabzi-ki-bahaar",
    name: "Saabzi Ki Bahaar",
    description:
      "A seasonal mixed vegetable curry with a cream finish, served with fresh paratha.",
    image: "/images/feature-saabzi-ki-bahaar.jpg",
  },
] as const;

export type MenuItem = {
  name: string;
  price: number | null;
  serves?: string;
  recommended?: boolean;
  detail?: string;
};

export type MenuCategory = {
  id: string;
  title: string;
  subtitle: string;
  items: MenuItem[];
};

/** Transcribed from the printed Lucknowi menu. VAT applies as per government rules. */
export const menu: MenuCategory[] = [
  {
    id: "nihari",
    title: "Beef Ki Nihari",
    subtitle: "Slow-cooked nihari",
    items: [
      { name: "Nalli Maghaz Nihari", price: 320 },
      { name: "Special Gosht Nihari", price: 360, recommended: true },
      { name: "Special Siri Paya", price: 390, recommended: true },
    ],
  },
  {
    id: "masala",
    title: "Masala",
    subtitle: "Beef and chicken curries",
    items: [
      {
        name: "Lucknowi Beef Galouti Kofta",
        price: 450,
        serves: "Serves 2",
        recommended: true,
      },
      {
        name: "Lucknowi Chicken Galouti Keema",
        price: 350,
        serves: "Serves 2",
        recommended: true,
      },
      { name: "Chicken Karahi Tadka", price: 480, serves: "Serves 2" },
      {
        name: "Chicken Maharani",
        price: 490,
        serves: "Serves 2",
        recommended: true,
      },
    ],
  },
  {
    id: "kebab",
    title: "Kebab",
    subtitle: "From the tandoor",
    items: [
      { name: "Chicken Tandoori Kebab", price: 190, detail: "On the bone" },
      {
        name: "Chicken Lucknowi Tikka Kebab",
        price: 250,
        detail: "On the bone",
        recommended: true,
      },
      {
        name: "Chicken Tangri Kebab",
        price: 330,
        detail: "4 pieces, on the bone",
        recommended: true,
      },
      { name: "Chicken Tikka", price: 230, detail: "Boneless" },
      { name: "Chicken Reshmi Kebab", price: 250, detail: "Boneless" },
      { name: "Beef Seekh Kebab", price: 250, detail: "Boneless" },
    ],
  },
  {
    id: "rice",
    title: "Basmati Ki Khushboo",
    subtitle: "Dum rice",
    items: [
      {
        name: "Lucknowi Chicken Dum Karahi",
        price: 1050,
        serves: "Serves 3",
        recommended: true,
      },
      {
        name: "Maharaja Dum Polaw",
        price: 450,
        serves: "Serves 3",
        recommended: true,
      },
    ],
  },
  {
    id: "breads",
    title: "Tandoor Ki Roti",
    subtitle: "Breads",
    items: [
      { name: "Plain Naan", price: 40 },
      { name: "Butter Naan", price: 60 },
      { name: "Lachha Paratha", price: 50 },
    ],
  },
  {
    id: "vegetarian",
    title: "Vegetarian",
    subtitle: "Vegetable dishes",
    items: [
      { name: "Vegetable Dopiaza", price: 400 },
      { name: "Dhaba Wali Dal", price: 350 },
    ],
  },
  {
    id: "dessert",
    title: "Kesar Ki Mithaee",
    subtitle: "Desserts",
    items: [
      { name: "Kesar Badam Kulfi", price: 130, recommended: true },
      { name: "Kesar Kheer Malai", price: 80, recommended: true },
    ],
  },
  {
    id: "drinks",
    title: "Dil Ki Thandak",
    subtitle: "Drinks",
    items: [
      { name: "Punjabi Royal Faluda", price: 190, recommended: true },
      { name: "Punjabi Malai Lassi", price: 150, recommended: true },
      { name: "Soft Drinks", price: 60, detail: "Per glass" },
      { name: "Mineral Water", price: null, detail: "At MRP" },
    ],
  },
];

export const formatPrice = (price: number) =>
  `৳${price.toLocaleString("en-US")}`;
