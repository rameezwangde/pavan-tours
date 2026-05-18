import SEOHead from '../components/shared/SEOHead';
import { galleryImages } from '../data/tourCatalog';

const Gallery = () => {
  return (
    <div className="min-h-screen bg-[var(--color-background)] pt-32 pb-20">
      <SEOHead title="Gallery | Pavan Tours" description="Explore Gallery with Pavan Tours. Best tour packages from Pune." />
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <span className="mb-4 inline-block rounded-full border-[2px] border-black bg-[var(--color-accent-light)] px-4 py-1.5 text-sm font-black uppercase tracking-wider text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">Gallery</span>
          <h1 className="text-5xl font-black uppercase leading-tight text-black md:text-7xl">Travel moments</h1>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {galleryImages.concat(galleryImages).map((image, index) => (
            <div key={`${image}-${index}`} className="h-72 overflow-hidden rounded-2xl border-[3px] border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <img src={image} alt={`Pavan Tours gallery ${index + 1}`} className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
