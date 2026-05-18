import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Clock, FileText, Bell } from 'lucide-react';
import Phone3D from '../shared/Phone3D';

const features = [
  {
    icon: <Clock className="w-8 h-8 text-[var(--color-accent)]" />,
    title: '24/7 Priority Support',
    description: 'Get instant assistance anywhere in the world directly through our dedicated travel app.'
  },
  {
    icon: <FileText className="w-8 h-8 text-[var(--color-accent)]" />,
    title: 'Digital Itineraries',
    description: 'Access your flight tickets, hotel vouchers, and day-by-day plans offline on your phone.'
  },
  {
    icon: <Bell className="w-8 h-8 text-[var(--color-accent)]" />,
    title: 'Real-time Updates',
    description: 'Receive push notifications for flight changes, pickup timings, and weather alerts.'
  }
];

const MobileExperience = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--color-sky)]/10 rounded-full blur-3xl -translate-x-1/2" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center space-x-2 py-1 px-3 rounded-full bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/20 text-[var(--color-accent)] text-sm font-semibold tracking-wider uppercase mb-6">
              <Smartphone size={16} />
              <span>Pavan Tours Mobile App</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-[var(--color-primary)] leading-tight mb-6">
              Your Complete Journey in Your Pocket
            </h2>
            <p className="text-slate-600 text-lg mb-10 leading-relaxed max-w-lg">
              Travel stress-free with our digital companion. From booking to boarding, keep all your travel documents organized and stay connected with your personal tour guide.
            </p>

            <div className="space-y-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-5">
                  <div className="flex-shrink-0 p-3 bg-slate-50 rounded-2xl border border-slate-100 shadow-sm">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[var(--color-primary)] mb-2">{feature.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-10 px-8 py-4 bg-[var(--color-primary)] text-white font-bold rounded-xl hover:bg-[var(--color-accent)] transition-colors shadow-lg shadow-primary/20">
              Download the App
            </button>
          </motion.div>

          {/* Right 3D Phone Render */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] md:h-[700px] flex items-center justify-center rounded-3xl bg-slate-50/50 border border-slate-100 shadow-2xl shadow-slate-200"
          >
            {/* The 3D Phone Component */}
            <Phone3D />
            
            {/* Interactive hint */}
            <div className="absolute bottom-6 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full shadow border border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wide pointer-events-none">
              Drag to Rotate
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default MobileExperience;
