
export interface Product {
  id: number;
  name: string;
  price: number;
  original: number;
  image: string;
  rating: number;
  reviews: number;
  badge?: string;
  category: string;
  description?: string;
  inStock?: boolean;
}

export const products: Product[] = [
  // Rings
  {
    id: 1,
    name: "Gold Plated Ring",
    price: 15000,
    original: 18000,
    image: "/images/prod_ring_1_1784224185894.png",
    rating: 4.5,
    reviews: 120,
    category: "Rings",
    description: "A beautifully crafted gold plated ring for everyday wear."
  },
  {
    id: 2,
    name: "Diamond Engagement Ring",
    price: 85000,
    original: 95000,
    image: "/images/prod_ring_2_1784224195932.png",
    rating: 4.9,
    reviews: 84,
    badge: "Trending",
    category: "Rings",
    description: "A sparkling diamond engagement ring on a classic band."
  },
  {
    id: 3,
    name: "Platinum Band Ring",
    price: 45000,
    original: 50000,
    image: "/images/prod_ring_3_1784224206382.png",
    rating: 4.7,
    reviews: 56,
    category: "Rings",
    description: "A sleek and elegant platinum band for a minimalist look."
  },
  // Earrings
  {
    id: 4,
    name: "Diamond Stud Earrings",
    price: 28000,
    original: 35000,
    image: "/images/prod_earring_1_1784224215716.png",
    rating: 4.9,
    reviews: 512,
    badge: "Best Seller",
    category: "Earrings",
    description: "Sparkling diamond stud earrings crafted for perfection and everyday elegance."
  },
  {
    id: 5,
    name: "Traditional Gold Jhumkas",
    price: 32000,
    original: 38000,
    image: "/images/prod_earring_2_1784224224885.png",
    rating: 4.8,
    reviews: 245,
    category: "Earrings",
    description: "Classic gold jhumka earrings perfect for festive occasions."
  },
  {
    id: 6,
    name: "Platinum Emerald Drop Earrings",
    price: 65000,
    original: 75000,
    image: "/images/prod_earring_3_1784224234073.png",
    rating: 5.0,
    reviews: 112,
    badge: "Premium",
    category: "Earrings",
    description: "Exquisite platinum drop earrings featuring precious emeralds."
  },
  // Necklaces
  {
    id: 7,
    name: "Gold Rani Haar",
    price: 45000,
    original: 55000,
    image: "/images/prod_necklace_1_1784224244561.png",
    rating: 4.8,
    reviews: 324,
    badge: "New",
    category: "Necklaces",
    description: "A traditional Gold Rani Haar that brings royal elegance to your special occasions."
  },
  {
    id: 8,
    name: "Kundan Choker Necklace",
    price: 52000,
    original: 60000,
    image: "/images/category_necklaces_1784223954109.png",
    rating: 4.7,
    reviews: 198,
    category: "Necklaces",
    description: "An exquisite Kundan Choker necklace perfect for bridal wear."
  },
  {
    id: 9,
    name: "Diamond Tennis Necklace",
    price: 125000,
    original: 140000,
    image: "/images/category_necklaces_1784223954109.png",
    rating: 4.9,
    reviews: 156,
    badge: "Premium",
    category: "Necklaces",
    description: "A brilliant diamond tennis necklace for sophisticated charm."
  },
  // Bracelets
  {
    id: 10,
    name: "Pearl Bracelet",
    price: 18500,
    original: 22000,
    image: "/images/category_bracelets_1784223963988.png",
    rating: 4.7,
    reviews: 189,
    badge: "Trending",
    category: "Bracelets",
    description: "A delicate pearl bracelet that adds a touch of grace to any outfit."
  },
  {
    id: 11,
    name: "Rose Gold Bangle",
    price: 24000,
    original: 28000,
    image: "/images/category_bracelets_1784223963988.png",
    rating: 4.6,
    reviews: 145,
    category: "Bracelets",
    description: "A classic rose gold bangle for everyday stackable style."
  },
  {
    id: 12,
    name: "Diamond Tennis Bracelet",
    price: 85000,
    original: 95000,
    image: "/images/category_bracelets_1784223963988.png",
    rating: 4.9,
    reviews: 210,
    badge: "Bestseller",
    category: "Bracelets",
    description: "A stunning diamond tennis bracelet crafted in 18k white gold."
  },
  // Mangalsutras
  {
    id: 13,
    name: "Classic Mangalsutra",
    price: 32000,
    original: 40000,
    image: "/images/category_mangalsutras_1784223975741.png",
    rating: 5.0,
    reviews: 456,
    badge: "Featured",
    category: "Mangalsutras",
    description: "An auspicious mangalsutra designed with modern aesthetics and traditional values."
  },
  {
    id: 14,
    name: "Modern Diamond Mangalsutra",
    price: 45000,
    original: 52000,
    image: "/images/category_mangalsutras_1784223975741.png",
    rating: 4.8,
    reviews: 312,
    category: "Mangalsutras",
    description: "A sleek, modern mangalsutra featuring a brilliant diamond pendant."
  },
  {
    id: 15,
    name: "Traditional Gold Mangalsutra",
    price: 38000,
    original: 45000,
    image: "/images/category_mangalsutras_1784223975741.png",
    rating: 4.7,
    reviews: 198,
    category: "Mangalsutras",
    description: "A traditional long gold mangalsutra with intricate detailing."
  },
  // Pendants
  {
    id: 16,
    name: "Diamond Pendant",
    price: 25000,
    original: 30000,
    image: "/images/category_pendants_1784223985583.png",
    rating: 4.8,
    reviews: 210,
    badge: "Trending",
    category: "Pendants",
    description: "A minimalist diamond pendant for a subtle sparkle."
  },
  {
    id: 17,
    name: "Gold Coin Pendant",
    price: 18000,
    original: 21000,
    image: "/images/category_pendants_1784223985583.png",
    rating: 4.5,
    reviews: 145,
    category: "Pendants",
    description: "A classic 22k gold coin pendant, perfect for daily wear."
  },
  {
    id: 18,
    name: "Ruby Heart Pendant",
    price: 35000,
    original: 42000,
    image: "/images/category_pendants_1784223985583.png",
    rating: 4.9,
    reviews: 178,
    badge: "Bestseller",
    category: "Pendants",
    description: "A romantic heart-shaped pendant featuring a stunning natural ruby."
  }
];

export const categories = [
  { name: "Rings", image: "/images/category_rings_1784223933715.png" },
  { name: "Earrings", image: "/images/category_earrings_1784223943012.png" },
  { name: "Necklaces", image: "/images/category_necklaces_1784223954109.png" },
  { name: "Bracelets", image: "/images/category_bracelets_1784223963988.png" },
  { name: "Mangalsutras", image: "/images/category_mangalsutras_1784223975741.png" },
  { name: "Pendants", image: "/images/category_pendants_1784223985583.png" },
];



export const testimonials = [
  {
    name: "Priya Sharma",
    location: "Mumbai",
    text: "Absolutely stunning jewellery! The quality and craftsmanship exceeded my expectations. Every piece feels like it was made just for me.",
    rating: 5,
    product: "Gold Rani Haar",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
  },
  {
    name: "Anjali Patel",
    location: "Delhi",
    text: "Best shopping experience ever. Fast delivery, beautiful packaging, and the customer service team went above and beyond!",
    rating: 5,
    product: "Diamond Earrings",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Anjali",
  },
  {
    name: "Neha Verma",
    location: "Bangalore",
    text: "The bridal collection is truly divine. My wedding day looked absolutely perfect thanks to Sifa. Everyone complimented my jewellery!",
    rating: 5,
    product: "Bridal Set",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Neha",
  },
];

export interface User {
  id: string;
  name: string;
  email: string;
  joinedAt: string;
}

export const users: User[] = [
  { id: "u1", name: "Ravi Kumar", email: "ravi.kumar@example.com", joinedAt: "2026-07-10T10:00:00Z" },
  { id: "u2", name: "Sneha Patil", email: "sneha.p@example.com", joinedAt: "2026-07-11T14:30:00Z" },
  { id: "u3", name: "Amit Sharma", email: "amit.sharma99@example.com", joinedAt: "2026-07-12T09:15:00Z" },
  { id: "u4", name: "Kavya Singh", email: "kavya.s@example.com", joinedAt: "2026-07-13T16:45:00Z" },
  { id: "u5", name: "Vikram Desai", email: "vikram.d@example.com", joinedAt: "2026-07-14T11:20:00Z" },
];

export interface Order {
  id: string;
  userId: string;
  customerName: string;
  total: number;
  status: "Pending" | "Shipped" | "Delivered" | "Cancelled";
  date: string;
}

export const orders: Order[] = [
  { id: "ORD-001", userId: "u1", customerName: "Ravi Kumar", total: 45000, status: "Delivered", date: "2026-07-10T11:30:00Z" },
  { id: "ORD-002", userId: "u3", customerName: "Amit Sharma", total: 28000, status: "Shipped", date: "2026-07-12T10:00:00Z" },
  { id: "ORD-003", userId: "u2", customerName: "Sneha Patil", total: 18500, status: "Pending", date: "2026-07-13T15:20:00Z" },
  { id: "ORD-004", userId: "u4", customerName: "Kavya Singh", total: 77000, status: "Pending", date: "2026-07-14T09:10:00Z" },
];

export interface NewsletterSubscriber {
  id: string;
  email: string;
  subscribedAt: string;
}

export const newsletterSubscribers: NewsletterSubscriber[] = [
  { id: "ns1", email: "fashion.lover@example.com", subscribedAt: "2026-07-01T08:00:00Z" },
  { id: "ns2", email: "gold.investor@example.com", subscribedAt: "2026-07-05T12:30:00Z" },
  { id: "ns3", email: "wedding.planner@example.com", subscribedAt: "2026-07-08T18:45:00Z" },
  { id: "ns4", email: "daily.deals@example.com", subscribedAt: "2026-07-12T20:10:00Z" },
];
