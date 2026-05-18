import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, PhoneCall } from 'lucide-react';

const FinalCTA = () => {
  return (
    <section className="relative py-24 bg-[var(--color-primary)] overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=2000&q=80" 
          alt="Travel Destination" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-primary)] via-[var(--color-primary)]/80 to-transparent" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-accent)] rounded-full blur-[100px] opacity-20 -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-[var(--color-accent)]/20 border border-[var(--color-accent)]/50 text-[var(--color-accent-light)] text-sm font-semibold tracking-wider uppercase mb-6 backdrop-blur-sm">
              Ready for your next adventure?
            </span>
            <h2 className="text-4xl md:text-6xl font-heading font-bold text-white leading-tight mb-6">
              Let's Plan Your Dream Holiday Together
            </h2>
            <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl">
              Whether you're looking for a relaxing beach getaway, a cultural exploration, or a thrilling adventure, we have the perfect package for you.
            </p>
            
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
              <Link 
                to="/customized-tours" 
                className="px-8 py-4 bg-[var(--color-accent)] text-white font-bold rounded-full hover:bg-white hover:text-[var(--color-primary)] transition-all duration-300 shadow-[0_0_20px_rgba(0,174,239,0.4)] flex items-center justify-center group"
              >
                Plan My Trip
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a 
                href="tel:+919422318440" 
                className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/30 text-white font-bold rounded-full hover:bg-white/20 transition-all duration-300 flex items-center justify-center group"
              >
                <PhoneCall className="mr-2 w-5 h-5 group-hover:rotate-12 transition-transform" />
                +91 9422318440
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
