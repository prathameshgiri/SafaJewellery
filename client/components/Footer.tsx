import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Instagram, Facebook, Youtube, Twitter, Send, Heart, Diamond, Gem, Crown } from "lucide-react";
import { useState } from "react";

function GoldDivider() {
  return (
    <div className="flex items-center justify-center gap-3 my-8">
      <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#d4a853]/60"></div>
      <Diamond className="w-3 h-3 text-[#d4a853]/50" />
      <div className="h-px w-8 bg-[#d4a853]/40"></div>
      <Diamond className="w-4 h-4 text-[#d4a853]" />
      <div className="h-px w-8 bg-[#d4a853]/40"></div>
      <Diamond className="w-3 h-3 text-[#d4a853]/50" />
      <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#d4a853]/60"></div>
    </div>
  );
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="relative mt-16 md:mt-24 overflow-hidden">
      {/* SVG Wave */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none transform -translate-y-[99%] z-10">
        <svg
          className="w-full h-20 md:h-36 block"
          xmlns="http://www.w3.org/2000/svg"
          xmlnsXlink="http://www.w3.org/1999/xlink"
          viewBox="0 24 150 28"
          preserveAspectRatio="none"
          shapeRendering="auto"
        >
          <defs>
            <path
              id="gentle-wave"
              d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z"
            />
          </defs>
          <g className="parallax">
            <use xlinkHref="#gentle-wave" x="48" y="-2" fill="rgba(212,168,83,0.06)" className="animate-wave-extra-slow" />
            <use xlinkHref="#gentle-wave" x="48" y="0" fill="#1a1510" className="animate-wave-slow" />
            <use xlinkHref="#gentle-wave" x="48" y="2" fill="#110e09" className="animate-wave-medium" />
            <use xlinkHref="#gentle-wave" x="48" y="4" fill="#0a0805" className="animate-wave-fast" />
            <use xlinkHref="#gentle-wave" x="48" y="6" fill="#080602" className="animate-wave-extra-fast" />
          </g>
        </svg>
      </div>

      {/* Newsletter Section */}
      <div className="bg-gradient-to-b from-[#080602] via-[#0d0a05] to-[#0f0c07] pt-12 pb-6 relative">
        {/* Subtle gold ambient glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-[#d4a853]/[0.03] rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Crown className="w-5 h-5 text-[#d4a853]" />
            <span className="text-[#d4a853] text-xs tracking-[0.3em] uppercase font-medium">Exclusive Access</span>
            <Crown className="w-5 h-5 text-[#d4a853]" />
          </div>
          <h3 className="text-xl md:text-2xl font-serif font-bold text-white mb-2">
            Join the Safa Family
          </h3>
          <p className="text-gray-500 text-sm mb-6 max-w-md mx-auto">
            Subscribe for early access to new collections, exclusive offers, and jewellery styling tips.
          </p>

          <form onSubmit={handleSubscribe} className="flex gap-0 max-w-md mx-auto">
            <div className="relative flex-1">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full pl-11 pr-4 py-3.5 bg-white/[0.06] border border-[#d4a853]/20 rounded-l-xl text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-[#d4a853]/50 focus:bg-white/[0.08] transition-all"
              />
            </div>
            <button
              type="submit"
              className="px-6 bg-gradient-to-r from-[#d4a853] to-[#b8912f] text-[#0a0805] font-bold text-sm rounded-r-xl hover:from-[#e0b96a] hover:to-[#c9a044] transition-all flex items-center gap-2 group"
            >
              {subscribed ? (
                <span className="flex items-center gap-1.5">
                  <Heart className="w-4 h-4 fill-current" /> Subscribed!
                </span>
              ) : (
                <>
                  Subscribe
                  <Send className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </>
              )}
            </button>
          </form>
        </div>

        <GoldDivider />
      </div>

      {/* Main Footer Content */}
      <div className="bg-[#0f0c07] relative">
        {/* Subtle texture overlay */}
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23d4a853\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14">
            
            {/* Brand & Description */}
            <div className="md:col-span-4">
              <div className="mb-6">
                <Link to="/" className="inline-block group">
                  <span className="text-3xl font-serif font-bold bg-gradient-to-r from-[#d4a853] via-[#f0d48a] to-[#d4a853] bg-clip-text text-transparent bg-[length:200%_100%] animate-footer-shimmer">
                    Safa Jewellery
                  </span>
                </Link>
                <div className="flex items-center gap-2 mt-2">
                  <Gem className="w-3 h-3 text-[#d4a853]/50" />
                  <span className="text-[10px] tracking-[0.25em] uppercase text-[#d4a853]/40 font-medium">Since 2026</span>
                </div>
              </div>
              <p className="text-sm text-gray-500 mb-8 leading-[1.8] max-w-[300px]">
                Experience the epitome of luxury and craftsmanship with our exclusive 1gm gold and diamond collections. Every piece tells a story of elegance, tradition, and timeless beauty.
              </p>

              {/* Social Icons */}
              <div className="flex gap-3">
                {[
                  { Icon: Facebook, label: "Facebook", href: "#" },
                  { Icon: Instagram, label: "Instagram", href: "https://instagram.com/safa_jewellery_latur" },
                  { Icon: Twitter, label: "Twitter", href: "#" },
                  { Icon: Youtube, label: "YouTube", href: "#" },
                ].map(({ Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-gray-500 hover:text-[#d4a853] hover:border-[#d4a853]/30 hover:bg-[#d4a853]/[0.08] hover:shadow-[0_0_20px_rgba(212,168,83,0.1)] transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-2">
              <h3 className="font-semibold text-white text-sm tracking-wider uppercase mb-2">Quick Links</h3>
              <div className="w-8 h-[2px] bg-gradient-to-r from-[#d4a853] to-transparent mb-6"></div>
              <ul className="space-y-3.5 text-sm">
                {[
                  { to: "/", label: "Home" },
                  { to: "/about", label: "About Us" },
                  { to: "/collections", label: "Our Products" },
                  { to: "/store-locator", label: "Store Locator" },
                  { to: "/contact", label: "Contact Us" },
                ].map(({ to, label }) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="text-gray-500 hover:text-[#d4a853] transition-colors duration-300 flex items-center gap-2 group"
                    >
                      <span className="w-0 group-hover:w-2 h-px bg-[#d4a853] transition-all duration-300"></span>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Customer Care */}
            <div className="md:col-span-3">
              <h3 className="font-semibold text-white text-sm tracking-wider uppercase mb-2">Customer Care</h3>
              <div className="w-8 h-[2px] bg-gradient-to-r from-[#d4a853] to-transparent mb-6"></div>
              <ul className="space-y-3.5 text-sm">
                {[
                  { to: "/track-order", label: "Track Order" },
                  { to: "/returns", label: "Returns & Exchanges" },
                  { to: "/shipping", label: "Shipping Policy" },
                  { to: "/terms", label: "Terms & Conditions" },
                  { to: "/privacy", label: "Privacy Policy" },
                ].map(({ to, label }) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="text-gray-500 hover:text-[#d4a853] transition-colors duration-300 flex items-center gap-2 group"
                    >
                      <span className="w-0 group-hover:w-2 h-px bg-[#d4a853] transition-all duration-300"></span>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Us */}
            <div className="md:col-span-3">
              <h3 className="font-semibold text-white text-sm tracking-wider uppercase mb-2">Get In Touch</h3>
              <div className="w-8 h-[2px] bg-gradient-to-r from-[#d4a853] to-transparent mb-6"></div>
              <ul className="space-y-5 text-sm">
                <li className="flex gap-4 group">
                  <div className="w-9 h-9 rounded-lg bg-[#d4a853]/[0.08] border border-[#d4a853]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#d4a853]/[0.15] transition-colors">
                    <MapPin className="w-4 h-4 text-[#d4a853]" />
                  </div>
                  <span className="text-gray-500 leading-relaxed pt-1.5">Mirkale Corner, 60 Feet Road,<br/>Latur</span>
                </li>
                <li className="flex gap-4 items-center group">
                  <div className="w-9 h-9 rounded-lg bg-[#d4a853]/[0.08] border border-[#d4a853]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#d4a853]/[0.15] transition-colors">
                    <Phone className="w-4 h-4 text-[#d4a853]" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <a href="tel:+919373082850" className="text-gray-500 hover:text-[#d4a853] transition-colors">+91 93730 82850</a>
                    <a href="tel:+919356922973" className="text-gray-500 hover:text-[#d4a853] transition-colors">+91 93569 22973</a>
                  </div>
                </li>
                <li className="flex gap-4 items-center group">
                  <div className="w-9 h-9 rounded-lg bg-[#d4a853]/[0.08] border border-[#d4a853]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#d4a853]/[0.15] transition-colors">
                    <Mail className="w-4 h-4 text-[#d4a853]" />
                  </div>
                  <a href="mailto:support@safajewellery.com" className="text-gray-500 hover:text-[#d4a853] transition-colors">support@safajewellery.com</a>
                </li>
              </ul>

              {/* Store Hours */}
              <div className="mt-6 pt-5 border-t border-white/[0.05]">
                <p className="text-[11px] tracking-wider uppercase text-gray-600 mb-2">Store Hours</p>
                <p className="text-gray-500 text-sm">Mon – Sat: 10am – 8pm</p>
                <p className="text-gray-500 text-sm">Sunday: 11am – 6pm</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/[0.05] relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-[#d4a853]/30 to-transparent"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-gray-600 text-xs flex items-center gap-1.5">
                &copy; {new Date().getFullYear()} Safa Jewellery | <a href="https://build.prathameshgiri.in/" target="_blank" rel="noopener noreferrer" className="hover:text-[#d4a853] transition-colors">Build with Prathamesh Giri.</a>
              </p>
              
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-3 text-gray-600">
                  <span className="text-[10px] tracking-wider uppercase">Trusted Payments</span>
                  <div className="flex items-center gap-2">

                    <div className="bg-white/90 hover:bg-white px-2 py-1 rounded h-6 flex items-center justify-center transition-colors shadow-sm">
                      <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-3.5 w-auto object-contain" />
                    </div>
                    <div className="bg-white/90 hover:bg-white px-2 py-1 rounded h-6 flex items-center justify-center transition-colors shadow-sm">
                      <img src="https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo-vector.svg" alt="UPI" className="h-2.5 w-auto object-contain" />
                    </div>
                    <div className="bg-white/90 hover:bg-white px-2 py-1 rounded h-6 flex items-center justify-center transition-colors shadow-sm">
                      <img src="https://upload.wikimedia.org/wikipedia/commons/f/f2/Google_Pay_Logo.svg" alt="GPay" className="h-3 w-auto object-contain" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
