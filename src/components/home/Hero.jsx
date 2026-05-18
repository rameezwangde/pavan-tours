import { motion } from 'framer-motion';
import { Hash, MapPin, Calendar, Search } from 'lucide-react';

const Hero = () => {
  const heroImage = 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=1200&q=80';

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center bg-gradient-to-br from-[#f8faec] to-[#e8eedd] pt-32 pb-20 overflow-hidden">
      
      {/* Decorative Grid Lines Background */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hero-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-grid)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Side: Typography */}
          <div className="flex flex-col items-start z-20 order-2 lg:order-1 mt-12 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              {/* Pill Badge */}
              <div className="inline-flex items-center gap-2 bg-white text-black border-2 border-black text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-8">
                <Hash size={14} className="text-[var(--color-accent)] stroke-[4]" />
                BESPOKE HOLIDAYS FROM PUNE
              </div>

              {/* Small Tracking Text */}
              <div className="space-y-2 mb-8">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-600 font-semibold">
                  DOMESTIC / INTERNATIONAL / CORPORATE
                </p>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-600 font-semibold">
                  THE ART OF TRAVELING BEAUTIFULLY
                </p>
              </div>

              {/* Massive Serif Headline */}
              <h1 className="text-6xl md:text-8xl lg:text-[7.5rem] font-heading font-black text-black leading-[0.95] tracking-tight uppercase">
                PRIVATE<br/>
                <span className="italic font-light">JOURNEYS</span><br/>
                CRAFTED FOR<br/>
                WONDER
              </h1>

              {/* Enquiry Card Integration */}
              <div className="mt-16 w-full max-w-2xl bg-white border-[3px] border-black rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-4 flex flex-col md:flex-row items-center gap-4">
                <div className="flex-1 w-full pl-2">
                  <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest block mb-1">Destination</label>
                  <div className="flex items-center">
                    <MapPin size={16} className="text-black mr-2" />
                    <input type="text" placeholder="Where do you want to go?" className="bg-transparent text-black font-semibold w-full focus:outline-none placeholder-slate-400" />
                  </div>
                </div>
                <div className="hidden md:block w-[2px] h-10 bg-slate-200"></div>
                <div className="flex-1 w-full pl-2">
                  <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest block mb-1">Travel Style</label>
                  <div className="flex items-center">
                    <Calendar size={16} className="text-black mr-2" />
                    <select className="bg-transparent text-black font-semibold w-full focus:outline-none appearance-none cursor-pointer">
                      <option value="group">Group Tour</option>
                      <option value="custom">Customized Holiday</option>
                      <option value="corporate">Corporate Travel</option>
                    </select>
                  </div>
                </div>
                <button className="w-full md:w-auto p-4 bg-[var(--color-accent)] border-[2px] border-black rounded-xl text-black font-bold hover:bg-black hover:text-white transition-colors flex items-center justify-center shrink-0 group">
                  <Search size={20} className="mr-2 md:mr-0 group-hover:scale-110 transition-transform" />
                  <span className="md:hidden">Plan My Trip</span>
                </button>
              </div>

            </motion.div>
          </div>

          {/* Right Side: Cinematic Video & Images */}
          <div className="relative flex items-center justify-center lg:justify-end z-10 order-1 lg:order-2 h-[400px] lg:h-[700px] w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
              className="relative w-full max-w-[500px] aspect-[4/5] lg:aspect-[3/4]"
            >
              {/* Main Arched Image */}
              <div className="absolute inset-0 border-[3px] border-black rounded-t-full shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] overflow-hidden bg-gradient-to-br from-[var(--color-accent)] via-[var(--color-primary)] to-[var(--color-accent-light)] z-10">
                <img 
                  src={heroImage} 
                  alt="Cinematic Travel View" 
                  className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-1000"
                />
                {/* Overlay gradient to ensure contrast if needed */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none"></div>
              </div>

              {/* Floating Images */}
              <motion.div 
                className="absolute -left-12 top-1/4 w-32 h-32 rounded-full border-[3px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden z-20 bg-white"
                initial={{ y: 20 }}
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <img src="https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=400&q=80" alt="Kashmir" className="w-full h-full object-cover" />
              </motion.div>

              <motion.div 
                className="absolute -right-8 top-1/2 w-40 aspect-[4/3] rounded-2xl border-[3px] border-black shadow-[8px_8px_0px_0px_rgba(0,174,239,1)] overflow-hidden z-20 bg-white rotate-6 p-2"
                initial={{ y: -20 }}
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                <img src="https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=400&q=80" alt="Leh Ladakh" className="w-full h-full object-cover rounded-xl border border-black" />
              </motion.div>

              <motion.div 
                className="absolute left-8 -bottom-10 w-24 h-24 rounded-full border-[3px] border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] overflow-hidden z-20 bg-[var(--color-accent)] flex items-center justify-center p-1"
                initial={{ rotate: -10 }}
                animate={{ rotate: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              >
                 <img src="https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400&q=80" alt="Kerala" className="w-full h-full object-cover rounded-full border border-black" />
              </motion.div>

              {/* Decorative Accent */}
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-[var(--color-accent)] rounded-full blur-2xl opacity-50 z-0 animate-pulse"></div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
