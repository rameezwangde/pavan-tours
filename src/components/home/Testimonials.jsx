import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Rahul Sharma',
    location: 'Pune',
    text: 'Pavan Tours made our honeymoon in Kerala absolutely magical. From the houseboat stay to the seamless transfers, everything was perfectly organized. Highly recommend their services!',
    rating: 5,
    tour: 'Kerala Backwaters'
  },
  {
    id: 2,
    name: 'Sneha & Amit Desai',
    location: 'Mumbai',
    text: 'We booked a group tour to Leh-Ladakh. The altitude acclimatization plan, the meals, and the local guides were top-notch. It felt like traveling with family.',
    rating: 5,
    tour: 'Leh-Ladakh Adventure'
  },
  {
    id: 3,
    name: 'Priya Kulkarni',
    location: 'Pune',
    text: 'Our corporate retreat to Goa was a huge success thanks to Pavan Tours. They handled flights, stay, and conference arrangements for 50 people flawlessly.',
    rating: 5,
    tour: 'Corporate Travel'
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--color-sky)]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          
          {/* Left Side: Title & Info */}
          <div className="md:w-1/3">
            <span className="text-[var(--color-accent)] font-semibold tracking-wider uppercase text-sm mb-2 block">Testimonials</span>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-[var(--color-primary)] leading-tight mb-6">
              What Our Travelers Say
            </h2>
            <p className="text-slate-600 text-lg mb-8">
              Don't just take our word for it. Read about the unforgettable experiences of our happy travelers.
            </p>
            <div className="flex space-x-4">
              <button 
                onClick={prevTestimonial}
                className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-[var(--color-primary)] hover:text-white hover:border-[var(--color-primary)] transition-all duration-300"
              >
                <ChevronLeft size={24} />
              </button>
              <button 
                onClick={nextTestimonial}
                className="w-12 h-12 rounded-full border border-[var(--color-primary)] bg-[var(--color-primary)] text-white flex items-center justify-center shadow-lg shadow-primary/20 hover:bg-slate-800 transition-all duration-300"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>

          {/* Right Side: Carousel */}
          <div className="md:w-2/3 relative min-h-[350px] w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="absolute inset-0 bg-slate-50 rounded-3xl p-8 md:p-12 shadow-xl shadow-slate-200/50 border border-slate-100"
              >
                <Quote size={60} className="text-[var(--color-accent)]/20 absolute top-8 right-8" />
                
                <div className="flex space-x-1 mb-6">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} size={20} className="text-[var(--color-accent)] fill-[var(--color-accent)]" />
                  ))}
                </div>
                
                <p className="text-xl md:text-2xl text-slate-700 leading-relaxed font-heading italic mb-8 relative z-10">
                  "{testimonials[currentIndex].text}"
                </p>
                
                <div className="flex items-center justify-between border-t border-slate-200 pt-6">
                  <div>
                    <h4 className="text-lg font-bold text-[var(--color-primary)]">{testimonials[currentIndex].name}</h4>
                    <p className="text-slate-500 text-sm">{testimonials[currentIndex].location}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-400 uppercase font-semibold">Tour</p>
                    <p className="text-sm font-semibold text-[var(--color-accent)]">{testimonials[currentIndex].tour}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Testimonials;