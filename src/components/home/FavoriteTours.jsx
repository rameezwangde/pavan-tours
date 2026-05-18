import { tourPackages } from '../../data/tourCatalog';
import TourCard from '../shared/TourCard';

const FavoriteTours = () => {
  const featured = tourPackages.slice(0, 8);

  return (
    <section className="bg-[var(--color-background)] py-24">
      <div className="container mx-auto px-4">
        <div className="mb-14 text-center">
          <span className="mb-4 inline-block rounded-full border-[2px] border-black bg-[var(--color-accent-light)] px-4 py-1.5 text-sm font-black uppercase tracking-wider text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            Featured tours
          </span>
          <h2 className="text-4xl font-black uppercase leading-tight text-black md:text-6xl">
            Most Favorite Tours Place
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {featured.map((tour) => (
            <TourCard key={`${tour.title}-${tour.duration}`} tour={tour} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FavoriteTours;
