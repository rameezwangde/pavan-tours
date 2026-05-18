import { motion } from 'framer-motion';
import { CreditCard, FileText, Globe2, MessageCircle, Phone, Search, Send } from 'lucide-react';

const features = [
  {
    icon: <Search className="w-8 h-8 text-[var(--color-accent)]" />,
    title: 'Browse Tour Packages',
    description: 'Explore Maharashtra, India, global gateways, tailormade tours, and corporate travel from any device.'
  },
  {
    icon: <FileText className="w-8 h-8 text-[var(--color-accent)]" />,
    title: 'Send Quick Enquiries',
    description: 'Use the website contact options to share your destination, dates, budget, and travel style.'
  },
  {
    icon: <CreditCard className="w-8 h-8 text-[var(--color-accent)]" />,
    title: 'Easy Payment Access',
    description: 'Reach the official payment link and contact details quickly without searching around.'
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
              <Globe2 size={16} />
              <span>Pavan Tours Website</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-[var(--color-primary)] leading-tight mb-6">
              Plan Your Holiday From Any Screen
            </h2>
            <p className="text-slate-600 text-lg mb-10 leading-relaxed max-w-lg">
              The website helps travelers quickly discover packages, request a callback, contact the team, and reach the official payment page from desktop or phone.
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
              Explore Packages
            </button>
          </motion.div>

          {/* Right Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative min-h-[640px] flex items-center justify-center"
          >
            <div className="absolute h-[460px] w-[460px] rounded-full bg-[var(--color-sky)]/25 blur-3xl" />
            <div className="relative w-[310px] rounded-[2.25rem] border-[5px] border-black bg-black p-3 shadow-[18px_18px_0px_0px_rgba(68,48,140,1)]">
              <div className="relative overflow-hidden rounded-[1.75rem] border-[3px] border-black bg-[#f5fbff]">
                <div className="absolute left-1/2 top-4 z-20 h-7 w-24 -translate-x-1/2 rounded-full bg-black" />

                <div className="relative bg-[var(--color-primary)] px-5 pb-7 pt-16 text-white">
                  <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[var(--color-accent)]" />
                  <div className="absolute -left-7 top-14 h-20 w-20 rounded-full bg-[var(--color-accent-light)]" />
                  <div className="relative z-10">
                    <p className="text-xs font-black uppercase tracking-[0.18em] text-[var(--color-accent-light)]">Pavan Tours</p>
                    <h3 className="mt-2 text-3xl font-black leading-tight">Website Preview</h3>
                    <p className="mt-1 text-sm font-semibold text-white/80">Browse. Enquire. Travel.</p>
                  </div>
                </div>

                <div className="-mt-5 space-y-4 px-5 pb-6">
                  <div className="relative rounded-2xl border-[3px] border-black bg-white p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-[var(--color-accent)]">Featured Tour</p>
                        <p className="mt-1 text-lg font-black text-black">Kashmir Valley</p>
                        <p className="text-xs font-bold text-slate-500">5N / 6D package</p>
                      </div>
                      <div className="grid h-16 w-16 grid-cols-4 gap-1 rounded-xl border-[2px] border-black bg-white p-2">
                        {Array.from({ length: 16 }).map((_, index) => (
                          <span key={index} className={`${[0, 1, 3, 4, 6, 9, 10, 12, 15].includes(index) ? 'bg-black' : 'bg-transparent'} rounded-sm`} />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {[
                      ['Tours', 'View packages', Search, 'bg-[var(--color-accent-light)] text-black'],
                      ['Enquiry', 'Send details', Send, 'bg-[var(--color-accent)] text-white'],
                      ['WhatsApp', 'Quick chat', MessageCircle, 'bg-[#16c866] text-white'],
                      ['Payment', 'Easebuzz link', CreditCard, 'bg-[var(--color-primary)] text-white'],
                    ].map(([title, detail, Icon, color]) => (
                      <div key={title} className={`rounded-2xl border-[3px] border-black p-3 ${color}`}>
                        <Icon size={22} />
                        <p className="mt-3 text-sm font-black">{title}</p>
                        <p className="text-[10px] font-bold opacity-80">{detail}</p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl border-[3px] border-black bg-black p-4 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-black uppercase tracking-widest text-[var(--color-accent-light)]">Next step</p>
                        <p className="mt-1 text-lg font-black">Request a callback</p>
                        <p className="text-xs font-semibold text-white/60">Share trip dates and budget</p>
                      </div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-accent-light)] text-black">
                        <Phone size={22} />
                      </div>
                    </div>
                  </div>

                  <button className="w-full rounded-2xl border-[3px] border-black bg-[var(--color-accent)] py-4 text-sm font-black uppercase tracking-widest text-white shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]">
                    Open Contact Form
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default MobileExperience;
