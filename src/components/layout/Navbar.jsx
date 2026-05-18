import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../../assets/pavan-logo.svg';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Discover Maharashtra', path: '/maharashtra' },
    { name: 'Incredible India', path: '/incredible-india' },
    { name: 'Global Gateways', path: '/global' },
    { name: 'Tailormade Tours', path: '/customized-tours' },
    { name: 'Allied Services', path: '/corporate' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  const navbarBg = isScrolled ? 'bg-white/95 backdrop-blur-md border-b-[3px] border-black shadow-[0_4px_0_0_rgba(68,48,140,1)]' : 'bg-white';

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navbarBg} py-2`}>
      {/* Main Navbar */}
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex justify-between items-center h-24">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-24 h-20 rounded-xl bg-white border-[3px] border-black flex items-center justify-center shadow-[3px_3px_0px_0px_rgba(68,48,140,1)] group-hover:-translate-y-1 group-hover:shadow-[5px_5px_0px_0px_rgba(68,48,140,1)] transition-all overflow-hidden">
              <img src={logo} alt="Pavan Tours" className="w-full h-full object-contain p-1.5" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-heading font-black text-[var(--color-primary)] leading-none">Pavan Tours</span>
              <span className="text-[9px] font-bold tracking-widest text-[var(--color-accent)] uppercase mt-1">Premium Travel</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center space-x-5">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-[15px] font-semibold text-slate-700 hover:text-black transition-colors duration-300 relative group whitespace-nowrap"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-black transition-all group-hover:w-full"></span>
              </Link>
            ))}
            
            <div className="flex items-center space-x-3 pl-4 border-l-2 border-black/10">
              <a href="tel:+919422318440" className="flex items-center gap-4 bg-[var(--color-accent)] text-white px-5 py-4 -mr-8 border-l-[3px] border-black min-h-24">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[var(--color-accent)]">
                  <Phone size={22} />
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-semibold">To Call More Details</span>
                  <span className="block text-2xl font-black">+91 9422318440</span>
                </span>
              </a>
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="xl:hidden p-2 text-black focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden bg-white text-black border-t-[3px] border-b-[3px] border-black shadow-[0_8px_0_0_rgba(0,0,0,1)] overflow-hidden"
          >
            <div className="flex flex-col py-4 px-6 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-bold py-3 border-b border-black/10 uppercase tracking-wider hover:pl-4 hover:text-[var(--color-accent)] transition-all"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-6 pb-4 flex flex-col space-y-4">
                <a href="tel:+919422318440" className="flex items-center text-black font-bold text-lg border-[2px] border-black rounded-xl p-3 justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <Phone size={20} className="mr-3" /> +91 9422318440
                </a>
                <Link
                  to="/customized-tours"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-center p-4 bg-[var(--color-accent)] border-[3px] border-black text-black font-bold uppercase tracking-wider rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                >
                  Plan My Trip
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
