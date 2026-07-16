import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Heart, ShoppingCart, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobileOccasionsOpen, setIsMobileOccasionsOpen] = useState(false);

  return (
    <>
      {/* Top Premium Banner */}
      <div className="bg-black py-2.5 text-center text-[10px] sm:text-xs font-bold tracking-[0.2em] sm:tracking-[0.3em] text-[#d4a853] uppercase relative z-50">
        Get Free Insured Shipping on All Orders PAN-INDIA
      </div>
      
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.03)] border-b border-gray-100 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[70px]">
            {/* Logo */}
            <Link to="/" className="flex-shrink-0 flex flex-col justify-center group">
              <div className="text-3xl font-serif tracking-widest font-bold text-gray-900 group-hover:text-[#d4a853] transition-colors">
                SAFA
              </div>
              <div className="text-[9px] tracking-[0.3em] text-gray-400 mt-1 uppercase font-semibold">
                JEWELLERY
              </div>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex md:items-center md:space-x-8">
              <Link to="/" className="text-gray-900 hover:text-[#d4a853] transition-colors text-[13px] font-bold tracking-widest uppercase relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[2px] after:bg-[#d4a853] hover:after:w-full after:transition-all after:duration-300">
                HOME
              </Link>
              <Link to="/about" className="text-gray-900 hover:text-[#d4a853] transition-colors text-[13px] font-bold tracking-widest uppercase relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[2px] after:bg-[#d4a853] hover:after:w-full after:transition-all after:duration-300">
                ABOUT
              </Link>
              <Link to="/1gramgold" className="text-gray-900 hover:text-[#d4a853] transition-colors text-[13px] font-bold tracking-widest uppercase relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[2px] after:bg-[#d4a853] hover:after:w-full after:transition-all after:duration-300">
                1GRAM GOLD
              </Link>
              <Link to="/collections" className="text-gray-900 hover:text-[#d4a853] transition-colors text-[13px] font-bold tracking-widest uppercase relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[2px] after:bg-[#d4a853] hover:after:w-full after:transition-all after:duration-300">
                OUR PRODUCTS
              </Link>
              
              {/* Premium Occasions Dropdown */}
              <div className="relative group py-5 cursor-pointer">
                <Link to="/occasion" className="flex items-center gap-1 text-gray-900 group-hover:text-[#cba258] transition-colors text-[13px] font-bold tracking-widest uppercase relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[2px] after:bg-[#cba258] group-hover:after:w-full after:transition-all after:duration-300">
                  OCCASIONS
                  <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />
                </Link>
                {/* Dropdown Menu */}
                <div className="absolute top-[60px] -left-4 w-auto min-w-[280px] bg-white border border-gray-100 shadow-[0_30px_60px_rgba(0,0,0,0.12)] rounded-xl py-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 z-50">
                  <div className="absolute -top-2 left-12 w-4 h-4 bg-white transform rotate-45 border-t border-l border-gray-100"></div>
                  <div className="flex flex-col relative z-10">
                    <Link to="/occasion/party" className="block px-8 py-3.5 text-[13px] text-gray-900 hover:text-white hover:bg-black hover:pl-10 uppercase tracking-[0.2em] font-bold transition-all duration-300 whitespace-nowrap">Party Collection</Link>
                    <Link to="/occasion/casual" className="block px-8 py-3.5 text-[13px] text-gray-900 hover:text-white hover:bg-black hover:pl-10 uppercase tracking-[0.2em] font-bold transition-all duration-300 whitespace-nowrap">Casual Wear</Link>
                    <Link to="/occasion/bridal" className="block px-8 py-3.5 text-[13px] text-gray-900 hover:text-white hover:bg-black hover:pl-10 uppercase tracking-[0.2em] font-bold transition-all duration-300 whitespace-nowrap">Bridal Sets</Link>
                    <Link to="/occasion/office" className="block px-8 py-3.5 text-[13px] text-gray-900 hover:text-white hover:bg-black hover:pl-10 uppercase tracking-[0.2em] font-bold transition-all duration-300 whitespace-nowrap">Office Edit</Link>
                  </div>
                </div>
              </div>

              <Link to="/contact" className="text-gray-900 hover:text-[#d4a853] transition-colors text-[13px] font-bold tracking-widest uppercase relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[2px] after:bg-[#d4a853] hover:after:w-full after:transition-all after:duration-300">
                CONTACT
              </Link>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-5 md:gap-6 text-gray-900">
              <div className="hidden md:flex items-center gap-6 mr-4">
                <Link
                  to="/login"
                  className="text-[12px] font-bold tracking-widest uppercase text-gray-900 hover:text-[#d4a853] transition-colors"
                >
                  LOGIN
                </Link>
                <Link
                  to="/register"
                  className="text-[11px] font-bold tracking-[0.2em] uppercase bg-black text-white px-6 py-3 rounded-full hover:bg-[#d4a853] transition-all shadow-[0_4px_14px_rgba(0,0,0,0.1)] hover:shadow-[0_6px_20px_rgba(212,168,83,0.3)]"
                >
                  SIGN UP
                </Link>
              </div>
              
              <Link to="/wishlist" className="p-1 hover:text-[#d4a853] transition-colors">
                <Heart className="w-6 h-6 stroke-[1.5]" />
              </Link>
              
              <Link to="/cart" className="p-1 hover:text-[#d4a853] transition-colors relative">
                <ShoppingCart className="w-6 h-6 stroke-[1.5]" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#d4a853] text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm">
                  0
                </span>
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden p-1 ml-1 text-gray-900 hover:text-[#d4a853] transition-colors"
              >
                {isOpen ? <X className="w-7 h-7 stroke-[1.5]" /> : <Menu className="w-7 h-7 stroke-[1.5]" />}
              </button>
            </div>
          </div>
        </div>

        {/* Premium Mobile Menu */}
        <div className={`md:hidden absolute w-full bg-white border-t border-gray-100 shadow-2xl transition-all duration-300 ease-in-out overflow-hidden z-40 ${isOpen ? 'max-h-[85vh] opacity-100 visible' : 'max-h-0 opacity-0 invisible'}`}>
          <div className="px-6 py-8 space-y-6 overflow-y-auto max-h-[80vh]">
            <Link to="/" className="block text-lg font-bold uppercase tracking-widest text-gray-900 hover:text-[#d4a853] transition-colors" onClick={() => setIsOpen(false)}>HOME</Link>
            <Link to="/about" className="block text-lg font-bold uppercase tracking-widest text-gray-900 hover:text-[#d4a853] transition-colors" onClick={() => setIsOpen(false)}>ABOUT</Link>
            <Link to="/1gramgold" className="block text-lg font-bold uppercase tracking-widest text-gray-900 hover:text-[#d4a853] transition-colors" onClick={() => setIsOpen(false)}>1GRAM GOLD</Link>
            <Link to="/collections" className="block text-lg font-bold uppercase tracking-widest text-gray-900 hover:text-[#d4a853] transition-colors" onClick={() => setIsOpen(false)}>OUR PRODUCTS</Link>
            
            <div className="border-t border-b border-gray-100 py-4 my-2">
              <button onClick={() => setIsMobileOccasionsOpen(!isMobileOccasionsOpen)} className="w-full flex items-center justify-between text-lg font-bold uppercase tracking-widest text-gray-900 hover:text-[#d4a853] transition-colors">
                <span>OCCASIONS</span>
                <ChevronDown className={`w-6 h-6 transition-transform duration-300 ${isMobileOccasionsOpen ? 'rotate-180 text-[#d4a853]' : 'text-gray-400'}`} />
              </button>
              <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isMobileOccasionsOpen ? 'max-h-64 opacity-100 mt-6 mb-2' : 'max-h-0 opacity-0'}`}>
                <div className="pl-4 border-l-2 border-[#d4a853]/20 flex flex-col space-y-5">
                  <Link to="/occasion/party" className="text-[13px] font-bold tracking-[0.2em] uppercase text-gray-600 hover:text-[#d4a853] transition-colors" onClick={() => setIsOpen(false)}>Party Collection</Link>
                  <Link to="/occasion/casual" className="text-[13px] font-bold tracking-[0.2em] uppercase text-gray-600 hover:text-[#d4a853] transition-colors" onClick={() => setIsOpen(false)}>Casual Wear</Link>
                  <Link to="/occasion/bridal" className="text-[13px] font-bold tracking-[0.2em] uppercase text-gray-600 hover:text-[#d4a853] transition-colors" onClick={() => setIsOpen(false)}>Bridal Sets</Link>
                  <Link to="/occasion/office" className="text-[13px] font-bold tracking-[0.2em] uppercase text-gray-600 hover:text-[#d4a853] transition-colors" onClick={() => setIsOpen(false)}>Office Edit</Link>
                </div>
              </div>
            </div>
            
            <Link to="/contact" className="block text-lg font-bold uppercase tracking-widest text-gray-900 hover:text-[#d4a853] transition-colors" onClick={() => setIsOpen(false)}>CONTACT</Link>
            
            <div className="pt-8 pb-4 flex flex-col gap-4">
              <Link to="/login" className="block w-full text-center py-4 border-2 border-black text-black rounded-xl text-sm font-bold uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-all" onClick={() => setIsOpen(false)}>LOGIN</Link>
              <Link to="/register" className="block w-full text-center py-4 bg-black text-white rounded-xl text-sm font-bold uppercase tracking-[0.2em] hover:bg-[#d4a853] transition-all shadow-lg" onClick={() => setIsOpen(false)}>SIGN UP</Link>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
