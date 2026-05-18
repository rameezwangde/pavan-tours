import SEOHead from '../components/shared/SEOHead';
import { Heart, MapPinned, PhoneCall, SlidersHorizontal } from 'lucide-react';

const services = [
  ['Custom Route Design', MapPinned, 'Build a route around your dates, pace, budget and must-see places.'],
  ['Honeymoon & Family Trips', Heart, 'Comfort-first stays, private transfers and flexible sightseeing.'],
  ['Budget Control', SlidersHorizontal, 'Compare stay, transport and activity options before locking the plan.'],
  ['Travel Desk Support', PhoneCall, 'Get help before departure and during the trip when needed.'],
];

const CustomizedTours = () => {
  return (
    <div className="min-h-screen bg-[var(--color-background)] pt-32 pb-20">
      <SEOHead title="Customized Tours | Pavan Tours" description="Explore Customized Tours with Pavan Tours. Best tour packages from Pune." />
      <div className="container mx-auto px-4">
        <div className="mb-12 max-w-4xl">
          <span className="mb-4 inline-block rounded-full border-[2px] border-black bg-[var(--color-accent-light)] px-4 py-1.5 text-sm font-black uppercase tracking-wider text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">Tailormade Tours</span>
          <h1 className="text-5xl font-black uppercase leading-tight text-black md:text-7xl">Trips built around you</h1>
          <p className="mt-5 max-w-2xl text-lg font-semibold text-slate-700">Share your destination, dates and travel style. We shape the itinerary, stays, transfers and booking flow around your needs.</p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map(([title, Icon, text]) => (
            <div key={title} className="rounded-2xl border-[3px] border-black bg-white p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <Icon className="mb-5 h-10 w-10 text-[var(--color-accent)]" />
              <h2 className="text-2xl font-black uppercase text-black">{title}</h2>
              <p className="mt-3 font-semibold leading-relaxed text-slate-700">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomizedTours;
