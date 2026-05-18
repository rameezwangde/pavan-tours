import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Map, Tent } from 'lucide-react';

const categories = [
  {
    id: 'maharashtra',
    title: 'Discover Maharashtra',
    description: 'Explore forts, beaches, and hill stations.',
    image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80',
    link: '/maharashtra',
    icon: <Map className="w-8 h-8 mb-4 text-[var(--color-accent)]" />,
    colSpan: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'india',
    title: 'Incredible India',
    description: 'From Kashmir to Kerala.',
    image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80',
    link: '/incredible-india',
    icon: <Tent className="w-8 h-8 mb-4 text-[var(--color-accent)]" />,
    colSpan: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'global',
    title: 'Global Gateways',
    description: 'International holidays made easy.',
    image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=800&q=80',
    link: '/global',
    icon: <Globe className="w-8 h-8 mb-4 text-[var(--color-accent)]" />,
    colSpan: 'md:col-span-1 md:row-span-1',
  }
];

const PopularCategories = () => {
  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-3xl">
            <span className="text-black font-bold tracking-wider uppercase text-sm mb-4 block border-[2px] border-black bg-[var(--color-accent-light)] inline-block px-4 py-1.5 rounded-full shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">Curated Collections</span>
            <h2 className="text-4xl md:text-6xl font-heading font-black text-black leading-tight uppercase">
              Popular Tour Categories
            </h2>
          </div>
          <Link to="/packages" className="hidden md:flex items-center text-black font-bold uppercase tracking-wider text-sm border-b-2 border-black pb-1 hover:text-[var(--color-accent)] hover:border-[var(--color-accent)] transition-colors group mt-6 md:mt-0">
            View All Categories <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-8 h-auto md:h-[600px]">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative rounded-3xl overflow-hidden group ${category.colSpan} min-h-[300px] border-[3px] border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-2 hover:-translate-x-2 hover:shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] transition-all duration-300 bg-white flex flex-col`}
            >
              {/* Image Section */}
              <div className="relative h-2/3 md:h-[70%] border-b-[3px] border-black overflow-hidden">
                <img 
                  src={category.image} 
                  alt={category.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300"></div>
                {/* Floating Icon */}
                <div className="absolute top-4 right-4 w-12 h-12 bg-[var(--color-accent-light)] border-[2px] border-black rounded-full flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] z-10">
                  {React.cloneElement(category.icon, { className: "w-6 h-6 text-black mb-0" })}
                </div>
              </div>
              
              {/* Content Box */}
              <Link to={category.link} className="flex-1 p-6 flex flex-col justify-center bg-white relative z-20">
                <h3 className="text-3xl font-heading font-black text-black mb-2 uppercase">{category.title}</h3>
                <p className="text-slate-700 font-medium">{category.description}</p>
                
                <div className="absolute bottom-6 right-6 w-10 h-10 bg-black rounded-full flex items-center justify-center text-[var(--color-accent-light)] transform translate-x-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 border-[2px] border-black group-hover:bg-[var(--color-accent-light)] group-hover:text-black">
                  <ArrowRight size={18} className="stroke-[3]" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <Link to="/packages" className="inline-flex items-center text-black font-bold uppercase tracking-wider text-sm border-b-2 border-black pb-1 hover:text-[var(--color-accent)] transition-colors">
            View All Categories <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PopularCategories;
