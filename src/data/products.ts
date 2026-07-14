export interface Product {
  id: string;
  title: string;
  image: string;
  rating: number;
  currentPrice: number;
  originalPrice: number;
  discount: string;
  category: string;
}

export const productsData: Product[] = [
  // Trending Now
  {
    id: "t1",
    title: "Tulip Crystal Vine Bracelet",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    rating: 5.00,
    currentPrice: 519,
    originalPrice: 1039,
    discount: "50% OFF",
    category: "Trending"
  },
  {
    id: "t2",
    title: "Radiant Butterfly Tassel Necklace",
    image: "https://images.unsplash.com/photo-1599643478514-4a820c56a820?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    rating: 4.72,
    currentPrice: 699,
    originalPrice: 910,
    discount: "23% OFF",
    category: "Trending"
  },
  {
    id: "t3",
    title: "Elegant Pearl Drop Earrings",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    rating: 4.90,
    currentPrice: 899,
    originalPrice: 1499,
    discount: "40% OFF",
    category: "Trending"
  },
  {
    id: "t4",
    title: "Classic Gold Chain 22Kt",
    image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    rating: 4.85,
    currentPrice: 1250,
    originalPrice: 1500,
    discount: "16% OFF",
    category: "Trending"
  },

  // Best Sellers
  {
    id: "b1",
    title: "Diamond Studded Ring",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b4549e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    rating: 4.95,
    currentPrice: 2500,
    originalPrice: 3000,
    discount: "15% OFF",
    category: "Best Seller"
  },
  {
    id: "b2",
    title: "Gold Floral Mangalsutra",
    image: "https://images.unsplash.com/photo-1602751584552-8ba73aad10ee?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    rating: 4.80,
    currentPrice: 3100,
    originalPrice: 4000,
    discount: "22% OFF",
    category: "Best Seller"
  },
  {
    id: "b3",
    title: "Emerald Teardrop Pendant",
    image: "https://images.unsplash.com/photo-1599643478514-4a820c56a820?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    rating: 4.88,
    currentPrice: 1850,
    originalPrice: 2200,
    discount: "15% OFF",
    category: "Best Seller"
  },
  {
    id: "b4",
    title: "Platinum Finish Bangle",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    rating: 4.75,
    currentPrice: 1450,
    originalPrice: 2000,
    discount: "27% OFF",
    category: "Best Seller"
  },

  // Dailywear
  {
    id: "d1",
    title: "Minimalist Gold Studs",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    rating: 4.60,
    currentPrice: 450,
    originalPrice: 600,
    discount: "25% OFF",
    category: "Dailywear"
  },
  {
    id: "d2",
    title: "Silver Infinity Bracelet",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    rating: 4.70,
    currentPrice: 599,
    originalPrice: 899,
    discount: "33% OFF",
    category: "Dailywear"
  },
  {
    id: "d3",
    title: "Rose Gold Daily Ring",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b4549e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    rating: 4.90,
    currentPrice: 799,
    originalPrice: 1200,
    discount: "33% OFF",
    category: "Dailywear"
  },
  {
    id: "d4",
    title: "Simple Chain with Star Pendant",
    image: "https://images.unsplash.com/photo-1602751584552-8ba73aad10ee?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    rating: 4.82,
    currentPrice: 950,
    originalPrice: 1350,
    discount: "29% OFF",
    category: "Dailywear"
  }
];

export interface Look {
  id: string;
  title: string;
  image: string;
  category: string;
}

export const looksData: Look[] = [
  {
    id: "l1",
    title: "Casual Elegance",
    image: "https://images.unsplash.com/photo-1599643478514-4a820c56a820?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    category: "Casual Wear"
  },
  {
    id: "l2",
    title: "Office Ready",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    category: "Office Wear"
  },
  {
    id: "l3",
    title: "Wedding Collection",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    category: "Bridal/Wedding"
  }
];
