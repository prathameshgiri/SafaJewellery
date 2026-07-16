import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Star, Heart, ShoppingCart, ShoppingBag, Truck, Award, Lock, RefreshCcw, ArrowRight, ArrowLeft, Diamond, Sparkles, Gem } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { products, categories, testimonials } from "../../shared/data";
import { occasions } from "../../shared/occasions";

function ProductCard({ product }: { product: any }) {
  const [isHovering, setIsHovering] = useState(false);
  
  return (
    <Link to={`/product/${product.id}`} className="block">
      <div
        className="bg-white rounded-2xl border border-gray-200 p-3 flex flex-col group cursor-pointer hover:shadow-lg transition-all h-full"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <div className="relative rounded-xl overflow-hidden bg-gray-50 aspect-[4/5] mb-4">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <button 
            className="absolute top-3 right-3 p-1.5 text-gray-600 hover:text-red-500 transition-colors z-10"
            onClick={(e) => e.preventDefault()}
          >
            <Heart className="w-5 h-5 stroke-[1.5]" />
          </button>
          <button 
            className="absolute bottom-3 right-3 w-10 h-10 bg-[#1a1a1a] rounded-full flex items-center justify-center text-white hover:bg-[#333] transition-colors shadow-md z-10"
            onClick={(e) => e.preventDefault()}
          >
            <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        <div className="px-1 flex flex-col flex-grow">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-bold text-gray-900 text-[15px] leading-tight flex-1 pr-2 line-clamp-2">
              {product.name}
            </h3>
            <div className="flex items-center gap-1 shrink-0">
              <Star className="w-4 h-4 fill-[#d4a853] text-[#d4a853]" />
              <span className="text-[13px] font-bold text-gray-800">{product.rating.toFixed(2)}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2 mb-4 mt-auto">
            <span className="text-lg font-extrabold text-black">
              Rs.{product.price}
            </span>
            <span className="text-sm text-gray-400 line-through">
              Rs.{product.original}
            </span>
            <span className="bg-[#1a1a1a] text-[#d4a853] text-[10px] font-bold px-2 py-0.5 rounded-sm">
              {Math.round(((product.original - product.price) / product.original) * 100)}% OFF
            </span>
          </div>

          <hr className="border-gray-100 mb-4" />

          <div className="grid grid-cols-2 gap-3 pb-1">
            <button 
              onClick={(e) => e.preventDefault()}
              className="border border-[#1a1a1a] text-[#1a1a1a] font-semibold py-2.5 rounded-lg text-[13px] hover:bg-gray-100 transition-colors"
            >
              Add to Cart
            </button>
            <button 
              onClick={(e) => e.preventDefault()}
              className="bg-[#1a1a1a] text-white font-semibold py-2.5 rounded-lg text-[13px] hover:bg-[#333] transition-colors"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}

function SectionHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="text-center mb-10">
      <h2 className="text-[1.75rem] md:text-3xl font-sans font-bold text-gray-900 tracking-wide uppercase mb-4">
        {title}
      </h2>
      <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto font-light px-4">
        {subtitle}
      </p>
      <div className="w-24 h-[2px] bg-gray-900 mx-auto mt-6 mb-10"></div>
    </div>
  );
}

export default function Index() {
  const [isHovering, setIsHovering] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      id: 1,
      title: <>Fulfilling<br className="md:hidden" /> Your Golden<br className="md:hidden" /> Desires</>,
      image: "/hero_necklace.png",
      stats: [
        { label: "GOLD RINGS", value: "2000+" },
        { label: "EARRINGS", value: "3500+" },
        { label: "PENDANTS", value: "1400+" },
        { label: "NECKLACES", value: "1000+" },
        { label: "CHAINS", value: "1500+" },
        { label: "MANGALSUTRAS", value: "2000+" },
      ]
    },
    {
      id: 2,
      title: <>Exclusive<br className="md:hidden" /> 1 Gram Gold<br className="md:hidden" /> Collection</>,
      image: "/images/prod_necklace_1_1784224244561.png",
      stats: [
        { label: "NECKLACES", value: "500+" },
        { label: "BANGLES", value: "800+" },
        { label: "EARRINGS", value: "1200+" },
        { label: "RINGS", value: "600+" },
        { label: "CHAINS", value: "400+" },
        { label: "PENDANTS", value: "700+" },
      ]
    },
    {
      id: 3,
      title: <>Timeless<br className="md:hidden" /> Diamond<br className="md:hidden" /> Elegance</>,
      image: "/images/category_necklaces_1784223954109.png",
      stats: [
        { label: "SOLITAIRES", value: "300+" },
        { label: "RINGS", value: "900+" },
        { label: "NECKLACES", value: "450+" },
        { label: "EARRINGS", value: "1100+" },
        { label: "BRACELETS", value: "600+" },
        { label: "PENDANTS", value: "850+" },
      ]
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const scrollCategories = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { current } = scrollContainerRef;
      const scrollAmount = current.clientWidth * 0.8;
      current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      const progress = (scrollLeft / (scrollWidth - clientWidth)) * 100;
      setScrollProgress(progress || 0);
    }
  };

  // heroBanners removed as they are no longer used

  const trendingProducts = [...products].reverse();
  const bestSellerProducts = [products[1], products[3], products[0], products[2]];
  const dailyWearProducts = [products[2], products[0], products[3], products[1]];

  // 1. Shop By Category
  const categoriesSection = (
    <section className="py-16 bg-gradient-to-b from-white to-[#f9f7f4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="SHOP BY CATEGORY" 
          subtitle="Explore our wide range of exquisitely crafted jewellery collections."
        />

        <div className="relative">
          <div 
            ref={scrollContainerRef}
            className="flex overflow-x-auto md:grid md:grid-cols-6 gap-4 md:gap-6 snap-x snap-mandatory scrollbar-hide pb-4 px-2 md:px-0"
            onScroll={handleScroll}
          >
            {categories.map((cat) => (
              <Link
                key={cat.name}
                to={`/category/${cat.name.toLowerCase().replace(/\s+/g, "-")}`}
                className="flex-shrink-0 w-[42%] md:w-auto snap-center group"
              >
                <div className="flex flex-col items-center">
                  <div className="aspect-square relative overflow-hidden bg-gray-50 rounded-[1.25rem] mb-4 w-full shadow-sm">
                    <img 
                      src={cat.image} 
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="font-bold text-gray-800 text-[15px] md:text-base group-hover:text-[#d4a853] transition-colors">
                    {cat.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="flex md:hidden items-center justify-center gap-6 mt-4">
            <button 
              onClick={(e) => { e.preventDefault(); scrollCategories('left'); }}
              className="text-gray-800 hover:text-black transition-colors"
            >
              <ArrowLeft className="w-6 h-6 stroke-[1.5]" />
            </button>
            <div className="w-16 h-[3px] bg-gray-200 overflow-hidden relative">
              <div 
                className="absolute top-0 left-0 h-full bg-gray-800 transition-all duration-300 w-6"
                style={{ transform: `translateX(${scrollProgress * 0.4}px)` }}
              ></div>
            </div>
            <button 
              onClick={(e) => { e.preventDefault(); scrollCategories('right'); }}
              className="text-gray-800 hover:text-black transition-colors"
            >
              <ArrowRight className="w-6 h-6 stroke-[1.5]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Banner Carousel */}
      <section className="bg-black w-full h-[650px] md:h-[400px] relative overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div 
            key={slide.id}
            className={`w-full flex flex-col md:flex-row items-center transition-all duration-1000 ease-in-out absolute inset-0 ${
              index === currentSlide ? 'opacity-100 translate-x-0 z-10' : 'opacity-0 translate-x-12 z-0'
            }`}
          >
            {/* Left Side: Image */}
            <div className="w-full md:w-[35%] flex justify-center md:justify-end p-0 md:p-0 h-64 md:h-full mt-4 md:mt-0">
              <img
                src={slide.image}
                alt="Jewellery"
                className="h-full md:h-[350px] w-auto object-contain object-center md:object-right transition-transform duration-1000 ease-out hover:scale-105"
              />
            </div>
            
            {/* Right Side: Content */}
            <div className="w-full md:w-[65%] flex flex-col justify-center px-6 md:pl-12 md:pr-8 py-4 md:py-10 text-center md:text-left h-full">
              <h1 className="text-[28px] leading-tight md:text-[3rem] md:leading-tight font-sans font-light text-white mb-6 md:mb-10 tracking-wider uppercase">
                {slide.title}
              </h1>
              
              <div className="grid grid-cols-2 gap-y-6 md:flex md:flex-nowrap md:items-center md:justify-start md:gap-6 mb-6 md:mb-10 pb-6 md:pb-10 border-b border-gray-800/80 w-full overflow-hidden md:overflow-visible px-4 md:px-0 mx-auto md:mx-0">
                <div className="hidden md:block w-px h-12 bg-gray-800/80"></div>
                
                {slide.stats.map((stat, i) => (
                  <div key={i} className="flex items-center">
                    <div className="flex flex-col items-center md:flex-shrink-0">
                      <span className="text-gray-400 text-[10px] mb-2 tracking-widest md:tracking-[0.2em] uppercase text-center">{stat.label}</span>
                      <span className="text-[#d4a853] text-xl md:text-2xl font-light">{stat.value}</span>
                    </div>
                    {i < slide.stats.length - 1 && (
                      <div className="hidden md:block w-px h-12 bg-gray-800/80 flex-shrink-0 ml-6"></div>
                    )}
                  </div>
                ))}
                
                <div className="hidden md:block w-px h-12 bg-gray-800/80 ml-6"></div>
              </div>
              
              <div className="flex flex-col md:flex-row flex-wrap items-center justify-center md:justify-start gap-4 md:gap-6 text-gray-300 text-[13px] md:ml-12">
                <div className="flex items-center gap-2">
                  <RefreshCcw className="w-4 h-4 text-gray-400" /> <span className="font-light">14 days return</span>
                </div>
                <div className="hidden md:block w-px h-3 bg-gray-800"></div>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-gray-400" /> <span className="font-light">Free insured shipping</span>
                </div>
                <div className="hidden md:block w-px h-3 bg-gray-800"></div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-gray-400" /> <span className="font-light">Hallmark Jewellery</span>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Carousel Indicators */}
        <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-3 z-20">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentSlide ? 'w-8 bg-[#d4a853]' : 'w-2 bg-gray-600 hover:bg-gray-400'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* 1. Shop by Category */}
      {categoriesSection}

      {/* 2. Trending Now */}
      <section className="py-16 bg-gradient-to-br from-[#faf8f5] to-[#f5f0ea]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading 
            title="TRENDING NOW" 
            subtitle="Stay ahead of the curve with our most popular and sought-after jewellery pieces."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/collections" className="bg-[#1a1a1a] text-white font-bold text-[15px] px-8 py-3 rounded-lg shadow-sm hover:bg-[#333] transition-colors inline-flex items-center justify-center">
              View All Trending
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Best Sellers */}
      <section className="py-16 bg-gradient-to-bl from-white via-[#fdfcfa] to-[#f8f5f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading 
            title="BEST SELLERS" 
            subtitle="Discover the timeless classics that our customers love the most."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellerProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/collections" className="bg-[#1a1a1a] text-white font-bold text-[15px] px-8 py-3 rounded-lg shadow-sm hover:bg-[#333] transition-colors inline-flex items-center justify-center">
              View All Best Sellers
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Dailywear Jewellery */}
      <section className="py-16 bg-gradient-to-tr from-[#f8f5f0] to-[#fdfcfa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading 
            title="DAILYWEAR JEWELLERY" 
            subtitle="Elegant and durable designs perfect for your everyday style."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {dailyWearProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/collections" className="bg-[#1a1a1a] text-white font-bold text-[15px] px-8 py-3 rounded-lg shadow-sm hover:bg-[#333] transition-colors inline-flex items-center justify-center">
              View All Dailywear
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Choose Your Look */}
      <section className="py-20 bg-gradient-to-b from-white via-[#fdfcfa] to-[#f9f7f3] relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-10 right-10 w-72 h-72 bg-[#d4a853]/[0.03] rounded-full blur-[80px] pointer-events-none"></div>
        <div className="absolute bottom-10 left-10 w-72 h-72 bg-[#d4a853]/[0.03] rounded-full blur-[80px] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Premium Section Header */}
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#d4a853]/50"></div>
              <Sparkles className="w-4 h-4 text-[#d4a853]" />
              <span className="text-[#d4a853] text-[11px] tracking-[0.3em] uppercase font-medium">Curated For You</span>
              <Sparkles className="w-4 h-4 text-[#d4a853]" />
              <div className="h-px w-10 bg-gradient-to-l from-transparent to-[#d4a853]/50"></div>
            </div>
            <h2 className="text-[1.75rem] md:text-3xl font-sans font-bold text-gray-900 tracking-wide uppercase mb-4">
              CHOOSE YOUR LOOK
            </h2>
            <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto font-light px-4">
              Curated jewellery collections tailored for every special moment and occasion.
            </p>
            <div className="flex items-center justify-center gap-2 mt-6">
              <div className="h-px w-12 bg-gray-300"></div>
              <Diamond className="w-3 h-3 text-[#d4a853]" />
              <div className="h-px w-12 bg-gray-300"></div>
            </div>
          </div>

          {/* Flex Row Layout */}
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-5">
            {occasions.map((occasion, index) => (
              <Link
                key={occasion.name}
                to={`/occasion/${occasion.name.toLowerCase()}`}
                className={`group relative overflow-hidden rounded-2xl w-full ${
                  index === 0 ? 'lg:w-2/5' : 'lg:flex-1'
                }`}
              >
                <div className="relative overflow-hidden h-72 md:h-80 lg:h-[450px] w-full">
                  {/* Image */}
                  <img
                    src={occasion.image}
                    alt={occasion.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/5 group-hover:from-black/85 group-hover:via-black/40 transition-all duration-500"></div>
                  
                  {/* Gold border reveal on hover */}
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#d4a853]/40 rounded-2xl transition-all duration-500"></div>
                  
                  {/* Corner gold accent */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-2 group-hover:translate-x-0">
                    <div className="w-8 h-8 border-t-2 border-r-2 border-[#d4a853]/60 rounded-tr-lg"></div>
                  </div>
                  <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform -translate-x-2 group-hover:translate-x-0">
                    <div className="w-8 h-8 border-b-2 border-l-2 border-[#d4a853]/60 rounded-bl-lg"></div>
                  </div>
                  
                  {/* Content */}
                  <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-[1.5px] bg-[#d4a853] transform origin-left group-hover:scale-x-150 transition-transform duration-500"></div>
                      <span className="text-[#d4a853] text-[10px] tracking-[0.25em] uppercase font-medium">
                        {occasion.name} Collection
                      </span>
                    </div>
                    <h3 className={`font-serif font-bold text-white mb-1.5 ${
                      index === 0 ? 'text-3xl md:text-4xl' : 'text-2xl'
                    }`}>
                      {occasion.name}
                    </h3>
                    <p className={`text-gray-300/80 font-light ${
                      index === 0 ? 'text-sm md:text-base max-w-sm' : 'text-xs md:text-sm'
                    }`}>
                      {occasion.subtitle}
                    </p>
                    
                    {/* Explore button */}
                    <div className="flex items-center gap-2 mt-3 text-[#d4a853] text-sm font-medium opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                      <span>Explore</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>



      {/* Testimonials */}
      <section className="py-20 relative overflow-hidden">
        {/* Luxury Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0805] via-[#0f0c07] to-[#0a0805]"></div>
        {/* Subtle gold ambient glows */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#d4a853]/[0.03] rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#d4a853]/[0.02] rounded-full blur-[120px] pointer-events-none"></div>
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-[0.015] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23d4a853\' fill-opacity=\'1\'%3E%3Cpath d=\'M20 20.5V18H0v-2h20v-2H0v-2h20v-2H0V8h20V6H0V4h20V2H0V0h22v20h2V0h2v20h2V0h2v20h2V0h2v20h2V0h2v20.5z\'/%3E%3C/g%3E%3C/svg%3E")' }}></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Premium Section Header */}
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#d4a853]/50"></div>
              <Sparkles className="w-4 h-4 text-[#d4a853]" />
              <span className="text-[#d4a853] text-[11px] tracking-[0.3em] uppercase font-medium">Testimonials</span>
              <Sparkles className="w-4 h-4 text-[#d4a853]" />
              <div className="h-px w-10 bg-gradient-to-l from-transparent to-[#d4a853]/50"></div>
            </div>
            <h2 className="text-[1.75rem] md:text-3xl font-sans font-bold text-white tracking-wide uppercase mb-4">
              OUR HAPPY CUSTOMERS
            </h2>
            <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto font-light px-4">
              Real stories from people who trust us with their most precious moments.
            </p>
            <div className="flex items-center justify-center gap-2 mt-6">
              <div className="h-px w-12 bg-gray-700"></div>
              <Diamond className="w-3 h-3 text-[#d4a853]" />
              <div className="h-px w-12 bg-gray-700"></div>
            </div>
          </div>

          {/* Testimonial Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="group relative bg-white/[0.03] backdrop-blur-sm rounded-2xl border border-white/[0.06] hover:border-[#d4a853]/20 transition-all duration-500 hover:bg-white/[0.06] hover:shadow-[0_8px_40px_rgba(212,168,83,0.06)]"
              >
                {/* Gold gradient top accent */}
                <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-[#d4a853]/30 to-transparent"></div>

                <div className="p-8">
                  {/* Large decorative quote */}
                  <div className="mb-5">
                    <svg className="w-10 h-10 text-[#d4a853]/20 group-hover:text-[#d4a853]/30 transition-colors duration-500" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
                    </svg>
                  </div>

                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#d4a853] text-[#d4a853]" />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-gray-400 mb-6 leading-relaxed text-[15px] font-light">
                    "{testimonial.text}"
                  </p>

                  {/* Purchased Product Tag */}
                  <div className="mb-6">
                    <span className="inline-flex items-center gap-1.5 text-[10px] tracking-wider uppercase text-[#d4a853]/70 bg-[#d4a853]/[0.06] border border-[#d4a853]/10 px-3 py-1.5 rounded-full">
                      <Gem className="w-3 h-3" />
                      Purchased: {testimonial.product}
                    </span>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-gradient-to-r from-white/[0.06] via-white/[0.03] to-transparent mb-6"></div>

                  {/* Customer Info */}
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-white text-sm">
                          {testimonial.name}
                        </h4>
                        {/* Online dot */}
                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                      </div>
                      <p className="text-xs text-gray-600">
                        {testimonial.location}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-emerald-500/70">
                      <Award className="w-3 h-3" />
                      <span>Verified</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Stats Bar */}
          <div className="mt-14 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
            {[
              { value: "10,000+", label: "Happy Customers" },
              { value: "4.9/5", label: "Average Rating" },
              { value: "98%", label: "Would Recommend" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#d4a853] to-[#f0d48a] bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-xs text-gray-600 tracking-wider uppercase mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Sifa Assurance (Moved to bottom) */}
      <section className="py-10 bg-gradient-to-r from-[#0a0a0a] to-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-[1.5rem] md:text-2xl font-sans font-bold text-white tracking-wide uppercase mb-3">
              THE SIFA ASSURANCE
            </h2>
            <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto font-light px-4">
              Shop with confidence knowing you receive authentic products and premium services.
            </p>
            <div className="w-16 h-[2px] bg-[#d4a853] mx-auto mt-4 mb-2"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="flex flex-col items-center text-center gap-2 bg-white/5 p-6 rounded-2xl shadow-sm border border-white/10 hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-1">
                <Truck className="w-6 h-6 text-[#d4a853]" />
              </div>
              <div>
                <h3 className="font-bold text-white mb-1 text-sm md:text-base">Free Insured Shipping</h3>
                <p className="text-xs text-gray-400 leading-relaxed">Fast and fully insured delivery on all orders across the country.</p>
              </div>
            </div>
            <div className="flex flex-col items-center text-center gap-2 bg-white/5 p-6 rounded-2xl shadow-sm border border-white/10 hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-1">
                <Lock className="w-6 h-6 text-[#d4a853]" />
              </div>
              <div>
                <h3 className="font-bold text-white mb-1 text-sm md:text-base">Secure Payment</h3>
                <p className="text-xs text-gray-400 leading-relaxed">100% secure transactions with encrypted payment gateways.</p>
              </div>
            </div>
            <div className="flex flex-col items-center text-center gap-2 bg-white/5 p-6 rounded-2xl shadow-sm border border-white/10 hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-1">
                <Award className="w-6 h-6 text-[#d4a853]" />
              </div>
              <div>
                <h3 className="font-bold text-white mb-1 text-sm md:text-base">Certified Jewels</h3>
                <p className="text-xs text-gray-400 leading-relaxed">Authentic, hallmarked, and fully certified precious jewellery.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
