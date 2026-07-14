import { useState } from "react";
import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingCart as ShoppingCartIcon } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export default function Cart() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 1,
      name: "Gold Rani Haar",
      price: 45000,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=200&auto=format",
    },
    {
      id: 2,
      name: "Diamond Earrings",
      price: 28000,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=200&auto=format",
    },
  ]);

  const [couponCode, setCouponCode] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id: number) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 1000 ? 0 : 100;
  const taxRate = 0.05;
  const tax = Math.round(subtotal * taxRate);
  const discount = couponApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount + tax + shipping;

  const applyCoupon = () => {
    if (couponCode.toLowerCase() === "safa10") {
      setCouponApplied(true);
    } else {
      setCouponApplied(false);
    }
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
            <span className="text-foreground font-medium">Shopping Cart</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {cartItems.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <h1 className="heading-lg mb-8">Shopping Cart</h1>

              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-lg border border-border p-6 flex gap-6"
                  >
                    {/* Image */}
                    <Link to={`/product/${item.id}`} className="flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-24 h-24 rounded-lg object-cover hover:opacity-80 transition-opacity cursor-pointer"
                      />
                    </Link>

                    {/* Details */}
                    <div className="flex-1">
                      <Link
                        to={`/product/${item.id}`}
                        className="font-semibold text-foreground hover:text-primary transition-colors block mb-2"
                      >
                        {item.name}
                      </Link>
                      <p className="text-lg font-bold text-foreground mb-4">
                        ₹{item.price.toLocaleString()}
                      </p>

                      {/* Quantity Control */}
                      <div className="flex items-center gap-4">
                        <div className="flex items-center border border-border rounded-md">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="px-3 py-2 hover:bg-gold-50 transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="px-4 py-2 border-l border-r border-border">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="px-3 py-2 hover:bg-gold-50 transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeItem(item.id)}
                          className="ml-auto text-destructive hover:opacity-70 transition-opacity flex items-center gap-2"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span className="text-sm">Remove</span>
                        </button>
                      </div>
                    </div>

                    {/* Item Total */}
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground mb-2">Total</p>
                      <p className="text-xl font-bold text-foreground">
                        ₹{(item.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Coupon Section */}
              <div className="mt-8 bg-gold-50 rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-4">
                  Have a Coupon Code?
                </h3>
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="Enter coupon code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-1 px-4 py-3 border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <button
                    onClick={applyCoupon}
                    className="px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity"
                  >
                    Apply
                  </button>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Try: <span className="font-semibold text-foreground">SAFA10</span> for 10% off
                </p>
                {couponApplied && (
                  <p className="text-green-600 text-sm mt-2 font-semibold">
                    ✓ Coupon applied successfully!
                  </p>
                )}
              </div>

              {/* Continue Shopping */}
              <div className="mt-8">
                <Link
                  to="/shop"
                  className="text-primary hover:underline font-medium"
                >
                  ← Continue Shopping
                </Link>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg border border-border p-6 sticky top-20">
                <h2 className="heading-md mb-6">Order Summary</h2>

                <div className="space-y-4 mb-6 pb-6 border-b border-border">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toLocaleString()}</span>
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span>-₹{discount.toLocaleString()}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-muted-foreground">
                    <span>Tax (5%)</span>
                    <span>₹{tax.toLocaleString()}</span>
                  </div>

                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping</span>
                    <span>
                      {shipping === 0 ? (
                        <span className="text-green-600 font-semibold">Free</span>
                      ) : (
                        `₹${shipping}`
                      )}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-center mb-8">
                  <span className="font-semibold text-foreground">Total</span>
                  <span className="text-3xl font-bold text-primary">
                    ₹{total.toLocaleString()}
                  </span>
                </div>

                <Link
                  to="/checkout"
                  className="block w-full bg-primary text-primary-foreground font-semibold py-4 rounded-lg hover:opacity-90 transition-opacity mb-3 text-center"
                >
                  Proceed to Checkout
                </Link>

                <button className="w-full border-2 border-border text-foreground font-semibold py-3 rounded-lg hover:border-primary transition-colors">
                  Continue Shopping
                </button>

                {/* Trust Badges */}
                <div className="mt-6 space-y-3 pt-6 border-t border-border">
                  <p className="text-xs text-muted-foreground text-center">
                    ✓ Secure checkout
                  </p>
                  <p className="text-xs text-muted-foreground text-center">
                    ✓ 30-day returns
                  </p>
                  <p className="text-xs text-muted-foreground text-center">
                    ✓ Free returns
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-16">
            <ShoppingCartIcon className="w-16 h-16 text-muted-foreground mx-auto mb-6 opacity-50" />
            <h2 className="heading-lg mb-4">Your cart is empty</h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Explore our beautiful collection of jewellery and add your favorite pieces to cart.
            </p>
            <Link to="/shop" className="btn-primary inline-flex">
              Start Shopping
            </Link>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
