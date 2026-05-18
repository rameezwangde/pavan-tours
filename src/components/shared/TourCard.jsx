import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin } from 'lucide-react';

const TourCard = ({ tour }) => {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border-[3px] border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all duration-300 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[11px_11px_0px_0px_rgba(0,174,239,0.9)]">
      <div className="relative h-56 border-b-[3px] border-black">
        <img src={tour.image} alt={tour.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-full border-[2px] border-black bg-[var(--color-accent-light)] px-3 py-1 text-[11px] font-black uppercase tracking-wider text-black">
          {tour.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-2xl font-black leading-tight text-black">{tour.title}</h3>
        <p className="mt-3 flex items-start gap-2 text-sm font-semibold text-slate-700">
          <MapPin size={16} className="mt-0.5 shrink-0 text-[var(--color-accent)]" />
          {tour.route}
        </p>
        <div className="mt-4 flex items-center gap-2 text-sm font-black uppercase tracking-wider text-[var(--color-primary)]">
          <Clock size={16} />
          {tour.duration}
        </div>
        <Link to="/contact" className="mt-6 inline-flex items-center justify-between rounded-xl border-[3px] border-black bg-black px-4 py-3 text-sm font-black uppercase tracking-wider text-white transition-colors hover:bg-[var(--color-primary)]">
          Read More
          <ArrowRight size={18} className="stroke-[3]" />
        </Link>
      </div>
    </article>
  );
};

export default TourCard;
