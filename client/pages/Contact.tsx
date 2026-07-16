import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageSquare,
  Send,
  ArrowLeft,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    }, 3000);
  };

  const contactMethods = [
    {
      icon: Phone,
      title: "Phone",
      details: "+91 9876543210",
      subtext: "Mon-Fri, 10 AM - 6 PM IST",
    },
    {
      icon: Mail,
      title: "Email",
      details: "hello@safa.in",
      subtext: "We'll respond within 24 hours",
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: "New Delhi, India",
      subtext: "By appointment only",
    },
    {
      icon: MessageSquare,
      title: "Live Chat",
      details: "Available on website",
      subtext: "Chat with our support team",
    },
  ];

  const faqs = [
    {
      question: "How do I track my order?",
      answer:
        "You'll receive a tracking link via email once your order ships. You can also track it from your account dashboard.",
    },
    {
      question: "What is your return policy?",
      answer:
        "We offer 30-day easy returns with free return shipping. Your satisfaction is guaranteed.",
    },
    {
      question: "Are all jewellery pieces certified?",
      answer:
        "Yes, all our jewellery comes with BIS certification and authenticity certificates.",
    },
    {
      question: "Do you offer custom designs?",
      answer:
        "Yes! Contact our design team for custom jewellery creation. We bring your dreams to life.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfbf9]">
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
        <div className="relative w-full h-[30vh] md:h-[40vh] flex flex-col items-center justify-center mb-16">
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#1c1915] via-[#12100e] to-[#0a0805]">
            {/* Subtle gold ambient glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-full bg-[#d4a853]/[0.08] rounded-full blur-[120px] pointer-events-none"></div>
          </div>
          
          <div className="relative z-10 text-center px-6 flex flex-col items-center w-full">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#d4a853]/70"></div>
              <span className="text-[#d4a853] tracking-[0.4em] text-xs md:text-sm font-medium uppercase">
                We're Here For You
              </span>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#d4a853]/70"></div>
            </div>

            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white tracking-wider mb-4">
              Contact Us
            </h1>
            <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto font-light">
              Reach out to our experts for inquiries about our collections, bespoke designs, or appointments.
            </p>
          </div>
        </div>

      {/* Contact Methods */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {contactMethods.map((method) => (
              <div
                key={method.title}
                className="relative bg-gradient-to-b from-[#1a1a1a] to-[#0a0805] rounded-3xl p-8 text-center border border-[#d4a853]/20 hover:border-[#d4a853]/50 transition-all duration-500 group cursor-pointer overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_20px_40px_rgba(212,168,83,0.15)] transform hover:-translate-y-2"
              >
                {/* 3D Glassmorphism Highlight */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl"></div>
                
                {/* Icon Container with Depth */}
                <div className="relative w-20 h-20 mx-auto mb-6">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#d4a853] to-[#9c7a3c] rounded-full blur-md opacity-20 group-hover:opacity-50 transition-opacity duration-500"></div>
                  <div className="relative w-full h-full bg-[#111] rounded-full flex items-center justify-center border border-[#d4a853]/30 group-hover:border-[#d4a853] transition-colors duration-500 shadow-inner">
                    <method.icon className="w-8 h-8 text-[#d4a853] group-hover:scale-110 transition-transform duration-500 stroke-[1.5]" />
                  </div>
                </div>

                <h3 className="font-serif font-bold text-white mb-2 uppercase tracking-widest text-sm relative z-10">
                  {method.title}
                </h3>
                <p className="text-[#d4a853] font-medium text-lg mb-2 relative z-10">
                  {method.details}
                </p>
                <p className="text-xs text-gray-400 font-light relative z-10">{method.subtext}</p>
              </div>
            ))}
          </div>

          {/* Contact Form & Map */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">Send us a Message</h2>

              {submitted && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-700 font-semibold flex items-center gap-2">
                    <span className="text-lg">✓</span>
                    Thank you for reaching out! We'll get back to you soon.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your name"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#d4a853] focus:border-transparent transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#d4a853] focus:border-transparent transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#d4a853] focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Subject
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#d4a853] focus:border-transparent transition-all appearance-none cursor-pointer"
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="order">Order Inquiry</option>
                    <option value="return">Return & Refund</option>
                    <option value="custom">Custom Design</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us how we can help..."
                    rows={6}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#d4a853] focus:border-transparent transition-all resize-none"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gray-900 text-white font-bold tracking-wider uppercase py-4 rounded-xl hover:bg-[#d4a853] hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 mt-4"
                >
                  <Send className="w-5 h-5" />
                  Send Message
                </button>
              </form>
            </div>

            {/* Map & Info */}
            <div className="space-y-8">
              {/* Map Placeholder */}
              <div className="bg-gray-200 rounded-lg overflow-hidden h-80 flex items-center justify-center border border-border">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
                  <p className="text-muted-foreground">
                    Google Maps Integration Coming Soon
                  </p>
                </div>
              </div>

              {/* Business Hours */}
              <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <Clock className="w-5 h-5 text-[#d4a853]" />
                  <h3 className="font-serif font-bold text-gray-900 text-lg">Business Hours</h3>
                </div>
                <div className="space-y-4 text-sm text-gray-600">
                  <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                    <span className="font-medium text-gray-900">Monday - Friday</span>
                    <span>10:00 AM - 6:00 PM IST</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                    <span className="font-medium text-gray-900">Saturday</span>
                    <span>11:00 AM - 4:00 PM IST</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-900">Sunday</span>
                    <span className="text-gray-400">Closed</span>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
                <h3 className="font-serif font-bold text-gray-900 text-lg mb-6 text-center">Connect With Us</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { name: "Instagram", icon: Instagram, color: "hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888]" },
                    { name: "Facebook", icon: Facebook, color: "hover:bg-[#1877f2]" },
                    { name: "Twitter", icon: Twitter, color: "hover:bg-black" },
                    { name: "YouTube", icon: Youtube, color: "hover:bg-[#ff0000]" },
                  ].map((social) => (
                    <a
                      key={social.name}
                      href="#"
                      className={`flex flex-col items-center justify-center gap-3 p-4 bg-gray-50 border border-gray-200 rounded-xl text-gray-700 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg hover:text-white ${social.color} group`}
                    >
                      <social.icon className="w-6 h-6 stroke-[1.5] group-hover:scale-110 transition-transform duration-300" />
                      <span className="text-xs font-semibold tracking-wider uppercase">{social.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-gold-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="heading-lg mb-12 text-center">Frequently Asked Questions</h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="bg-white rounded-lg border border-border overflow-hidden hover:shadow-md transition-shadow group"
              >
                <summary className="px-6 py-4 cursor-pointer flex items-center justify-between font-semibold text-foreground hover:text-primary transition-colors">
                  {faq.question}
                  <span className="text-primary group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <div className="px-6 py-4 bg-gray-50 border-t border-border text-muted-foreground">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-6">Didn't find your answer?</p>
            <Link
              to="/faq"
              className="text-primary hover:underline font-semibold"
            >
              View Complete FAQ →
            </Link>
          </div>
        </div>
      </section>
      </main>

      <Footer />
    </div>
  );
}
