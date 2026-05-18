import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Clock, CheckCircle2, Hash, ArrowRight } from 'lucide-react';

const destinations = [
  {
    id: 'kashmir',
    title: 'Kashmir',
    description: 'Private valleys, lake stays and alpine views shaped into a calm luxury escape.',
    duration: '5N / 6D',
    price: '₹25,999',
    image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=80',
    link: '/packages',
    features: ['Srinagar houseboat', 'Gulmarg day excursion', 'Pahalgam valley drive']
  },
  {
    id: 'leh-ladakh',
    title: 'Shimla-Manali',
    description: 'A scenic northern escape with curated stays, mountain drives and snow viewpoints.',
    duration: '5N / 6D',
    price: '₹18,500',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
    link: '/packages',
    features: ['Shimla promenade', 'Solang Valley', 'Atal Tunnel']
  },
  {
    id: 'kerala',
    title: 'South Africa',
    description: 'Cape Town drama, Garden Route calm and safari lodges curated for comfort.',
    duration: '8N / 9D',
    price: 'On request',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80',
    link: '/packages',
    features: ['Cape Town', 'Table Mountain', 'Garden Route']
  },
  {
    id: 'andaman',
    title: 'Europe',
    description: 'Iconic cities, scenic rail moments and a balanced itinerary for first-time Europe travelers.',
    duration: '9N / 10D',
    price: 'On request',
    image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=800&q=80',
    link: '/packages',
    features: ['Paris', 'Swiss Alps', 'Venice']
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const FeaturedDestinations = () => {
  return (
    <section className="py-24 bg-[#f4f7f6] relative">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-black font-bold tracking-wider uppercase text-sm mb-2 block border-2 border-black bg-[var(--color-accent-light)] inline-block px-4 py-1 rounded-full shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">Top Rated</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-black leading-tight mt-6 mb-6">
            Featured Destinations
          </h2>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {destinations.map((dest) => (
            <motion.div 
              key={dest.id} 
              variants={itemVariants}
              className="group bg-white rounded-2xl border-[3px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-2 hover:-translate-x-2 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all duration-300 flex flex-col relative"
            >
              {/* Signature Route Badge */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-black border-[3px] border-black text-[11px] font-bold px-4 py-1.5 rounded-full uppercase tracking-wider flex items-center gap-1.5 z-20 whitespace-nowrap shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <Hash size={12} className="text-[var(--color-accent)] stroke-[4]" />
                SIGNATURE ROUTE
              </div>

              {/* Image Container */}
              <div className="relative h-[220px] w-full border-b-[3px] border-black rounded-t-[13px] overflow-hidden">
                <img 
                  src={dest.image} 
                  alt={dest.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/10" />
                
                {/* Duration Badge */}
                <div className="absolute bottom-3 left-3 bg-[var(--color-accent-light)] text-black border-[3px] border-black text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                  <Clock size={12} className="stroke-[3]" />
                  {dest.duration}
                </div>
              </div>
              
              {/* Content Box */}
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-3xl font-heading font-bold text-black mb-3">
                  {dest.title}
                </h3>
                
                <p className="text-slate-700 text-sm leading-relaxed mb-6 flex-grow">
                  {dest.description}
                </p>
                
                {/* Features List */}
                <ul className="space-y-3 mb-8">
                  {dest.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-800 font-medium">
                      <CheckCircle2 size={18} className="text-black shrink-0 mt-0.5 stroke-[2.5]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                {/* CTA Button */}
                <Link to={dest.link} className="bg-black text-white rounded-2xl p-2 pl-5 flex items-center justify-between border-[3px] border-black hover:bg-[var(--color-primary)] transition-colors mt-auto shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)] group-hover:shadow-[6px_6px_0px_0px_rgba(0,174,239,0.8)]">
                  <div className="flex flex-col">
                    <span className="text-[12px] text-slate-300 font-bold leading-tight">Starting from</span>
                    <span className="text-base font-bold leading-tight">{dest.price}</span>
                  </div>
                  <div className="w-10 h-10 bg-[var(--color-accent-light)] rounded-full border-[3px] border-black flex items-center justify-center text-black group-hover:scale-110 transition-transform">
                    <ArrowRight size={18} className="stroke-[3]" />
                  </div>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedDestinations;
