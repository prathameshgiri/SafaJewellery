import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Star, Heart, ShoppingCart, Filter, X, ChevronDown } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { cn } from "@/lib/utils";
import { products as sharedProducts } from "../../shared/data";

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
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Breadcrumb */}
      <div className="bg-gold-50 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-muted-foreground hover:text-primary">
              Home
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground font-medium">{categoryName}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters */}
          <div
            className={cn(
              "md:w-64 flex-shrink-0",
              isFilterOpen
                ? "fixed inset-0 z-40 bg-white md:relative md:bg-transparent md:inset-auto"
                : "hidden md:block"
            )}
          >
            {isFilterOpen && (
              <div className="flex items-center justify-between p-4 md:hidden border-b border-border">
                <h3 className="font-semibold text-foreground">Filters</h3>
                <button
                  onClick={() => setIsFilterOpen(false)}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            )}

            <div className="p-4 md:p-0 space-y-6 md:sticky md:top-20">
              {/* Price Filter */}
              <div>
                <h3 className="font-semibold text-foreground mb-4">Price</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm text-muted-foreground">
                      ₹{priceRange[0].toLocaleString()} - ₹
                      {priceRange[1].toLocaleString()}
                    </label>
                    <input
                      type="range"
                      min="5000"
                      max="100000"
                      step="1000"
                      value={priceRange[1]}
                      onChange={(e) =>
                        setPriceRange([priceRange[0], parseInt(e.target.value)])
                      }
                      className="w-full h-2 bg-gold-200 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* Color Filter */}
              <div>
                <h3 className="font-semibold text-foreground mb-4">Color</h3>
                <div className="space-y-2">
                  {colors.map((color) => (
                    <label key={color} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedColors.includes(color)}
                        onChange={() => toggleColor(color)}
                        className="w-4 h-4 rounded border-border accent-primary"
                      />
                      <span className="text-sm text-muted-foreground">
                        {color}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Material Filter */}
              <div>
                <h3 className="font-semibold text-foreground mb-4">Material</h3>
                <div className="space-y-2">
                  {materials.map((material) => (
                    <label key={material} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedMaterials.includes(material)}
                        onChange={() => toggleMaterial(material)}
                        className="w-4 h-4 rounded border-border accent-primary"
                      />
                      <span className="text-sm text-muted-foreground">
                        {material}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              {(selectedColors.length > 0 ||
                selectedMaterials.length > 0 ||
                priceRange[1] !== 100000) && (
                <button
                  onClick={() => {
                    setSelectedColors([]);
                    setSelectedMaterials([]);
                    setPriceRange([5000, 100000]);
                  }}
                  className="w-full px-4 py-2 border border-border text-foreground rounded-md hover:bg-gold-50 transition-colors text-sm font-medium"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>

          {/* Products Section */}
          <div className="flex-1">
            {/* Header with Sort */}
            <div className="flex items-center justify-between mb-8 gap-4">
              <div>
                <h1 className="heading-md">{categoryName}</h1>
                <p className="text-muted-foreground text-sm mt-1">
                  {filteredProducts.length} products
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsFilterOpen(!isFilterOpen)}
                  className="md:hidden flex items-center gap-2 px-4 py-2 border border-border rounded-md text-foreground hover:bg-gold-50 transition-colors"
                >
                  <Filter className="w-4 h-4" />
                  Filters
                </button>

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
                  <Link key={product.id} to={`/product/${product.id}`}>
                    <div
                      className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow group cursor-pointer"
                      onMouseEnter={() => setIsHovering(product.id)}
                      onMouseLeave={() => setIsHovering(null)}
                    >
                      {/* Image */}
                      <div className="relative overflow-hidden bg-gray-100 h-80 sm:h-96">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                          {Math.round(
                            ((product.original - product.price) /
                              product.original) *
                              100
                          )}
                          % off
                        </span>

                      </div>

                      {/* Details */}
                      <div className="p-4">
                        <p className="text-xs text-muted-foreground mb-2">
                          {product.material}
                        </p>
                        <h3 className="font-semibold text-foreground mb-2 line-clamp-2">
                          {product.name}
                        </h3>

                        {/* Rating */}
                        <div className="flex items-center gap-2 mb-3">
                          <div className="flex gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < Math.floor(product.rating)
                                    ? "fill-gold-400 text-gold-400"
                                    : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-xs text-muted-foreground">
                            ({product.reviews})
                          </span>
                        </div>

                        {/* Price */}
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold text-foreground">
                            ₹{product.price.toLocaleString()}
                          </span>
                          <span className="text-sm text-muted-foreground line-through">
                            ₹{product.original.toLocaleString()}
                          </span>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2 mt-4">
                          <button 
                            onClick={(e) => e.preventDefault()}
                            className="flex-1 bg-primary text-primary-foreground py-2.5 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity"
                          >
                            Buy Now
                          </button>
                          <button 
                            onClick={(e) => e.preventDefault()}
                            className="flex-1 border border-primary text-primary py-2.5 rounded-lg text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
                          >
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  </Link>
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

      <Footer />
    </div>
  );
}
