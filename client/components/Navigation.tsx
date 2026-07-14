import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Search, Heart, ShoppingCart, User } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Top Banner */}
      <div className="bg-[#f4f4f4] py-2 text-center text-xs font-medium text-gray-500">
        Get Free Shipping on All Orders PAN-INDIA.
      </div>
      
      <nav className="sticky top-0 z-50 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[80px]">
            {/* Logo */}
            <Link to="/" className="flex-shrink-0 flex flex-col justify-center">
              <div className="text-3xl font-sans tracking-wide font-bold text-[#cba258]">
                SAFA
              </div>
              <div className="text-[10px] tracking-[0.2em] text-gray-500 mt-1 uppercase">
                JEWELLERY PVT. LTD.
              </div>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex md:items-center md:space-x-8">
              <Link
                to="/"
                className="text-gray-600 hover:text-primary transition-colors text-[13px] font-semibold tracking-wide uppercase"
              >
                HOME
              </Link>
              <Link
                to="/about"
                className="text-gray-600 hover:text-primary transition-colors text-[13px] font-semibold tracking-wide uppercase"
              >
                ABOUT
              </Link>
              <Link
                to="/1gramgold"
                className="text-gray-600 hover:text-primary transition-colors text-[13px] font-semibold tracking-wide uppercase"
              >
                1GRAM GOLD
              </Link>
              <Link
                to="/collections"
                className="text-gray-600 hover:text-primary transition-colors text-[13px] font-semibold tracking-wide uppercase"
              >
                OUR PRODUCTS
              </Link>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4 text-gray-600">
              <button className="p-2 hover:text-primary transition-colors">
                <Search className="w-5 h-5 stroke-[1.5]" />
              </button>
              <Link
                to="/login"
                className="p-2 hover:text-primary transition-colors"
              >
                <User className="w-5 h-5 stroke-[1.5]" />
              </Link>
              <Link
                to="/wishlist"
                className="p-2 hover:text-primary transition-colors"
              >
                <Heart className="w-5 h-5 stroke-[1.5]" />
              </Link>
              <Link
                to="/cart"
                className="p-2 hover:text-primary transition-colors relative"
              >
                <ShoppingCart className="w-5 h-5 stroke-[1.5]" />
                <span className="absolute top-1 right-0 w-4 h-4 bg-gray-800 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  0
                </span>
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden p-2 hover:text-primary transition-colors"
              >
                {isOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <div className="md:hidden py-4 border-t border-border bg-white space-y-2">
              <Link
                to="/"
                className="block px-4 py-2 text-gray-600 hover:text-primary transition-colors text-sm font-semibold uppercase tracking-wide"
                onClick={() => setIsOpen(false)}
              >
                HOME
              </Link>
              <Link
                to="/about"
                className="block px-4 py-2 text-gray-600 hover:text-primary transition-colors text-sm font-semibold uppercase tracking-wide"
                onClick={() => setIsOpen(false)}
              >
                ABOUT
              </Link>
              <Link
                to="/1gramgold"
                className="block px-4 py-2 text-gray-600 hover:text-primary transition-colors text-sm font-semibold uppercase tracking-wide"
                onClick={() => setIsOpen(false)}
              >
                1GRAM GOLD
              </Link>
              <Link
                to="/collections"
                className="block px-4 py-2 text-gray-600 hover:text-primary transition-colors text-sm font-semibold uppercase tracking-wide"
                onClick={() => setIsOpen(false)}
              >
                OUR PRODUCTS
              </Link>
            </div>
          )}
        </div>
      </nav>
    </>
  );
}
