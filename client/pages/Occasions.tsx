import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { occasions } from "../../shared/occasions";
import { Diamond, Sparkles } from "lucide-react";

export default function Occasions() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />
      
      <main className="flex-grow">
        {/* Premium Hero Section */}
        <div className="relative w-full h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden mb-20">
          <img 
            src="/images/category_necklaces_1784223954109.png" 
            alt="Occasions" 
            className="absolute inset-0 w-full h-full object-cover scale-105 transform hover:scale-100 transition-transform duration-[20s] ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80"></div>
          
          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-[1px] w-12 md:w-24 bg-gradient-to-r from-transparent to-[#d4a853]"></div>
              <span className="text-[#d4a853] tracking-[0.4em] text-xs md:text-sm font-semibold uppercase">
                Curated Collections
              </span>
              <div className="h-[1px] w-12 md:w-24 bg-gradient-to-l from-transparent to-[#d4a853]"></div>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-sans font-light text-white tracking-widest uppercase mb-8">
              Moments <br className="md:hidden" /> <span className="font-serif italic text-[#d4a853] lowercase text-4xl md:text-6xl mx-2">&</span> Memories
            </h1>
            
            <p className="text-gray-200 text-base md:text-xl font-light tracking-wide max-w-2xl leading-relaxed">
              Discover exquisitely crafted jewellery perfectly tailored for every special occasion in your life.
            </p>
          </div>
          
          {/* Decorative bottom fade */}
          <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {occasions.map((occasion) => (
              <Link
                key={occasion.id}
                to={`/occasion/${occasion.id}`}
                className="group relative overflow-hidden rounded-[2rem] block"
              >
                <div className="relative h-80 md:h-[450px] overflow-hidden">
                  <img
                    src={occasion.image}
                    alt={occasion.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-in-out"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent group-hover:from-black/90 group-hover:via-black/50 transition-colors duration-500"></div>
                  
                  {/* Decorative Borders */}
                  <div className="absolute inset-4 border border-[#d4a853]/0 group-hover:border-[#d4a853]/30 rounded-2xl transition-all duration-700"></div>
                  
                  <div className="absolute inset-0 p-8 flex flex-col justify-end text-center items-center">
                    <Diamond className="w-6 h-6 text-[#d4a853] mb-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500" />
                    <h2 className="text-3xl md:text-4xl font-serif text-white mb-3">
                      {occasion.name}
                    </h2>
                    <p className="text-gray-200 font-light tracking-wide mb-6 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                      {occasion.description}
                    </p>
                    <div className="inline-flex items-center gap-2 text-white/80 group-hover:text-white uppercase tracking-[0.2em] text-xs font-semibold group-hover:bg-[#d4a853] px-6 py-3 rounded-full transition-all duration-300">
                      Explore Collection
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
