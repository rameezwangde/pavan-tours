import SEOHead from '../components/shared/SEOHead';

const faqs = [
  ['How do I book a tour?', 'Call or send an enquiry with your destination, dates and passenger count. The team will share options and next steps.'],
  ['Do you arrange customized holidays?', 'Yes. Routes, hotel category, transport and activities can be adjusted for families, couples, groups and corporate teams.'],
  ['Can Pavan Tours help with international trips?', 'Yes. Global holidays can include itinerary planning, flights, hotels, transfers and visa guidance where applicable.'],
  ['Where is the office?', 'The office is at F-50, Bhosale-Shinde Arcade, Deccan Gymkhana, J.M. Road, Pune.'],
];

const FAQ = () => {
  return (
    <div className="min-h-screen bg-[var(--color-background)] pt-32 pb-20">
      <SEOHead title="F A Q | Pavan Tours" description="Explore F A Q with Pavan Tours. Best tour packages from Pune." />
      <div className="container mx-auto px-4">
        <div className="mb-12 max-w-4xl">
          <span className="mb-4 inline-block rounded-full border-[2px] border-black bg-[var(--color-accent-light)] px-4 py-1.5 text-sm font-black uppercase tracking-wider text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">FAQ</span>
          <h1 className="text-5xl font-black uppercase leading-tight text-black md:text-7xl">Questions before booking</h1>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {faqs.map(([question, answer]) => (
            <div key={question} className="rounded-2xl border-[3px] border-black bg-white p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <h2 className="text-xl font-black uppercase text-black">{question}</h2>
              <p className="mt-3 font-semibold leading-relaxed text-slate-700">{answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
