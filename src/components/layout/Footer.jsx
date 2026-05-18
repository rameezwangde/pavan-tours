import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-[var(--color-primary)] text-slate-300 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div>
            <h3 className="text-3xl font-heading font-bold text-white mb-6">
              Pavan <span className="text-[var(--color-accent)]">Tours</span>
            </h3>
            <p className="mb-6 leading-relaxed">
              Premium travel agency in Pune offering domestic tours, international gateways, customized holidays, and corporate travel services. Let us make your dream vacation a reality.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/Pavantourspune/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[var(--color-accent)] hover:text-white transition-colors duration-300">
                <FaFacebook size={18} />
              </a>
              <a href="https://twitter.com/pavantours" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[var(--color-accent)] hover:text-white transition-colors duration-300">
                <FaTwitter size={18} />
              </a>
              <a href="https://www.instagram.com/pavantours/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[var(--color-accent)] hover:text-white transition-colors duration-300">
                <FaInstagram size={18} />
              </a>
              <a href="https://www.linkedin.com/in/rishikesh-phutane-02339a26/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[var(--color-accent)] hover:text-white transition-colors duration-300">
                <FaLinkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-heading font-bold text-white mb-6 relative inline-block">
              Quick Links
              <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-[var(--color-accent)] -mb-2"></span>
            </h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="hover:text-[var(--color-accent)] transition-colors">About Us</Link></li>
              <li><Link to="/packages" className="hover:text-[var(--color-accent)] transition-colors">Tour Packages</Link></li>
              <li><Link to="/customized-tours" className="hover:text-[var(--color-accent)] transition-colors">Customized Tours</Link></li>
              <li><Link to="/corporate" className="hover:text-[var(--color-accent)] transition-colors">Corporate Travel</Link></li>
              <li><Link to="/gallery" className="hover:text-[var(--color-accent)] transition-colors">Gallery</Link></li>
              <li><Link to="/faq" className="hover:text-[var(--color-accent)] transition-colors">FAQs</Link></li>
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="text-xl font-heading font-bold text-white mb-6 relative inline-block">
              Popular Destinations
              <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-[var(--color-accent)] -mb-2"></span>
            </h4>
            <ul className="space-y-3">
              <li><Link to="/maharashtra" className="hover:text-[var(--color-accent)] transition-colors">Discover Maharashtra</Link></li>
              <li><Link to="/incredible-india" className="hover:text-[var(--color-accent)] transition-colors">Kashmir & Leh-Ladakh</Link></li>
              <li><Link to="/incredible-india" className="hover:text-[var(--color-accent)] transition-colors">Kerala & South India</Link></li>
              <li><Link to="/incredible-india" className="hover:text-[var(--color-accent)] transition-colors">Rajasthan & North India</Link></li>
              <li><Link to="/global" className="hover:text-[var(--color-accent)] transition-colors">International Gateways</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-heading font-bold text-white mb-6 relative inline-block">
              Contact Us
              <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-[var(--color-accent)] -mb-2"></span>
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="text-[var(--color-accent)] mr-3 mt-1 flex-shrink-0" size={20} />
                <span>F-50, Bhosale-Shinde Arcade, 1st Floor, Deccan Gymkhana, J.M. Road, Pune 411004</span>
              </li>
              <li className="flex items-center">
                <Phone className="text-[var(--color-accent)] mr-3 flex-shrink-0" size={20} />
                <a href="tel:+919422318440" className="hover:text-[var(--color-accent)] transition-colors">+91 9422318440</a>
              </li>
              <li className="flex items-center">
                <Mail className="text-[var(--color-accent)] mr-3 flex-shrink-0" size={20} />
                <a href="mailto:info@pavantours.com" className="hover:text-[var(--color-accent)] transition-colors">info@pavantours.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; {new Date().getFullYear()} Pavan Tours. All Rights Reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link to="/privacy-policy" className="hover:text-[var(--color-accent)] transition-colors">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="hover:text-[var(--color-accent)] transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
