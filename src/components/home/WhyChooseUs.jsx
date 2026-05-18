import React, { useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Shield, HeartHandshake, Map, ThumbsUp } from 'lucide-react';

const StatCounter = ({ value, label, suffix = '', duration = 2 }) => {
  const [count, setCount] = useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let startTime;
      let animationFrame;

      const animate = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = (timestamp - startTime) / (duration * 1000);

        if (progress < 1) {
          setCount(Math.floor(value * progress));
          animationFrame = requestAnimationFrame(animate);
        } else {
          setCount(value);
        }
      };

      animationFrame = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(animationFrame);
    }
  }, [value, duration, isInView]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-heading font-bold text-[var(--color-accent)] mb-2">
        {count}{suffix}
      </div>
      <div className="text-sm md:text-base font-semibold text-slate-300 uppercase tracking-wider">
        {label}
      </div>
    </div>
  );
};

const features = [
  {
    icon: <Shield className="w-10 h-10 text-[var(--color-accent)]" />,
    title: 'Safety First',
    description: 'Your safety is our top priority. We ensure secure travel arrangements and reliable support.'
  },
  {
    icon: <Map className="w-10 h-10 text-[var(--color-accent)]" />,
    title: 'Expert Planning',
    description: 'Meticulously crafted itineraries by travel experts with years of local and global knowledge.'
  },
  {
    icon: <HeartHandshake className="w-10 h-10 text-[var(--color-accent)]" />,
    title: 'Personalized Care',
    description: 'We treat every traveler like family, ensuring a seamless and memorable holiday experience.'
  },
  {
    icon: <ThumbsUp className="w-10 h-10 text-[var(--color-accent)]" />,
    title: 'Best Value',
    description: 'Premium travel experiences at competitive prices, without compromising on quality.'
  }
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-[var(--color-primary)] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M0 40L40 0H20L0 20M40 40V20L20 40" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pattern)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[var(--color-accent)] font-semibold tracking-wider uppercase text-sm mb-2 block">The Pavan Tours Difference</span>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-white leading-tight mb-6">
              Why Travel With Us?
            </h2>
            <p className="text-slate-300 text-lg mb-10 leading-relaxed">
              With over a decade of excellence in the travel industry, Pavan Tours has established itself as Pune's most trusted travel agency. We don't just book trips; we craft lifelong memories.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 p-3 bg-white/5 rounded-2xl border border-white/10">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Stats & Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/50 border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1522199710521-72d69614c702?auto=format&fit=crop&w=1000&q=80" 
                alt="Happy Travelers" 
                className="w-full h-auto object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-primary)] via-[var(--color-primary)]/40 to-transparent" />
              
              <div className="absolute bottom-0 left-0 w-full p-8 grid grid-cols-2 gap-y-8 gap-x-4">
                <StatCounter value={15} label="Years of Excellence" suffix="+" />
                <StatCounter value={10000} label="Happy Travelers" suffix="+" duration={2.5} />
                <StatCounter value={500} label="Tours Completed" suffix="+" />
                <StatCounter value={99} label="Satisfaction Rate" suffix="%" />
              </div>
            </div>

            {/* Decorative Element */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-[var(--color-accent)] rounded-full blur-2xl opacity-40 animate-pulse"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[var(--color-sky)] rounded-full blur-3xl opacity-20"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;