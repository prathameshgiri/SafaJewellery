import { Link } from "react-router-dom";
import { Award, Heart, Users, Globe, Sparkles, Diamond, ShieldCheck, Gem, RefreshCcw, Crown, Truck, ArrowRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function About() {
  const values = [
    {
      icon: Award,
      title: "Craftsmanship",
      description:
        "Each piece is meticulously crafted by our master artisans with decades of experience.",
    },
    {
      icon: Heart,
      title: "Quality",
      description:
        "We use only certified materials and gemstones to ensure authenticity and durability.",
    },
    {
      icon: Users,
      title: "Customer First",
      description:
        "Your satisfaction is our priority. We provide 30-day returns and lifetime guarantees.",
    },
    {
      icon: Globe,
      title: "Heritage",
      description:
        "We blend traditional Indian jewellery making with contemporary design sensibilities.",
    },
  ];

  const timeline = [
    { year: "2026", event: "Safa Jewellery founded by Sahil Shaikh in Latur" },
    {
      year: "2026",
      event: "Opened our luxurious flagship store at Mirkale Corner",
    },
    { year: "2026", event: "Became certified by Bureau of Indian Standards (BIS)" },
    { year: "2026", event: "Launched our digital-first retail experience" },
  ];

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
            <span className="text-foreground font-medium">About Us</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden flex flex-col justify-center min-h-[40vh] md:min-h-[50vh]">
        {/* Background Image & Overlays */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1515562141207-6811bcb33338?q=80&w=2000&auto=format"
            alt="Safa Jewellery Craftsmanship"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0805]/90 via-[#0a0805]/70 to-[#0f0c07]/95"></div>
          {/* Subtle gold ambient glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-full bg-[#d4a853]/[0.15] rounded-full blur-[120px] pointer-events-none"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 flex flex-col items-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#d4a853]/70"></div>
            <span className="text-[#d4a853] text-xs md:text-sm tracking-[0.4em] uppercase font-medium">Since 2026</span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#d4a853]/70"></div>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif font-bold mb-6 text-white tracking-wider">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4a853] via-[#f0d48a] to-[#d4a853]">Story</span>
          </h1>
          
          <p className="text-base md:text-lg lg:text-xl max-w-2xl mx-auto text-gray-300 font-light leading-relaxed">
            A legacy of master craftsmanship, authentic traditions, and breathtaking elegance brought to the heart of Latur.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="heading-lg mb-6">Our Story</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Safa Jewellery is a legacy of artisanal excellence, bringing traditional Indian jewellery craftsmanship to the modern era. Since our inception in Latur, we've been crafting timeless pieces that celebrate life's most precious moments.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Every piece tells a story of passion, precision, and pride. We believe in creating jewellery that not only looks beautiful but also stands the test of time.
              </p>
              <Link to="/contact" className="bg-[#1a1a1a] text-white font-bold text-[15px] px-8 py-3 rounded-lg shadow-sm hover:bg-[#333] transition-colors inline-flex items-center justify-center">
                Learn More About Us
              </Link>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] h-[300px] md:h-[450px]">
              <img
                src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format"
                alt="Safa Jewellery Craftsmen"
                className="w-full h-full object-cover object-center"
              />
              {/* Subtle inner border */}
              <div className="absolute inset-0 border border-black/5 rounded-2xl pointer-events-none"></div>
            </div>
          </div>

        </div>
      </section>

      {/* Our Values & Journey - Luxury Dark Section */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-br from-[#0a0805] via-[#0f0c07] to-[#0a0805]">
        {/* Subtle gold ambient glows */}
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#d4a853]/[0.03] rounded-full blur-[150px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-[#d4a853]/[0.02] rounded-full blur-[150px] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Our Values */}
          <div className="mb-32">
            <div className="text-center mb-14">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#d4a853]/50"></div>
                <Sparkles className="w-4 h-4 text-[#d4a853]" />
                <span className="text-[#d4a853] text-[11px] tracking-[0.3em] uppercase font-medium">Principles</span>
                <Sparkles className="w-4 h-4 text-[#d4a853]" />
                <div className="h-px w-10 bg-gradient-to-l from-transparent to-[#d4a853]/50"></div>
              </div>
              <h2 className="text-[1.75rem] md:text-3xl font-sans font-bold text-white tracking-wide uppercase mb-4">
                Our Core Values
              </h2>
              <div className="flex items-center justify-center gap-2 mt-6">
                <div className="h-px w-12 bg-gray-700"></div>
                <Diamond className="w-3 h-3 text-[#d4a853]" />
                <div className="h-px w-12 bg-gray-700"></div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="group relative bg-white/[0.02] backdrop-blur-sm rounded-2xl border border-white/[0.05] hover:border-[#d4a853]/30 transition-all duration-500 hover:bg-white/[0.04] p-8 text-center"
                >
                  {/* Top gold accent line */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gradient-to-r from-transparent via-[#d4a853] to-transparent group-hover:w-full transition-all duration-700"></div>
                  
                  <div className="w-16 h-16 mx-auto bg-[#d4a853]/[0.05] rounded-full border border-[#d4a853]/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#d4a853]/[0.1] transition-all duration-500">
                    <value.icon className="w-7 h-7 text-[#d4a853]" />
                  </div>
                  <h3 className="font-serif font-bold text-white text-xl mb-3 group-hover:text-[#d4a853] transition-colors duration-300">
                    {value.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed font-light">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#d4a853]/50"></div>
                <Sparkles className="w-4 h-4 text-[#d4a853]" />
                <span className="text-[#d4a853] text-[11px] tracking-[0.3em] uppercase font-medium">History</span>
                <Sparkles className="w-4 h-4 text-[#d4a853]" />
                <div className="h-px w-10 bg-gradient-to-l from-transparent to-[#d4a853]/50"></div>
              </div>
              <h2 className="text-[1.75rem] md:text-3xl font-sans font-bold text-white tracking-wide uppercase mb-4">
                Our Journey
              </h2>
            </div>

            <div className="max-w-3xl mx-auto relative">
              {/* Vertical Line */}
              <div className="absolute left-[19px] md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-[#d4a853]/30 to-transparent"></div>

              {timeline.map((item, index) => (
                <div key={item.year} className={`relative flex flex-col md:flex-row gap-8 md:gap-0 mb-12 last:mb-0 group ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}>
                  
                  {/* Timeline Dot */}
                  <div className="absolute left-[14px] md:left-1/2 md:-translate-x-1/2 w-[11px] h-[11px] rounded-full bg-[#d4a853] shadow-[0_0_15px_rgba(212,168,83,0.6)] ring-4 ring-[#0a0805] group-hover:scale-150 transition-transform duration-500 z-10 mt-[6px] md:mt-[22px]"></div>
                  
                  {/* Year Spacer for Desktop */}
                  <div className="hidden md:block w-1/2 px-12">
                    <div className={`flex items-center h-full ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                      <span className="text-4xl md:text-5xl font-serif font-bold text-[#d4a853]/10 group-hover:text-[#d4a853]/30 transition-colors duration-500">
                        {item.year}
                      </span>
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className="ml-12 md:ml-0 md:w-1/2 md:px-12">
                    <div className="bg-white/[0.02] backdrop-blur-sm border border-white/[0.05] rounded-2xl p-6 group-hover:border-[#d4a853]/30 group-hover:bg-white/[0.04] transition-all duration-500">
                      <h3 className="font-serif text-3xl font-bold text-[#d4a853] mb-2 flex items-center gap-3">
                        {item.year}
                        <span className="h-px flex-1 bg-gradient-to-r from-[#d4a853]/30 to-transparent"></span>
                      </h3>
                      <p className="text-gray-400 font-light leading-relaxed">
                        {item.event}
                      </p>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Founder Section */}
          <div className="bg-gold-50 rounded-lg p-12 text-center">
            <h2 className="heading-lg mb-6">A Message from Our Founder</h2>
            <blockquote className="text-lg italic text-muted-foreground mb-6 max-w-2xl mx-auto leading-relaxed">
              "At Safa, we believe that jewellery is more than just an accessory. It's a reflection of
              identity, a celebration of culture, and a keeper of memories. Every piece we create is
              imbued with passion, skill, and respect for our heritage. We are committed to preserving
              the art of traditional jewellery making while embracing modern innovation."
            </blockquote>
            <p className="font-serif text-xl font-bold text-foreground">
              — Sahil Shaikh, Founder
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-8 md:py-12 bg-foreground text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center">
            {[
              { number: "50,000+", label: "Happy Customers" },
              { number: "20,000+", label: "Products" },
              { number: "100%", label: "Certified Authentic" },
              { number: "1,000+", label: "Premium Designs" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl md:text-3xl font-serif font-bold text-gold-400 mb-1">
                  {stat.number}
                </p>
                <p className="text-gold-200 text-xs md:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-b from-[#fdfcfa] via-white to-[#f9f7f3] relative overflow-hidden">
        {/* Subtle decorative background elements */}
        <div className="absolute top-20 right-0 w-64 h-64 bg-[#d4a853]/[0.05] rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-20 left-0 w-64 h-64 bg-[#d4a853]/[0.05] rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#d4a853]/50"></div>
              <Sparkles className="w-4 h-4 text-[#d4a853]" />
              <span className="text-[#d4a853] text-[11px] tracking-[0.3em] uppercase font-medium">The Safa Difference</span>
              <Sparkles className="w-4 h-4 text-[#d4a853]" />
              <div className="h-px w-10 bg-gradient-to-l from-transparent to-[#d4a853]/50"></div>
            </div>
            <h2 className="text-[1.75rem] md:text-3xl font-sans font-bold text-gray-900 tracking-wide uppercase mb-4">
              Why Choose Safa
            </h2>
            <div className="flex items-center justify-center gap-2 mt-6">
              <div className="h-px w-12 bg-gray-300"></div>
              <Diamond className="w-3 h-3 text-[#d4a853]" />
              <div className="h-px w-12 bg-gray-300"></div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: ShieldCheck,
                title: "Certified & Authentic",
                description:
                  "All our jewellery comes with BIS certification and authenticity guarantees. We never compromise on quality.",
              },
              {
                icon: Gem,
                title: "Lifetime Excellence",
                description:
                  "Lifetime authentication guarantee, free cleaning & polishing, and dedicated customer support for all your needs.",
              },
              {
                icon: RefreshCcw,
                title: "Easy Returns",
                description:
                  "Not satisfied? Return within 30 days for a full refund. We believe in complete customer satisfaction.",
              },
              {
                icon: Award,
                title: "Master Craftsmen",
                description:
                  "Our pieces are created by experienced artisans who have honed their craft over decades of dedication.",
              },
              {
                icon: Crown,
                title: "Heritage Design",
                description:
                  "We blend traditional Indian jewellery aesthetics with contemporary sensibilities for timeless pieces.",
              },
              {
                icon: Truck,
                title: "Fast Delivery",
                description:
                  "Securely packaged and delivered within 3-5 days. Express shipping available for urgent orders.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-[0_8px_30px_rgba(212,168,83,0.12)] transition-all duration-500 border border-gray-100 hover:border-[#d4a853]/30 overflow-hidden"
              >
                {/* Decorative hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#d4a853]/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-14 h-14 bg-gray-50 group-hover:bg-[#d4a853]/[0.08] rounded-full flex items-center justify-center mb-5 transition-colors duration-500 border border-gray-100 group-hover:border-[#d4a853]/20">
                    <item.icon className="w-6 h-6 text-gray-400 group-hover:text-[#d4a853] transition-colors duration-500" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-gray-900 mb-3 group-hover:text-[#d4a853] transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed group-hover:text-gray-600 transition-colors duration-300">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=2000&auto=format"
            alt="Jewellery Collection"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0805] via-[#0a0805]/90 to-[#0f0c07]/80"></div>
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#d4a853]/70"></div>
            <Crown className="w-5 h-5 text-[#d4a853]" />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#d4a853]/70"></div>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-white leading-tight">
            Ready to Find Your <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4a853] via-[#f0d48a] to-[#d4a853]">Perfect Jewel?</span>
          </h2>
          
          <p className="text-base md:text-lg max-w-xl mx-auto text-gray-300 font-light leading-relaxed mb-10">
            Explore our curated collection of authentic Indian jewellery and find pieces that celebrate your unique story and elevate your everyday style.
          </p>
          
          <Link 
            to="/collections" 
            className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-[#0a0805] bg-gradient-to-r from-[#d4a853] via-[#f0d48a] to-[#d4a853] rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(212,168,83,0.4)]"
          >
            <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-black"></span>
            <span className="relative flex items-center gap-2">
              Start Shopping Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
