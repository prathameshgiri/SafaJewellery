import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Star, Heart, ShoppingCart, Filter, X, ChevronDown, ShoppingBag, ArrowLeft } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { cn } from "@/lib/utils";
import { products as sharedProducts } from "../../shared/data";

function ProductCard({ product }: { product: any }) {
  const [isHovering, setIsHovering] = useState(false);
  
  return (
    <Link to={`/product/${product.id}`} className="block">
      <div
        className="bg-white rounded-2xl border border-gray-200 p-3 flex flex-col group cursor-pointer hover:shadow-lg transition-all h-full"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <div className="relative rounded-xl overflow-hidden bg-gray-50 aspect-[4/5] mb-4">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <button 
            className="absolute top-3 right-3 p-1.5 text-gray-600 hover:text-red-500 transition-colors z-10"
            onClick={(e) => e.preventDefault()}
          >
            <Heart className="w-5 h-5 stroke-[1.5]" />
          </button>
          <button 
            className="absolute bottom-3 right-3 w-10 h-10 bg-[#1a1a1a] rounded-full flex items-center justify-center text-white hover:bg-[#333] transition-colors shadow-md z-10"
            onClick={(e) => e.preventDefault()}
          >
            <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        <div className="px-1 flex flex-col flex-grow">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-bold text-gray-900 text-[15px] leading-tight flex-1 pr-2 line-clamp-2">
              {product.name}
            </h3>
            <div className="flex items-center gap-1 shrink-0">
              <Star className="w-4 h-4 fill-[#d4a853] text-[#d4a853]" />
              <span className="text-[13px] font-bold text-gray-800">{product.rating ? product.rating.toFixed(2) : "4.50"}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2 mb-4 mt-auto">
            <span className="text-lg font-extrabold text-black">
              Rs.{product.price}
            </span>
            <span className="text-sm text-gray-400 line-through">
              Rs.{product.original}
            </span>
            {product.original && product.price && (
              <span className="bg-[#1a1a1a] text-[#d4a853] text-[10px] font-bold px-2 py-0.5 rounded-sm">
                {Math.round(((product.original - product.price) / product.original) * 100)}% OFF
              </span>
            )}
          </div>

          <hr className="border-gray-100 mb-4" />

          <div className="grid grid-cols-2 gap-3 pb-1">
            <button 
              onClick={(e) => e.preventDefault()}
              className="border border-[#1a1a1a] text-[#1a1a1a] font-semibold py-2.5 rounded-lg text-[13px] hover:bg-gray-100 transition-colors"
            >
              Add to Cart
            </button>
            <button 
              onClick={(e) => e.preventDefault()}
              className="bg-[#1a1a1a] text-white font-semibold py-2.5 rounded-lg text-[13px] hover:bg-[#333] transition-colors"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}

interface ShopProps {
  is1GramGoldRoute?: boolean;
}

export default function Shop({ is1GramGoldRoute }: ShopProps = {}) {
  const { category } = useParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState("latest");
  const [isHovering, setIsHovering] = useState<number | null>(null);

  // Filter states
  const [priceRange, setPriceRange] = useState([5000, 100000]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);

  const categoryName = is1GramGoldRoute
    ? "1 Gram Gold"
    : category
      ? category
          .split("-")
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(" ")
      : "All Products";

  // Sample products data
  const allProducts = sharedProducts.map((p, index) => ({
    ...p,
    color: p.name.includes("Gold") ? "Gold" : p.name.includes("Diamond") || p.name.includes("Pearl") ? "White" : "Rose Gold",
    material: p.name.includes("Gold") ? "22K Gold" : p.name.includes("Diamond") ? "Diamonds" : p.name.includes("Pearl") ? "Pearls" : "18K Gold",
    original: p.original || p.price * 1.2,
    rating: p.rating || 4.5,
    reviews: p.reviews || Math.floor(Math.random() * 500) + 50
  }));

  const colors = ["Gold", "White", "Rose Gold", "Green"];
  const materials = ["22K Gold", "18K Gold", "1 Gram Gold", "Diamonds", "Pearls", "Emerald"];

  // Filter products
  let filteredProducts = allProducts.filter((product) => {
    if (is1GramGoldRoute && product.material !== "1 Gram Gold") {
      return false;
    }
    const passesCategory =
      !category ||
      product.category.toLowerCase().replace(/\s+/g, "-") === category;
    const passesPrice =
      product.price >= priceRange[0] && product.price <= priceRange[1];
    const passesColor =
      selectedColors.length === 0 || selectedColors.includes(product.color);
    const passesMaterial =
      selectedMaterials.length === 0 ||
      selectedMaterials.includes(product.material);

    return passesCategory && passesPrice && passesColor && passesMaterial;
  });

  // Sort products
  if (sortBy === "price-low") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-high") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  } else if (sortBy === "popular") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => b.reviews - a.reviews
    );
  } else if (sortBy === "rating") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.rating - a.rating);
  }

  const toggleColor = (color: string) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );
  };

  const toggleMaterial = (material: string) => {
    setSelectedMaterials((prev) =>
      prev.includes(material)
        ? prev.filter((m) => m !== material)
        : [...prev, material]
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      {/* Breadcrumb / Back Link */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-[#d4a853] transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-xs font-medium tracking-wide uppercase">Back to Home</span>
          </Link>
        </div>
      </div>

      <main className="flex-grow">
        {/* Edge-to-Edge Hero Banner */}
        <div className="relative w-full h-[30vh] md:h-[40vh] flex flex-col items-center justify-center mb-12">
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#1c1915] via-[#12100e] to-[#0a0805]">
            {/* Subtle gold ambient glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-full bg-[#d4a853]/[0.08] rounded-full blur-[120px] pointer-events-none"></div>
          </div>
          
          <div className="relative z-10 text-center px-6 flex flex-col items-center w-full">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#d4a853]/70"></div>
              <span className="text-[#d4a853] tracking-[0.4em] text-xs md:text-sm font-medium uppercase">
                Explore Our Collection
              </span>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#d4a853]/70"></div>
            </div>

            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white tracking-wider">
              {categoryName}
            </h1>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Products Section */}
          <div className="flex-1 w-full">
            {/* Header with Sort */}
            <div className="flex items-center justify-between mb-8 gap-4">
              <div>
                <h1 className="heading-md">{categoryName}</h1>
                <p className="text-muted-foreground text-sm mt-1">
                  {filteredProducts.length} products
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none px-4 py-2 pr-8 border border-border rounded-md text-foreground bg-white hover:bg-gold-50 transition-colors cursor-pointer"
                  >
                    <option value="latest">Latest</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="popular">Most Popular</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                  <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-muted-foreground" />
                </div>
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-muted-foreground mb-4">
                  No products match your filters
                </p>
                <button
                  onClick={() => {
                    setSelectedColors([]);
                    setSelectedMaterials([]);
                    setPriceRange([5000, 100000]);
                  }}
                  className="text-primary hover:underline font-medium"
                >
                  Clear filters and try again
                </button>
              </div>
            )}
          </div>
        </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
