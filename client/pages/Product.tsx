import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Star,
  Heart,
  ShoppingCart,
  Share2,
  Check,
  Truck,
  Repeat,
  Lock,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { products as sharedProducts } from "../../shared/data";

export default function Product() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Sample product data
  // Find product from shared data or use default if not found
  const foundProduct = sharedProducts.find(p => p.id.toString() === id);
  const product = foundProduct ? {
    id: foundProduct.id.toString(),
    name: foundProduct.name,
    category: foundProduct.category,
    price: foundProduct.price,
    original: foundProduct.original,
    rating: foundProduct.rating,
    reviews: foundProduct.reviews,
    inStock: true,
    sku: `SKU-${foundProduct.id}`,
    material: "22K Gold",
    weight: "45 grams",
    purity: "91.6%",
    design: "Traditional design with intricate craftsmanship",
    description: foundProduct.description || "A stunning piece that combines timeless elegance with modern design.",
    careInstructions: "Clean with soft cloth. Avoid harsh chemicals and extreme temperatures.",
    deliveryEstimate: "3-5 business days",
    returnPolicy: "30-day easy returns",
    images: [
      foundProduct.image,
      "https://images.unsplash.com/photo-1515562141207-6811bcb33338?q=80&w=800&auto=format",
    ],
    highlights: [
      "Certified authentic",
      "Lifetime authenticity guarantee",
      "Secure packaging",
    ],
  } : {
    id: id || "1",
    name: "Gold Rani Haar",
    category: "Rani Haar",
    price: 45000,
    original: 55000,
    rating: 4.8,
    reviews: 324,
    inStock: true,
    sku: "RH-GOLD-001",
    material: "22K Gold",
    weight: "45 grams",
    purity: "91.6%",
    design: "Traditional Rani Haar with intricate craftsmanship",
    description: "A stunning traditional Rani Haar that combines timeless elegance with modern design.",
    careInstructions: "Clean with soft cloth. Avoid harsh chemicals and extreme temperatures.",
    deliveryEstimate: "3-5 business days",
    returnPolicy: "30-day easy returns",
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format",
    ],
    highlights: ["Certified authentic"],
  };

  const relatedProducts = sharedProducts.filter(p => p.id.toString() !== id).slice(0, 3);

  const reviews = [
    {
      id: 1,
      author: "Priya Sharma",
      rating: 5,
      verified: true,
      title: "Absolutely stunning!",
      text: "Beautiful craftsmanship and fast delivery. Worth every penny!",
      date: "2 weeks ago",
      images: [
        "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=150&auto=format",
      ],
    },
    {
      id: 2,
      author: "Anjali Patel",
      rating: 5,
      verified: true,
      title: "Perfect for my wedding",
      text: "Exceeded my expectations. The quality and design are premium. Highly recommended!",
      date: "1 month ago",
      images: [],
    },
    {
      id: 3,
      author: "Neha Verma",
      rating: 4,
      verified: true,
      title: "Very good quality",
      text: "Great quality and authentic. Took 4 days to deliver. Satisfied!",
      date: "2 months ago",
      images: [],
    },
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex(
      (prev) => (prev - 1 + product.images.length) % product.images.length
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
            <Link
              to={`/category/${product.category.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-muted-foreground hover:text-primary"
            >
              {product.category}
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground font-medium">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Image Gallery */}
          <div>
            {/* Main Image */}
            <div className="relative bg-white rounded-lg overflow-hidden mb-4 h-96 sm:h-[500px] border border-border">
              <img
                src={product.images[currentImageIndex]}
                alt={product.name}
                className="w-full h-full object-cover"
              />

              {/* Image Navigation */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 p-2 rounded-full transition-all"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 p-2 rounded-full transition-all"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Gallery */}
            <div className="flex gap-3">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                    index === currentImageIndex
                      ? "border-primary"
                      : "border-border hover:border-gold-300"
                  }`}
                >
                  <img
                    src={image}
                    alt={`View ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div>
            <div className="mb-6">
              <p className="text-sm text-muted-foreground mb-2">
                {product.category}
              </p>
              <h1 className="heading-lg mb-4">{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating)
                          ? "fill-gold-400 text-gold-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-foreground font-medium">
                  {product.rating}
                </span>
                <span className="text-muted-foreground">
                  {product.reviews} reviews
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-3 mb-6 pb-6 border-b border-border">
                <span className="text-4xl font-bold text-foreground">
                  ₹{product.price.toLocaleString()}
                </span>
                <span className="text-xl text-muted-foreground line-through">
                  ₹{product.original.toLocaleString()}
                </span>
                <span className="ml-auto bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-bold">
                  {Math.round(
                    ((product.original - product.price) / product.original) *
                      100
                  )}
                  % off
                </span>
              </div>

              {/* Product Info */}
              <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-border">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">SKU</p>
                  <p className="font-semibold text-foreground">{product.sku}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Material</p>
                  <p className="font-semibold text-foreground">
                    {product.material}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Weight</p>
                  <p className="font-semibold text-foreground">
                    {product.weight}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Purity</p>
                  <p className="font-semibold text-foreground">
                    {product.purity}
                  </p>
                </div>
              </div>

              {/* Stock Status */}
              <div className="mb-6">
                {product.inStock ? (
                  <div className="flex items-center gap-2 text-green-600 font-medium mb-6">
                    <Check className="w-5 h-5" />
                    In Stock
                  </div>
                ) : (
                  <p className="text-red-600 font-medium mb-6">Out of Stock</p>
                )}

                {/* Quantity Selector */}
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-foreground font-medium">Quantity:</span>
                  <div className="flex items-center border border-border rounded-md">
                    <button
                      onClick={() =>
                        setQuantity((prev) => Math.max(1, prev - 1))
                      }
                      className="px-4 py-2 hover:bg-gold-50 transition-colors"
                    >
                      −
                    </button>
                    <span className="px-6 py-2 border-l border-r border-border">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity((prev) => prev + 1)}
                      className="px-4 py-2 hover:bg-gold-50 transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 mb-6">
                  <button className="flex-1 bg-primary text-primary-foreground font-semibold py-4 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                  </button>
                  <button
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    className={`px-6 py-4 border-2 rounded-lg transition-all ${
                      isWishlisted
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border text-foreground hover:border-primary"
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isWishlisted ? "fill-current" : ""}`} />
                  </button>
                  <button className="px-6 py-4 border-2 border-border text-foreground rounded-lg hover:border-primary transition-colors">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="space-y-3 pb-6 border-b border-border">
                {[
                  { icon: Truck, text: "Free shipping on orders above ₹1000" },
                  { icon: Repeat, text: "30-day easy returns" },
                  { icon: Lock, text: "Secure payment & authenticity guarantee" },
                ].map((badge, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <badge.icon className="w-5 h-5 text-primary flex-shrink-0" />
                    {badge.text}
                  </div>
                ))}
              </div>

              {/* Highlights */}
              <div className="mt-6">
                <h3 className="font-semibold text-foreground mb-3">
                  Why Choose This?
                </h3>
                <ul className="space-y-2">
                  {product.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mb-16">
          <div className="border-b border-border mb-8">
            <div className="flex gap-8">
              {["Description", "Reviews"].map((tab) => (
                <button
                  key={tab}
                  className="py-4 font-semibold text-foreground border-b-2 border-primary relative -mb-px"
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Description Tab */}
          <div className="mb-12">
            <h2 className="text-2xl font-serif font-bold text-foreground mb-4">
              About This Product
            </h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              {product.description}
            </p>

            <h3 className="font-semibold text-foreground mb-2 mt-6">
              Design Details
            </h3>
            <p className="text-muted-foreground mb-4">{product.design}</p>

            <h3 className="font-semibold text-foreground mb-2 mt-6">
              Care Instructions
            </h3>
            <p className="text-muted-foreground">{product.careInstructions}</p>
          </div>

          {/* Reviews Tab */}
          <div>
            <h2 className="text-2xl font-serif font-bold text-foreground mb-6">
              Customer Reviews
            </h2>

            <div className="space-y-6">
              {reviews.map((review) => (
                <div key={review.id} className="border-b border-border pb-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-semibold text-foreground">
                          {review.author}
                        </h4>
                        {review.verified && (
                          <span className="flex items-center gap-1 bg-green-50 text-green-700 text-xs px-2 py-1 rounded">
                            <Check className="w-3 h-3" />
                            Verified Purchase
                          </span>
                        )}
                      </div>
                      <div className="flex gap-1 mb-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating
                                ? "fill-gold-400 text-gold-400"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {review.date}
                    </span>
                  </div>

                  <h5 className="font-semibold text-foreground mb-2">
                    {review.title}
                  </h5>
                  <p className="text-muted-foreground text-sm mb-3">
                    {review.text}
                  </p>

                  {review.images.length > 0 && (
                    <div className="flex gap-2 mb-3">
                      {review.images.map((image, idx) => (
                        <img
                          key={idx}
                          src={image}
                          alt="Review"
                          className="w-16 h-16 rounded-md object-cover border border-border"
                        />
                      ))}
                    </div>
                  )}

                  <button className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Helpful (23)
                  </button>
                </div>
              ))}
            </div>

            <button className="mt-6 px-6 py-3 border-2 border-border text-foreground rounded-lg hover:border-primary transition-colors font-semibold">
              See All Reviews
            </button>

            {/* Write a Review Form */}
            <div className="mt-12 bg-gray-50 rounded-xl p-6 sm:p-8 border border-border">
              <h3 className="text-xl font-bold text-foreground mb-6">Write a Review</h3>
              <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); alert('Review submitted for moderation!'); }}>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Rating</label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button key={star} type="button" className="text-gray-300 hover:text-yellow-400 transition-colors">
                        <Star className="w-8 h-8 fill-current" />
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
                    <input type="text" placeholder="John Doe" required className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                    <input type="email" placeholder="john@example.com" required className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Review Title</label>
                  <input type="text" placeholder="Summarize your experience" required className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none" />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Review Details</label>
                  <textarea rows={4} placeholder="What did you like or dislike?" required className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"></textarea>
                </div>

                <button type="submit" className="bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-lg hover:opacity-90 transition-opacity">
                  Submit Review
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div>
          <h2 className="heading-lg mb-8">You Might Also Like</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((relProduct) => (
              <Link key={relProduct.id} to={`/product/${relProduct.id}`}>
                <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow group">
                  <div className="relative overflow-hidden bg-gray-100 h-80 md:h-96">
                    <img
                      src={relProduct.image}
                      alt={relProduct.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-foreground mb-2">
                      {relProduct.name}
                    </h3>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(relProduct.rating)
                                ? "fill-gold-400 text-gold-400"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        ({relProduct.reviews})
                      </span>
                    </div>
                    <p className="text-lg font-bold text-foreground">
                      ₹{relProduct.price.toLocaleString()}
                    </p>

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
        </div>
      </div>

      <Footer />
    </div>
  );
}
