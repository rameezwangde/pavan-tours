import SEOHead from '../components/shared/SEOHead';
import TourCard from '../components/shared/TourCard';
import { tourPackages } from '../data/tourCatalog';

const IncredibleIndia = () => {
  const tours = tourPackages.filter((tour) => tour.region === 'india');

  return (
    <div className="min-h-screen bg-[var(--color-background)] pt-32 pb-20">
      <SEOHead title="Incredible India | Pavan Tours" description="Explore Incredible India with Pavan Tours. Best tour packages from Pune." />
      <div className="container mx-auto px-4">
        <div className="mb-12 max-w-4xl">
          <span className="mb-4 inline-block rounded-full border-[2px] border-black bg-[var(--color-accent-light)] px-4 py-1.5 text-sm font-black uppercase tracking-wider text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">India Tours</span>
          <h1 className="text-5xl font-black uppercase leading-tight text-black md:text-7xl">Incredible India</h1>
          <p className="mt-5 max-w-2xl text-lg font-semibold text-slate-700">Himalayan routes, temple journeys, beach escapes, Kerala backwaters and classic family holidays across India.</p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {tours.map((tour) => (
            <TourCard key={`${tour.title}-${tour.duration}`} tour={tour} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default IncredibleIndia;
