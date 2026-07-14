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
  {
    id: 1,
    name: "Gold Rani Haar",
    price: 45000,
    original: 55000,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=400&auto=format",
    rating: 4.8,
    reviews: 324,
    badge: "New",
    category: "Necklaces",
    description: "A traditional Gold Rani Haar that brings royal elegance to your special occasions."
  },
  {
    id: 2,
    name: "Diamond Earrings",
    price: 28000,
    original: 35000,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=400&auto=format",
    rating: 4.9,
    reviews: 512,
    badge: "Best Seller",
    category: "Earrings",
    description: "Sparkling diamond earrings crafted for perfection and everyday elegance."
  },
  {
    id: 3,
    name: "Pearl Bracelet",
    price: 18500,
    original: 22000,
    image: "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?q=80&w=400&auto=format",
    rating: 4.7,
    reviews: 189,
    badge: "Trending",
    category: "Bracelets",
    description: "A delicate pearl bracelet that adds a touch of grace to any outfit."
  },
  {
    id: 4,
    name: "Mangalsutra",
    price: 32000,
    original: 40000,
    image: "https://images.unsplash.com/photo-1587979459197-2b5ed1ea6d66?q=80&w=400&auto=format",
    rating: 5.0,
    reviews: 456,
    badge: "Featured",
    category: "Mangalsutras",
    description: "An auspicious mangalsutra designed with modern aesthetics and traditional values."
  },
  {
    id: 5,
    name: "Gold Plated Ring",
    price: 15000,
    original: 18000,
    image: "https://images.unsplash.com/photo-1605100804763-247f67b2548e?q=80&w=400&auto=format",
    rating: 4.5,
    reviews: 120,
    category: "Rings",
    description: "A beautifully crafted gold plated ring for everyday wear."
  },
  {
    id: 6,
    name: "Diamond Pendant",
    price: 25000,
    original: 30000,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=400&auto=format",
    rating: 4.8,
    reviews: 210,
    badge: "Trending",
    category: "Pendants",
    description: "A minimalist diamond pendant for a subtle sparkle."
  }
];

export const categories = [
  { name: "Rings", image: "https://images.unsplash.com/photo-1605100804763-247f67b2548e?q=80&w=400&auto=format" },
  { name: "Earrings", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=400&auto=format" },
  { name: "Necklaces", image: "https://images.unsplash.com/photo-1515562141207-6811bcb33338?q=80&w=400&auto=format" },
  { name: "Bracelets", image: "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?q=80&w=400&auto=format" },
  { name: "Mangalsutras", image: "https://images.unsplash.com/photo-1587979459197-2b5ed1ea6d66?q=80&w=400&auto=format" },
  { name: "Pendants", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=400&auto=format" },
];

export const occasions = [
  { name: "Bridal", subtitle: "Make your special day unforgettable", image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=600&auto=format" },
  { name: "Office", subtitle: "Subtle elegance for the workplace", image: "https://images.unsplash.com/photo-1598560917505-59a3ad559071?q=80&w=600&auto=format" },
  { name: "Casual", subtitle: "Everyday pieces that shine", image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600&auto=format" },
  { name: "Party", subtitle: "Steal the spotlight tonight", image: "https://images.unsplash.com/photo-1515562141207-6811bcb33338?q=80&w=600&auto=format" },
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
