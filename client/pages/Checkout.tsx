import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronDown,
  Check,
  Lock,
  Truck,
  MapPin,
  CreditCard,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function Checkout() {
  const [step, setStep] = useState<"shipping" | "payment" | "review">("shipping");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    country: "India",
  });

  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">(
    "standard"
  );
  const [paymentMethod, setPaymentMethod] = useState<"razorpay" | "cod">(
    "razorpay"
  );

  const cartTotal = 73000;
  const shippingCost = shippingMethod === "express" ? 250 : 100;
  const tax = 3650;
  const total = cartTotal + shippingCost + tax;

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("payment");
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("review");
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
            <span className="text-foreground font-medium">Checkout</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-center gap-4 max-w-md mx-auto">
            <div
              className={`flex flex-col items-center ${
                step === "shipping" || step === "payment" || step === "review"
                  ? "text-primary"
                  : "text-muted-foreground"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm mb-2 ${
                  step === "shipping" || step === "payment" || step === "review"
                    ? "bg-primary text-primary-foreground"
                    : "bg-border text-foreground"
                }`}
              >
                {step === "shipping" || step === "payment" || step === "review" ? (
                  <Check className="w-5 h-5" />
                ) : (
                  "1"
                )}
              </div>
              <span className="text-xs font-medium">Shipping</span>
            </div>

            <div className="w-12 h-0.5 bg-border"></div>

            <div
              className={`flex flex-col items-center ${
                step === "payment" || step === "review"
                  ? "text-primary"
                  : "text-muted-foreground"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm mb-2 ${
                  step === "payment" || step === "review"
                    ? "bg-primary text-primary-foreground"
                    : "bg-border text-foreground"
                }`}
              >
                {step === "payment" || step === "review" ? (
                  <Check className="w-5 h-5" />
                ) : (
                  "2"
                )}
              </div>
              <span className="text-xs font-medium">Payment</span>
            </div>

            <div className="w-12 h-0.5 bg-border"></div>

            <div
              className={`flex flex-col items-center ${
                step === "review" ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm mb-2 ${
                  step === "review"
                    ? "bg-primary text-primary-foreground"
                    : "bg-border text-foreground"
                }`}
              >
                3
              </div>
              <span className="text-xs font-medium">Review</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Shipping Step */}
            {step === "shipping" && (
              <div className="bg-white rounded-lg border border-border p-8">
                <h2 className="heading-md mb-6">Shipping Address</h2>

                <form onSubmit={handleShippingSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="firstName"
                      placeholder="First Name"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="px-4 py-3 border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Last Name"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="px-4 py-3 border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>

                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />

                  <input
                    type="text"
                    name="address"
                    placeholder="Street Address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />

                  <div className="grid grid-cols-3 gap-4">
                    <input
                      type="text"
                      name="city"
                      placeholder="City"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="px-4 py-3 border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                    <input
                      type="text"
                      name="state"
                      placeholder="State"
                      value={formData.state}
                      onChange={handleInputChange}
                      className="px-4 py-3 border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                    <input
                      type="text"
                      name="pincode"
                      placeholder="Pincode"
                      value={formData.pincode}
                      onChange={handleInputChange}
                      className="px-4 py-3 border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground mb-4">
                      Shipping Method
                    </h3>
                    <div className="space-y-3">
                      {[
                        {
                          id: "standard",
                          label: "Standard Shipping (3-5 days)",
                          cost: 100,
                        },
                        {
                          id: "express",
                          label: "Express Shipping (1-2 days)",
                          cost: 250,
                        },
                      ].map((method) => (
                        <label
                          key={method.id}
                          className="flex items-center gap-3 p-4 border border-border rounded-lg cursor-pointer hover:bg-gold-50 transition-colors"
                        >
                          <input
                            type="radio"
                            name="shipping"
                            value={method.id}
                            checked={shippingMethod === method.id}
                            onChange={() =>
                              setShippingMethod(
                                method.id as "standard" | "express"
                              )
                            }
                            className="w-4 h-4 accent-primary"
                          />
                          <div className="flex-1">
                            <p className="font-medium text-foreground">
                              {method.label}
                            </p>
                          </div>
                          <span className="font-semibold text-foreground">
                            ₹{method.cost}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary text-primary-foreground font-semibold py-4 rounded-lg hover:opacity-90 transition-opacity"
                  >
                    Continue to Payment
                  </button>
                </form>
              </div>
            )}

            {/* Payment Step */}
            {step === "payment" && (
              <div className="bg-white rounded-lg border border-border p-8">
                <h2 className="heading-md mb-6">Payment Method</h2>

                <form onSubmit={handlePaymentSubmit} className="space-y-6">
                  <div className="space-y-3">
                    {[
                      {
                        id: "razorpay",
                        label: "Razorpay (Cards, UPI, Google Pay, PhonePe, Net Banking)",
                        icon: CreditCard,
                      },
                      {
                        id: "cod",
                        label: "Cash on Delivery",
                        icon: Truck,
                      },
                    ].map((method) => (
                      <label
                        key={method.id}
                        className="flex items-center gap-3 p-4 border border-border rounded-lg cursor-pointer hover:bg-gold-50 transition-colors"
                      >
                        <input
                          type="radio"
                          name="payment"
                          value={method.id}
                          checked={paymentMethod === method.id}
                          onChange={() =>
                            setPaymentMethod(method.id as "razorpay" | "cod")
                          }
                          className="w-4 h-4 accent-primary"
                        />
                        <method.icon className="w-5 h-5 text-primary flex-shrink-0" />
                        <span className="font-medium text-foreground">
                          {method.label}
                        </span>
                      </label>
                    ))}
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-sm text-blue-800">
                      <Lock className="w-4 h-4 inline mr-2" />
                      All payments are secured and encrypted
                    </p>
                  </div>

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setStep("shipping")}
                      className="flex-1 px-6 py-4 border-2 border-border text-foreground rounded-lg hover:border-primary transition-colors font-semibold"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-primary text-primary-foreground font-semibold py-4 rounded-lg hover:opacity-90 transition-opacity"
                    >
                      Review Order
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Review Step */}
            {step === "review" && (
              <div className="space-y-6">
                {/* Shipping Address Review */}
                <div className="bg-white rounded-lg border border-border p-8">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="font-semibold text-foreground text-lg flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-primary" />
                      Shipping Address
                    </h3>
                    <button
                      onClick={() => setStep("shipping")}
                      className="text-primary hover:underline text-sm"
                    >
                      Edit
                    </button>
                  </div>
                  <p className="text-muted-foreground">
                    {formData.firstName} {formData.lastName}
                  </p>
                  <p className="text-muted-foreground">{formData.address}</p>
                  <p className="text-muted-foreground">
                    {formData.city}, {formData.state} {formData.pincode}
                  </p>
                  <p className="text-muted-foreground">{formData.phone}</p>
                </div>

                {/* Payment Method Review */}
                <div className="bg-white rounded-lg border border-border p-8">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="font-semibold text-foreground text-lg flex items-center gap-2">
                      <CreditCard className="w-5 h-5 text-primary" />
                      Payment Method
                    </h3>
                    <button
                      onClick={() => setStep("payment")}
                      className="text-primary hover:underline text-sm"
                    >
                      Edit
                    </button>
                  </div>
                  <p className="text-muted-foreground">
                    {paymentMethod === "razorpay"
                      ? "Razorpay (Cards, UPI, Google Pay, PhonePe, Net Banking)"
                      : "Cash on Delivery"}
                  </p>
                </div>

                {/* Order Items */}
                <div className="bg-white rounded-lg border border-border p-8">
                  <h3 className="font-semibold text-foreground text-lg mb-4">
                    Order Items
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm pb-3 border-b border-border">
                      <span className="text-muted-foreground">
                        Gold Rani Haar (Qty: 1)
                      </span>
                      <span className="font-medium text-foreground">₹45,000</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        Diamond Earrings (Qty: 1)
                      </span>
                      <span className="font-medium text-foreground">₹28,000</span>
                    </div>
                  </div>
                </div>

                {/* Place Order */}
                <button className="w-full bg-primary text-primary-foreground font-semibold py-4 rounded-lg hover:opacity-90 transition-opacity text-lg">
                  {paymentMethod === "razorpay"
                    ? "Proceed to Razorpay Payment"
                    : "Place Order (Cash on Delivery)"}
                </button>

                <p className="text-xs text-center text-muted-foreground">
                  By placing an order, you agree to our{" "}
                  <Link to="/terms" className="text-primary hover:underline">
                    Terms & Conditions
                  </Link>{" "}
                  and{" "}
                  <Link to="/privacy" className="text-primary hover:underline">
                    Privacy Policy
                  </Link>
                </p>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-border p-6 sticky top-20">
              <h3 className="heading-md mb-6">Order Summary</h3>

              <div className="space-y-3 mb-6 pb-6 border-b border-border">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-foreground">₹{cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-foreground">
                    ₹{shippingCost.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax (5%)</span>
                  <span className="text-foreground">₹{tax.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-6">
                <span className="font-semibold text-foreground">Total</span>
                <span className="text-3xl font-bold text-primary">
                  ₹{total.toLocaleString()}
                </span>
              </div>

              <div className="space-y-2 text-xs text-muted-foreground">
                <p className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-600" />
                  Secure checkout
                </p>
                <p className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-600" />
                  30-day returns
                </p>
                <p className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-600" />
                  Authenticity guaranteed
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
