import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const faqs = [
  {
    id: 1,
    question: 'Do you offer customized tour packages?',
    answer: 'Yes, we specialize in tailor-made holidays. Our travel experts will work with you to understand your preferences, budget, and travel style to create a personalized itinerary just for you.'
  },
  {
    id: 2,
    question: 'What is included in your group tour packages?',
    answer: 'Our group tours typically include accommodation, meals as specified in the itinerary, transportation during the tour, sightseeing with a local guide, and the services of a tour manager. Flights/trains can be added upon request.'
  },
  {
    id: 3,
    question: 'How do I book a tour with Pavan Tours?',
    answer: 'You can book by visiting our office in Deccan Gymkhana, Pune, calling us at +91 9422318440, or filling out the enquiry form on our website. Our executives will guide you through the booking process and payment options.'
  },
  {
    id: 4,
    question: 'Do you assist with visas and passport services?',
    answer: 'Yes, we provide comprehensive allied services including visa assistance, passport application guidance, travel insurance, and foreign exchange for all our international tour bookings.'
  }
];

const FAQPreview = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          
          {/* Left Side: Title & Image */}
          <div className="lg:w-1/3">
            <span className="text-[var(--color-accent)] font-semibold tracking-wider uppercase text-sm mb-2 block">Got Questions?</span>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-[var(--color-primary)] leading-tight mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-600 text-lg mb-8">
              Find quick answers to common queries about our tour packages, booking process, and travel services.
            </p>
            
            <div className="bg-[var(--color-primary)] p-8 rounded-3xl text-white relative overflow-hidden shadow-xl shadow-primary/20">
              <HelpCircle className="absolute -bottom-10 -right-10 w-48 h-48 text-white/5" />
              <h3 className="text-xl font-bold mb-4 relative z-10">Still have questions?</h3>
              <p className="text-slate-300 mb-6 relative z-10 text-sm">
                Our travel experts are ready to help you plan your perfect holiday. Call or message us directly.
              </p>
              <div className="space-y-4 relative z-10">
                <a href="tel:+919422318440" className="block text-center py-3 bg-[var(--color-accent)] text-white font-bold rounded-xl hover:bg-white hover:text-[var(--color-primary)] transition-colors">
                  Call Us Now
                </a>
                <Link to="/faq" className="block text-center py-3 bg-white/10 text-white font-bold rounded-xl hover:bg-white/20 transition-colors">
                  View All FAQs
                </Link>
              </div>
            </div>
          </div>

          {/* Right Side: Accordion */}
          <div className="lg:w-2/3 w-full">
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div 
                  key={faq.id} 
                  className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${openIndex === index ? 'border-[var(--color-accent)] shadow-md' : 'border-slate-200 hover:border-slate-300'}`}
                >
                  <button
                    className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                    onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                  >
                    <span className={`text-lg font-bold ${openIndex === index ? 'text-[var(--color-accent)]' : 'text-[var(--color-primary)]'}`}>
                      {faq.question}
                    </span>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 flex-shrink-0 ${openIndex === index ? 'bg-[var(--color-accent)] text-white rotate-180' : 'bg-slate-100 text-slate-500'}`}>
                      <ChevronDown size={18} />
                    </div>
                  </button>
                  
                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-50 pt-4 mt-2">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FAQPreview;