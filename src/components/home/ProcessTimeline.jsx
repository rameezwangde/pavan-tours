import { motion } from 'framer-motion';
import { MessageSquare, Map as MapIcon, CreditCard, PlaneTakeoff } from 'lucide-react';

const steps = [
  {
    id: 1,
    title: 'Consultation',
    description: 'Share your travel dreams with us. We listen to your preferences, budget, and desired experiences.',
    icon: <MessageSquare size={24} />,
    color: 'bg-[var(--color-accent)]'
  },
  {
    id: 2,
    title: 'Custom Itinerary',
    description: 'Our experts craft a personalized travel plan tailored specifically to your requirements.',
    icon: <MapIcon size={24} />,
    color: 'bg-[var(--color-accent-light)] text-black'
  },
  {
    id: 3,
    title: 'Booking & Confirmation',
    description: 'We handle all the bookings - flights, hotels, and activities, ensuring a hassle-free process.',
    icon: <CreditCard size={24} />,
    color: 'bg-[var(--color-primary)]'
  },
  {
    id: 4,
    title: 'Enjoy Your Trip',
    description: 'Embark on your journey with 24/7 support from our team throughout your entire holiday.',
    icon: <PlaneTakeoff size={24} />,
    color: 'bg-black'
  }
];

const ProcessTimeline = () => {
  return (
    <section className="relative overflow-hidden bg-[var(--color-background)] py-24">
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="process-grid" width="42" height="42" patternUnits="userSpaceOnUse">
              <path d="M 42 0 L 0 0 0 42" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#process-grid)" />
        </svg>
      </div>
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-20 max-w-4xl text-center">
          <span className="mb-5 inline-block rounded-full border-[2px] border-black bg-[var(--color-accent-light)] px-4 py-1.5 text-sm font-black uppercase tracking-widest text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">How It Works</span>
          <h2 className="text-4xl font-black uppercase leading-tight text-[var(--color-primary)] md:text-6xl">
            Your Journey Starts Here
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg font-semibold leading-relaxed text-slate-700">
            We've simplified the travel planning process into four easy steps, so you can focus on making memories.
          </p>
        </div>

        <div className="relative mx-auto max-w-6xl">
          {/* Connecting Line (Desktop) */}
          <div className="absolute left-0 top-[5.25rem] hidden h-[6px] w-full overflow-hidden rounded-full border-[2px] border-black bg-white md:block">
            <motion.div 
              className="h-full bg-gradient-to-r from-[var(--color-accent)] via-[var(--color-accent-light)] to-[var(--color-primary)]"
              initial={{ width: "0%" }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </div>

          {/* Connecting Line (Mobile) */}
          <div className="absolute left-7 top-0 h-full w-[6px] overflow-hidden rounded-full border-[2px] border-black bg-white md:hidden">
             <motion.div 
              className="w-full bg-gradient-to-b from-[var(--color-accent)] via-[var(--color-accent-light)] to-[var(--color-primary)]"
              initial={{ height: "0%" }}
              whileInView={{ height: "100%" }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </div>

          <div className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-4 md:gap-6">
            {steps.map((step, index) => (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative flex flex-row items-stretch md:flex-col md:items-center md:text-center"
              >
                {/* Icon Container */}
                <div className={`relative z-10 mb-0 flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl border-[3px] border-black ${step.color} text-white shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] md:mb-8`}>
                  {step.icon}
                  <div className="absolute -right-4 -top-4 flex h-9 w-9 items-center justify-center rounded-full border-[3px] border-black bg-white text-sm font-black text-black">
                    {step.id}
                  </div>
                </div>

                {/* Content */}
                <div className="ml-6 flex-1 rounded-2xl border-[3px] border-black bg-white p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all duration-300 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[11px_11px_0px_0px_rgba(0,174,239,0.9)] md:ml-0 md:w-full">
                  <div className="mb-4 inline-flex rounded-full border-[2px] border-black bg-[var(--color-background)] px-3 py-1 text-[10px] font-black uppercase tracking-widest text-[var(--color-primary)]">
                    Step {step.id}
                  </div>
                  <h3 className="mb-3 text-2xl font-black leading-tight text-[var(--color-primary)]">{step.title}</h3>
                  <p className="text-sm font-semibold leading-relaxed text-slate-700">{step.description}</p>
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
