import SEOHead from '../components/shared/SEOHead';
import { CheckCircle2, Shield, Smile, WalletCards } from 'lucide-react';

const values = [
  ['Easy & Quick Booking', CheckCircle2],
  ['Safety First Always', Shield],
  ['Best Price Guidance', WalletCards],
  ['Friendly Support', Smile],
];

const About = () => {
  return (
    <div className="min-h-screen bg-[var(--color-background)] pt-32 pb-20">
      <SEOHead title="About | Pavan Tours" description="Explore About with Pavan Tours. Best tour packages from Pune." />
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="mb-4 inline-block rounded-full border-[2px] border-black bg-[var(--color-accent-light)] px-4 py-1.5 text-sm font-black uppercase tracking-wider text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">Get to know us</span>
            <h1 className="text-5xl font-black uppercase leading-tight text-black md:text-7xl">Experience the world with Pavan Tours</h1>
            <p className="mt-6 text-lg font-semibold leading-relaxed text-slate-700">Pavan Tours is a Pune-based travel agency for domestic holidays, India tours, international gateways, custom trips and corporate travel. We focus on practical planning, responsive support and memorable routes for families, groups and teams.</p>
          </div>
          <div className="rounded-[2rem] border-[3px] border-black bg-white p-6 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
            <img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85" alt="Pavan Tours planning experience" className="h-80 w-full rounded-2xl border-[3px] border-black object-cover" />
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {values.map(([label, Icon]) => (
                <div key={label} className="flex items-center gap-3 rounded-xl border-[2px] border-black bg-[var(--color-background)] p-4">
                  <Icon className="text-[var(--color-accent)]" />
                  <span className="text-sm font-black uppercase tracking-wider">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
