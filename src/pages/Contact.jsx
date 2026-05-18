import SEOHead from '../components/shared/SEOHead';
import { Mail, MapPin, Phone } from 'lucide-react';

const Contact = () => {
  return (
    <div className="min-h-screen bg-[var(--color-background)] pt-32 pb-20">
      <SEOHead title="Contact | Pavan Tours" description="Explore Contact with Pavan Tours. Best tour packages from Pune." />
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <span className="mb-4 inline-block rounded-full border-[2px] border-black bg-[var(--color-accent-light)] px-4 py-1.5 text-sm font-black uppercase tracking-wider text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">Contact</span>
            <h1 className="text-5xl font-black uppercase leading-tight text-black md:text-7xl">Plan your next trip</h1>
            <p className="mt-5 text-lg font-semibold text-slate-700">Call, email or visit the Pune office for domestic, India, global and customized tour planning.</p>
          </div>
          <div className="rounded-[2rem] border-[3px] border-black bg-white p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
            <div className="space-y-6">
              <a href="tel:+919422318440" className="flex items-center gap-4 rounded-2xl border-[2px] border-black p-4 font-black text-black hover:bg-[var(--color-accent-light)]"><Phone className="text-[var(--color-accent)]" /> +91 9422318440</a>
              <a href="mailto:info@pavantours.com" className="flex items-center gap-4 rounded-2xl border-[2px] border-black p-4 font-black text-black hover:bg-[var(--color-accent-light)]"><Mail className="text-[var(--color-accent)]" /> info@pavantours.com</a>
              <div className="flex items-start gap-4 rounded-2xl border-[2px] border-black p-4 font-black text-black"><MapPin className="mt-1 shrink-0 text-[var(--color-accent)]" /> F-50, Bhosale-Shinde Arcade, 1st Floor, Deccan Gymkhana, J.M. Road, Pune 411004</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
