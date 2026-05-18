import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, BadgePercent, CreditCard, PhoneCall, Sparkles } from 'lucide-react';

const IndiaShowcase = () => {
  return (
    <section className="relative bg-[var(--color-background)] py-20 overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] border-[3px] border-black rounded-[2rem] overflow-hidden bg-white shadow-[14px_14px_0px_0px_rgba(0,0,0,1)]"
        >
          <div className="relative min-h-[420px] lg:min-h-[680px] border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-black overflow-hidden bg-[var(--color-sky)]">
            <img
              src="https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1400&q=85"
              alt="Kedarnath and Himalayan India tour"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-white/15" />

            <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border-[3px] border-black bg-white px-4 py-2 text-xs font-black uppercase tracking-widest text-black shadow-[5px_5px_0px_0px_rgba(68,48,140,1)]">
              <Sparkles size={16} className="text-[var(--color-accent)] fill-[var(--color-accent)]" />
              India Tours
            </div>

            <div className="absolute bottom-5 left-5 right-5 grid grid-cols-3 gap-3">
              {['Kashmir', 'Kerala', 'Rajasthan'].map((place) => (
                <div
                  key={place}
                  className="rounded-xl border-[2px] border-black bg-white/90 px-3 py-2 text-center text-[11px] font-black uppercase tracking-wider text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] backdrop-blur"
                >
                  {place}
                </div>
              ))}
            </div>
          </div>

          <div className="relative min-h-[560px] bg-[var(--color-primary)] px-6 py-10 text-white md:px-10 lg:px-12 lg:py-14">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute left-8 top-28 h-12 w-28 rounded-full bg-white" />
              <div className="absolute left-20 top-24 h-16 w-16 rounded-full bg-white" />
              <div className="absolute left-36 top-28 h-12 w-24 rounded-full bg-white" />
              <div className="absolute bottom-0 left-0 right-0 h-28 border-t-[3px] border-white/20 bg-black/20" />
              <div className="absolute bottom-0 left-12 h-20 w-16 rounded-t-full border-[3px] border-white/30" />
              <div className="absolute bottom-0 left-36 h-28 w-24 rounded-t-full border-[3px] border-white/30" />
              <div className="absolute bottom-0 right-24 h-24 w-20 rounded-t-full border-[3px] border-white/30" />
            </div>

            <div className="relative z-10">
              <div className="mb-8 inline-block -rotate-2">
                <div className="border-[3px] border-black bg-white px-6 py-2 text-2xl font-black text-black shadow-[5px_5px_0px_0px_rgba(0,174,239,1)]">
                  Let's Travel
                </div>
                <div className="-mt-1 ml-5 inline-block bg-[var(--color-accent)] px-4 py-1 text-xs font-black uppercase tracking-widest text-white">
                  Last Minute Deals
                </div>
              </div>

              <p className="mb-7 text-2xl font-bold italic tracking-wide text-[var(--color-accent)] md:text-3xl">
                Amazing places to visit
              </p>

              <h2 className="max-w-3xl text-4xl font-black uppercase leading-tight tracking-normal text-white md:text-6xl">
                Experience the Magic
                <span className="block">of Incredible India</span>
              </h2>

              <h3 className="mt-5 text-4xl font-black uppercase leading-tight text-[var(--color-accent)] md:text-5xl">
                Kedarnath, India
              </h3>

              <p className="mt-5 max-w-2xl text-lg font-medium leading-relaxed text-white/90 md:text-xl">
                India tours offer a vibrant blend of culture, history, and natural beauty. From the iconic Taj Mahal and Rajasthan's palaces to Kerala's backwaters, Goa's beaches, Manali's snow-capped peaks, and the Andaman shores, every corner has something unique.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link
                  to="/incredible-india"
                  className="inline-flex items-center justify-center rounded-xl border-[3px] border-black bg-[var(--color-accent-light)] px-7 py-4 text-sm font-black uppercase tracking-wider text-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] transition-all hover:-translate-y-1 hover:shadow-[7px_7px_0px_0px_rgba(0,0,0,1)]"
                >
                  Start Booking
                  <ArrowRight size={18} className="ml-2 stroke-[3]" />
                </Link>
                <a
                  href="tel:+919422318440"
                  className="inline-flex items-center justify-center rounded-xl border-[3px] border-white/30 bg-white/10 px-7 py-4 text-sm font-black uppercase tracking-wider text-white backdrop-blur transition-all hover:bg-white hover:text-[var(--color-primary)]"
                >
                  <PhoneCall size={18} className="mr-2" />
                  Call Expert
                </a>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-2xl border-[2px] border-white/20 bg-white/10 p-4">
                  <BadgePercent className="text-[var(--color-accent-light)]" />
                  <span className="text-sm font-bold uppercase tracking-wider">Curated deals from Pune</span>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border-[2px] border-white/20 bg-white/10 p-4">
                  <CreditCard className="text-[var(--color-accent-light)]" />
                  <span className="text-sm font-bold uppercase tracking-wider">Easy payment support</span>
                </div>
              </div>
            </div>

            <div className="absolute right-0 top-16 hidden translate-x-[3px] lg:block">
              <Link
                to="/contact"
                className="mb-5 flex h-44 w-11 items-center justify-center border-[3px] border-black bg-[var(--color-accent-light)] text-xs font-black uppercase tracking-widest text-black [writing-mode:vertical-rl]"
              >
                Quick Contact
              </Link>
              <a
                href="tel:+919422318440"
                className="flex h-44 w-11 items-center justify-center border-[3px] border-black bg-[var(--color-accent)] text-xs font-black uppercase tracking-widest text-white [writing-mode:vertical-rl]"
              >
                Call Now
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default IndiaShowcase;
