import { Link } from 'react-router-dom';
import { ArrowRight, Binoculars, MountainSnow, Sailboat, Tent, Waves } from 'lucide-react';
import { tourTypes } from '../../data/tourCatalog';

const icons = [Tent, Waves, Sailboat, MountainSnow, Binoculars];

const TourTypeExplorer = () => {
  return (
    <section className="relative bg-[#eef6ff] py-24">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full border-[2px] border-black bg-[var(--color-accent-light)] px-4 py-1.5 text-sm font-black uppercase tracking-wider text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            Choose Our Tours Types
          </span>
          <h2 className="text-4xl font-black uppercase leading-tight text-black md:text-6xl">
            Pick the way you want to travel
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
          {tourTypes.map((type, index) => {
            const Icon = icons[index] || ArrowRight;

            return (
            <Link
              key={type.title}
              to={type.link}
              className="group overflow-visible rounded-none border-[2px] border-black/10 bg-white transition-all duration-300 hover:-translate-x-1 hover:-translate-y-1 hover:border-black hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]"
            >
              <div className="relative flex h-40 items-center justify-center border-b-[2px] border-black/10 bg-white p-5 text-center">
                <div className="absolute -top-10 left-1/2 flex h-20 w-20 -translate-x-1/2 items-center justify-center rounded-full border-[2px] border-black/10 bg-white text-[var(--color-accent-light)] shadow-[0_0_0_8px_rgba(255,255,255,1)] transition-all group-hover:border-black group-hover:shadow-[5px_5px_0px_0px_rgba(68,48,140,1)]">
                  <Icon size={38} className="fill-[var(--color-accent-light)] stroke-[var(--color-accent-light)]" />
                </div>
                <h3 className="mt-8 text-2xl font-black leading-tight text-black">{type.title}</h3>
              </div>
              <div className="relative h-80 overflow-hidden">
                <img src={type.image} alt={type.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full border-[2px] border-black bg-[var(--color-accent-light)] text-black opacity-0 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all group-hover:opacity-100">
                  <ArrowRight size={20} className="stroke-[3]" />
                </div>
              </div>
              <div className="border-t-[2px] border-black/10 p-4">
                <p className="text-sm font-semibold leading-relaxed text-slate-700">{type.subtitle}</p>
              </div>
            </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TourTypeExplorer;
