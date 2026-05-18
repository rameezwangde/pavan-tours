import SEOHead from '../components/shared/SEOHead';
import { BriefcaseBusiness, CalendarCheck, Hotel, Users } from 'lucide-react';

const services = [
  ['Group Movement', Users],
  ['Hotels & Conferences', Hotel],
  ['Flight & Transfers', BriefcaseBusiness],
  ['Event Scheduling', CalendarCheck],
];

const CorporateTravel = () => {
  return (
    <div className="min-h-screen bg-[var(--color-background)] pt-32 pb-20">
      <SEOHead title="Corporate Travel | Pavan Tours" description="Explore Corporate Travel with Pavan Tours. Best tour packages from Pune." />
      <div className="container mx-auto px-4">
        <div className="rounded-[2rem] border-[3px] border-black bg-[var(--color-primary)] p-8 text-white shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] md:p-12">
          <span className="mb-4 inline-block rounded-full border-[2px] border-black bg-[var(--color-accent-light)] px-4 py-1.5 text-sm font-black uppercase tracking-wider text-black">Allied Services</span>
          <h1 className="max-w-4xl text-5xl font-black uppercase leading-tight md:text-7xl">Corporate travel without the chaos</h1>
          <p className="mt-5 max-w-2xl text-lg font-semibold text-white/85">Plan meetings, incentive trips, team outings and conference travel with one coordinated desk for movement, accommodation and local support.</p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-4">
          {services.map(([label, Icon]) => (
            <div key={label} className="rounded-2xl border-[3px] border-black bg-white p-6 text-center shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <Icon className="mx-auto mb-4 h-10 w-10 text-[var(--color-accent)]" />
              <h2 className="text-lg font-black uppercase text-black">{label}</h2>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CorporateTravel;
