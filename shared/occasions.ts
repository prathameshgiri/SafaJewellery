export interface Occasion {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  description: string;
}

export const occasions: Occasion[] = [
  { 
    id: "bridal",
    name: "Bridal", 
    subtitle: "Make your special day unforgettable", 
    image: "/images/category_necklaces_1784223954109.png",
    description: "Our bridal collection features stunning, intricately designed pieces that complete your wedding look with unmatched elegance and grace."
  },
  { 
    id: "office",
    name: "Office", 
    subtitle: "Subtle elegance for the workplace", 
    image: "/images/category_pendants_1784223985583.png",
    description: "Minimalist and sophisticated jewellery designed to add a touch of class to your professional attire without being overwhelming."
  },
  { 
    id: "casual",
    name: "Casual", 
    subtitle: "Everyday pieces that shine", 
    image: "/images/category_bracelets_1784223963988.png",
    description: "Comfortable, versatile, and stylish pieces perfect for everyday wear, adding a subtle sparkle to your daily life."
  },
  { 
    id: "party",
    name: "Party", 
    subtitle: "Steal the spotlight tonight", 
    image: "/images/category_earrings_1784223943012.png",
    description: "Bold, glamorous, and eye-catching jewellery designed to make you the center of attention at any celebration."
  },
];
