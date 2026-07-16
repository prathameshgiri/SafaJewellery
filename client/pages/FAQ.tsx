import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ChevronDown, MessageSquare, ShieldCheck, Truck, RotateCcw } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const faqCategories = [
  {
    id: "general",
    title: "General Inquiries",
    icon: ShieldCheck,
    questions: [
      {
        q: "Are all your jewellery pieces certified?",
        a: "Yes, every piece of jewellery from Safa Jewellery comes with a hallmark certification and a certificate of authenticity for diamonds and precious stones."
      },
      {
        q: "Do you offer custom jewellery design services?",
        a: "Absolutely. We specialize in bespoke designs. You can consult with our design experts to bring your dream jewellery to life."
      },
      {
        q: "How can I find my ring size?",
        a: "You can use our online ring sizing guide, or visit our store to get professionally measured by our staff."
      }
    ]
  },
  {
    id: "shipping",
    title: "Orders & Shipping",
    icon: Truck,
    questions: [
      {
        q: "How do I track my order?",
        a: "Once your order is dispatched, you will receive an email with a tracking number and a link to monitor your shipment's progress."
      },
      {
        q: "Is the shipping insured?",
        a: "Yes, all our shipments are fully insured during transit until they are securely delivered to your doorstep."
      },
      {
        q: "How long does delivery take?",
        a: "Standard delivery within India takes 3-5 business days. Custom orders or international shipping may take longer. You will be informed of the exact timeframe during checkout."
      }
    ]
  },
  {
    id: "returns",
    title: "Returns & Exchanges",
    icon: RotateCcw,
    questions: [
      {
        q: "What is your return policy?",
        a: "We offer a hassle-free 14-day return policy for most items. The jewellery must be in its original condition with all tags and certificates intact."
      },
      {
        q: "How do I initiate a return?",
        a: "You can initiate a return by contacting our customer support team or logging into your account and selecting the 'Return Item' option under your order history."
      },
      {
        q: "Are custom pieces returnable?",
        a: "Bespoke or personalized items are generally non-returnable unless there is a manufacturing defect."
      }
    ]
  }
];

function Accordion({ question, answer, isOpen, onClick }: { question: string, answer: string, isOpen: boolean, onClick: () => void }) {
  return (
    <div className={`border border-gray-200 rounded-2xl overflow-hidden transition-all duration-300 ${isOpen ? 'shadow-md border-[#d4a853]/40 bg-white' : 'bg-gray-50/50 hover:bg-gray-50'}`}>
      <button
        className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
        onClick={onClick}
      >
        <span className={`font-semibold text-base md:text-lg transition-colors ${isOpen ? 'text-[#d4a853]' : 'text-gray-900'}`}>
          {question}
        </span>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-[#d4a853]/10 text-[#d4a853]' : 'bg-gray-100 text-gray-500'}`}>
          <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </div>
      </button>
      <div 
        className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className="w-12 h-px bg-[#d4a853]/30 mb-4"></div>
        <p className="text-gray-600 leading-relaxed font-light">{answer}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>("general-0");
  const [activeCategory, setActiveCategory] = useState("general");

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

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
        <div className="relative w-full h-[30vh] md:h-[40vh] flex flex-col items-center justify-center mb-12">
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#1c1915] via-[#12100e] to-[#0a0805]">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-full bg-[#d4a853]/[0.08] rounded-full blur-[120px] pointer-events-none"></div>
          </div>
          
          <div className="relative z-10 text-center px-6 flex flex-col items-center w-full">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#d4a853]/70"></div>
              <span className="text-[#d4a853] tracking-[0.4em] text-xs md:text-sm font-medium uppercase">
                Help Center
              </span>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#d4a853]/70"></div>
            </div>

            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white tracking-wider mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto font-light">
              Find answers to common questions about our jewelry, shipping, returns, and more.
            </p>
          </div>
        </div>

        {/* FAQ Content */}
        <section className="py-8 mb-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-12">
              
              {/* Sidebar Navigation */}
              <div className="lg:w-1/3">
                <div className="sticky top-24 bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                  <h3 className="text-lg font-serif font-bold text-gray-900 mb-6 uppercase tracking-wide">Categories</h3>
                  <div className="space-y-2">
                    {faqCategories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setActiveCategory(cat.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left ${
                          activeCategory === cat.id 
                            ? 'bg-gray-900 text-white shadow-md' 
                            : 'text-gray-600 hover:bg-gray-50 hover:text-[#d4a853]'
                        }`}
                      >
                        <cat.icon className={`w-5 h-5 ${activeCategory === cat.id ? 'text-[#d4a853]' : 'text-gray-400'}`} />
                        <span className="font-medium text-sm tracking-wide">{cat.title}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Accordion Questions */}
              <div className="lg:w-2/3">
                {faqCategories.map((category) => (
                  <div 
                    key={category.id} 
                    className={`transition-all duration-500 ${activeCategory === category.id ? 'block opacity-100' : 'hidden opacity-0'}`}
                  >
                    <div className="mb-8">
                      <h2 className="text-2xl font-serif font-bold text-gray-900 mb-2">{category.title}</h2>
                      <div className="w-16 h-1 bg-[#d4a853] rounded-full"></div>
                    </div>
                    
                    <div className="space-y-4">
                      {category.questions.map((item, index) => {
                        const id = `${category.id}-${index}`;
                        return (
                          <Accordion
                            key={id}
                            question={item.q}
                            answer={item.a}
                            isOpen={openId === id}
                            onClick={() => toggleAccordion(id)}
                          />
                        );
                      })}
                    </div>
                  </div>
                ))}

                {/* Still Need Help CTA */}
                <div className="mt-16 bg-[#1a1a1a] rounded-2xl p-8 md:p-10 text-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#d4a853]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6 relative z-10">
                    <MessageSquare className="w-8 h-8 text-[#d4a853]" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-white mb-4 relative z-10">Still have questions?</h3>
                  <p className="text-gray-400 font-light mb-8 max-w-md mx-auto relative z-10">
                    Can't find the answer you're looking for? Please chat to our friendly team.
                  </p>
                  <Link 
                    to="/contact" 
                    className="inline-flex items-center justify-center bg-[#d4a853] text-black font-bold tracking-wider uppercase px-8 py-3.5 rounded-xl hover:bg-white transition-colors duration-300 relative z-10"
                  >
                    Get in Touch
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
