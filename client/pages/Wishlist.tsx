import { useState } from "react";
import { Link } from "react-router-dom";
import { Star, Heart, ShoppingCart, Share2, Trash2 } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

interface WishlistItem {
  id: number;
  name: string;
  price: number;
  original: number;
  image: string;
  rating: number;
  reviews: number;
}

export default function Wishlist() {
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([
    {
      id: 1,
      name: "Gold Rani Haar",
      price: 45000,
      original: 55000,
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=300&auto=format",
      rating: 4.8,
      reviews: 324,
    },
    {
      id: 3,
      name: "Pearl Bracelet",
      price: 18500,
      original: 22000,
      image: "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?q=80&w=300&auto=format",
      rating: 4.7,
      reviews: 189,
    },
  ]);

  const removeFromWishlist = (id: number) => {
    setWishlistItems((items) => items.filter((item) => item.id !== id));
  };

  const addToCart = (item: WishlistItem) => {
    removeFromWishlist(item.id);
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
            <span className="text-foreground font-medium">Wishlist</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {wishlistItems.length > 0 ? (
          <>
            <div className="flex items-center justify-between mb-8">
              <h1 className="heading-lg">My Wishlist</h1>
              <p className="text-muted-foreground text-sm">
                {wishlistItems.length} item{wishlistItems.length !== 1 ? "s" : ""}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishlistItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow border border-border"
                >
                  {/* Image */}
                  <Link to={`/product/${item.id}`} className="block">
                    <div className="relative overflow-hidden bg-gray-100 h-64 cursor-pointer">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                        {Math.round(((item.original - item.price) / item.original) * 100)}% off
                      </span>
                    </div>
                  </Link>

                  {/* Details */}
                  <div className="p-4">
                    <Link
                      to={`/product/${item.id}`}
                      className="hover:text-primary transition-colors"
                    >
                      <h3 className="font-semibold text-foreground mb-2 line-clamp-2">
                        {item.name}
                      </h3>
                    </Link>

                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(item.rating)
                                ? "fill-gold-400 text-gold-400"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        ({item.reviews})
                      </span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-lg font-bold text-foreground">
                        ₹{item.price.toLocaleString()}
                      </span>
                      <span className="text-sm text-muted-foreground line-through">
                        ₹{item.original.toLocaleString()}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="space-y-3">
                      <button
                        onClick={() => addToCart(item)}
                        className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold py-3 rounded-lg hover:opacity-90 transition-opacity"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        Add to Cart
                      </button>

                      <div className="flex gap-3">
                        <button className="flex-1 flex items-center justify-center gap-2 border border-border text-foreground py-2 rounded-lg hover:border-primary transition-colors">
                          <Share2 className="w-4 h-4" />
                          <span className="text-sm">Share</span>
                        </button>
                        <button
                          onClick={() => removeFromWishlist(item.id)}
                          className="flex-1 flex items-center justify-center gap-2 border border-destructive text-destructive py-2 rounded-lg hover:bg-destructive hover:text-white transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span className="text-sm">Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <h2 className="heading-md mb-6">Continue Exploring</h2>
              <Link to="/shop" className="text-primary hover:underline font-medium">
                → Browse More Products
              </Link>
            </div>
          </>
        ) : (
          <div className="text-center py-16">
            <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-6 opacity-50" />
            <h2 className="heading-lg mb-4">Your wishlist is empty</h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Save your favorite pieces to your wishlist and purchase them whenever you're ready.
            </p>
            <Link to="/shop" className="btn-primary inline-flex">
              Explore Products
            </Link>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
