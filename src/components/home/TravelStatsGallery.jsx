import { galleryImages } from '../../data/tourCatalog';

const stats = [
  ['10k+', 'Happy Traveller'],
  ['500+', 'Tours'],
  ['99%', 'Satisfaction Rate'],
  ['15+', 'Years Of Service'],
];

const TravelStatsGallery = () => {
  return (
    <section className="bg-white py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map(([value, label]) => (
            <div key={label} className="rounded-2xl border-[3px] border-black bg-[var(--color-primary)] p-6 text-center text-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <div className="text-4xl font-black text-[var(--color-accent-light)]">{value}</div>
              <div className="mt-2 text-xs font-black uppercase tracking-widest">{label}</div>
            </div>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {galleryImages.map((image, index) => (
            <div key={image} className="h-56 overflow-hidden rounded-2xl border-[3px] border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <img src={image} alt={`Pavan Tours gallery ${index + 1}`} className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TravelStatsGallery;
