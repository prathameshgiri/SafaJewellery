import { useState } from "react";
import { Link } from "react-router-dom";
import { Sparkles, CheckCircle2, ShieldCheck, Eye, EyeOff, ArrowLeft } from "lucide-react";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    console.log("Signup with", { name, email, phone, password });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#8ed0f3] to-[#ebf8ff] flex items-center justify-center p-6 md:p-12 font-sans relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.4] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#60a5fa 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      
      <div className="max-w-[1200px] w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center relative z-10">
        
        {/* Left Column: Info (Hidden on Mobile) */}
        <div className="hidden lg:flex flex-col space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-400/30 bg-white/60 backdrop-blur-sm text-sm font-medium text-blue-700 shadow-sm mb-6">
              <Sparkles className="w-4 h-4" /> Welcome to Safa Jewellery
            </div>
            <h1 className="text-4xl xl:text-5xl font-extrabold text-[#0f172a] leading-[1.15] tracking-tight mb-4">
              Unlock access to <br/>
              <span className="text-blue-600">exclusive collections.</span>
            </h1>
            <p className="text-[#334155] text-lg leading-relaxed max-w-lg">
              Join an exclusive network of jewellery lovers and connoisseurs. We provide the finest craftsmanship and premium quality from day one.
            </p>
          </div>

          <div className="space-y-6 max-w-lg">
            <div className="flex gap-4">
              <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
              <p className="text-[#334155] leading-relaxed">
                <strong className="text-[#0f172a] font-semibold">Premium Craftsmanship:</strong> Access our latest and most exclusive 1gm gold and diamond designs instantly.
              </p>
            </div>
            <div className="flex gap-4">
              <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
              <p className="text-[#334155] leading-relaxed">
                <strong className="text-[#0f172a] font-semibold">Exclusive Community:</strong> Connect with us for early access to new launches, special offers, and events.
              </p>
            </div>
            <div className="flex gap-4">
              <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
              <p className="text-[#334155] leading-relaxed">
                <strong className="text-[#0f172a] font-semibold">Accelerated Support:</strong> Dedicated customer service for a seamless shopping experience.
              </p>
            </div>
          </div>

          <div className="pt-8 text-xs text-[#64748b] border-t border-blue-400/20 max-w-lg mt-4">
            <p className="font-semibold text-[#0f172a] text-sm mb-1">Shop with Safa Jewellery</p>
            <p>&copy; {new Date().getFullYear()} Safa Jewellery | <a href="https://build.prathameshgiri.in/" target="_blank" rel="noopener noreferrer" className="hover:text-[#0f172a] transition-colors">Build with Prathamesh Giri.</a></p>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="flex flex-col items-center w-full max-w-md mx-auto lg:mx-0 lg:ml-auto mt-8 lg:mt-0">
          <div className="bg-transparent lg:bg-white/90 lg:backdrop-blur-xl p-0 lg:p-10 rounded-none lg:rounded-[2rem] shadow-none lg:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border-none lg:border-white/50 w-full relative">
            <div className="mb-8 lg:mb-8 text-center lg:text-left">
              <h2 className="text-4xl lg:text-3xl font-bold text-[#0f172a] mb-2 tracking-tight">Create Account</h2>
              <p className="text-[#475569] text-sm">Join Safa Jewellery today</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#334155] mb-1.5">Full Name <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#334155] mb-1.5">Email <span className="text-red-500">*</span></label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#334155] mb-1.5">Phone Number <span className="text-red-500">*</span></label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  placeholder="+91 00000 00000"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#334155] mb-1.5">Password <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-4 pr-10 py-2.5 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#334155] mb-1.5">Confirm <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full pl-4 pr-10 py-2.5 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl shadow-lg shadow-blue-600/30 transition-all active:scale-[0.98]"
                >
                  Sign up
                </button>
              </div>

              <div className="text-center pt-4 mt-2">
                <p className="text-sm text-[#475569]">
                  Already have an account?{" "}
                  <Link to="/login" className="font-semibold text-blue-500 hover:text-blue-600">
                    Sign in
                  </Link>
                </p>
              </div>
            </form>
          </div>

          <div className="mt-8">
            <Link to="/" className="inline-flex items-center gap-2 text-sm text-[#475569] hover:text-[#0f172a] transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Home
            </Link>
          </div>

          {/* Mobile Footer Info */}
          <div className="lg:hidden mt-12 pt-8 text-center w-full">
            <p className="font-bold text-[#0f172a] text-base mb-1">Shop with <span className="text-blue-600">Safa Jewellery</span></p>
            <p className="text-xs text-[#64748b] mb-8">
              &copy; {new Date().getFullYear()} Safa Jewellery | <a href="https://build.prathameshgiri.in/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">Build with Prathamesh Giri.</a>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
