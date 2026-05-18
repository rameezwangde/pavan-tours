import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Map as MapIcon, CreditCard, PlaneTakeoff } from 'lucide-react';

const steps = [
  {
    id: 1,
    title: 'Consultation',
    description: 'Share your travel dreams with us. We listen to your preferences, budget, and desired experiences.',
    icon: <MessageSquare size={24} />,
    color: 'from-blue-400 to-blue-600'
  },
  {
    id: 2,
    title: 'Custom Itinerary',
    description: 'Our experts craft a personalized travel plan tailored specifically to your requirements.',
    icon: <MapIcon size={24} />,
    color: 'from-[var(--color-accent-light)] to-[var(--color-accent)]'
  },
  {
    id: 3,
    title: 'Booking & Confirmation',
    description: 'We handle all the bookings - flights, hotels, and activities, ensuring a hassle-free process.',
    icon: <CreditCard size={24} />,
    color: 'from-emerald-400 to-emerald-600'
  },
  {
    id: 4,
    title: 'Enjoy Your Trip',
    description: 'Embark on your journey with 24/7 support from our team throughout your entire holiday.',
    icon: <PlaneTakeoff size={24} />,
    color: 'from-purple-400 to-purple-600'
  }
];

const ProcessTimeline = () => {
  return (
    <section className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-[var(--color-accent)] font-semibold tracking-wider uppercase text-sm mb-2 block">How It Works</span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-[var(--color-primary)] leading-tight mb-6">
            Your Journey Starts Here
          </h2>
          <p className="text-slate-600 text-lg">
            We've simplified the travel planning process into four easy steps, so you can focus on making memories.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-slate-200 -translate-y-1/2 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-blue-500 via-[var(--color-accent)] to-purple-500"
              initial={{ width: "0%" }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </div>

          {/* Connecting Line (Mobile) */}
          <div className="md:hidden absolute left-8 top-0 h-full w-1 bg-slate-200 rounded-full overflow-hidden">
             <motion.div 
              className="w-full bg-gradient-to-b from-blue-500 via-[var(--color-accent)] to-purple-500"
              initial={{ height: "0%" }}
              whileInView={{ height: "100%" }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6 relative z-10">
            {steps.map((step, index) => (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative flex flex-row md:flex-col items-center md:items-center md:text-center"
              >
                {/* Icon Container */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} text-white flex items-center justify-center shadow-lg mb-0 md:mb-6 flex-shrink-0 z-10 border-4 border-slate-50 relative`}>
                  {step.icon}
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center text-sm font-bold text-slate-800 shadow-sm border border-slate-100">
                    {step.id}
                  </div>
                </div>

                {/* Content */}
                <div className="ml-6 md:ml-0 bg-white p-6 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 flex-1 md:w-full hover:-translate-y-2 transition-transform duration-300">
                  <h3 className="text-xl font-heading font-bold text-[var(--color-primary)] mb-3">{step.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessTimeline;