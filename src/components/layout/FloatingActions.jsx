import { CreditCard, MessageCircle, Phone, Send } from 'lucide-react';
import { FaFacebookF, FaGooglePlusG, FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa';

const socialLinks = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/pavantours/',
    icon: FaInstagram,
    accent: 'bg-[#ff2a2a]',
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/Pavantourspune/',
    icon: FaFacebookF,
    accent: 'bg-[#2f87df]',
  },
  {
    label: 'Twitter',
    href: 'https://twitter.com/pavantours',
    icon: FaTwitter,
    accent: 'bg-[#5fc9f5]',
  },
  {
    label: 'Google',
    href: 'https://g.co/kgs/',
    icon: FaGooglePlusG,
    accent: 'bg-[#df4f36]',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/rishikesh-phutane-02339a26/',
    icon: FaLinkedinIn,
    accent: 'bg-[#004f8f]',
  },
];

const quickActions = [
  {
    label: 'Quick Contact',
    href: '/contact',
    color: 'bg-[var(--color-accent-light)] text-black',
    icon: Send,
    external: false,
  },
  {
    label: 'Make Payment',
    href: 'https://easebuzz.in/pay/Pavantours',
    color: 'bg-[var(--color-primary)] text-white',
    icon: CreditCard,
    external: true,
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/919422318440',
    color: 'bg-[#16c866] text-white',
    icon: MessageCircle,
    external: true,
  },
  {
    label: 'Call Now',
    href: 'tel:+919422318440',
    color: 'bg-[var(--color-accent)] text-white',
    icon: Phone,
    external: false,
  },
];

const FloatingActions = () => {
  return (
    <>
      <div className="fixed left-0 top-1/2 z-50 hidden -translate-y-1/2 flex-col md:flex">
        <div className="rounded-r-3xl border-y-[3px] border-r-[3px] border-black bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <div className="px-2 py-3 text-center text-[10px] font-black uppercase tracking-widest text-[var(--color-primary)] [writing-mode:vertical-rl]">
            Follow
          </div>
          {socialLinks.map(({ label, href, icon: Icon, accent }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className={`group relative flex h-16 w-16 items-center justify-center border-t-[3px] border-black ${accent} text-white transition-all duration-300 hover:w-24`}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-black bg-white text-black transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110">
                <Icon size={21} />
              </span>
              <span className="pointer-events-none absolute left-full ml-3 rounded-full border-[2px] border-black bg-white px-3 py-1 text-xs font-black uppercase tracking-wider text-black opacity-0 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-opacity duration-300 group-hover:opacity-100">
                {label}
              </span>
            </a>
          ))}
        </div>
      </div>

      <div className="fixed right-4 top-1/2 z-50 hidden -translate-y-1/2 flex-col overflow-hidden rounded-2xl border-[3px] border-black bg-white shadow-[-5px_5px_0px_0px_rgba(0,0,0,1)] md:flex">
        <div className="bg-white px-1.5 py-2 text-center text-[9px] font-black uppercase tracking-widest text-[var(--color-primary)] [writing-mode:vertical-rl]">
          Book
        </div>
        {quickActions.map(({ label, href, color, icon: Icon, external }) => (
          <a
            key={label}
            href={href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
            aria-label={label}
            className={`group relative flex border-t-[3px] border-black ${color} transition-all duration-300`}
          >
            <span className="flex h-24 w-10 items-center justify-center px-1 text-[10px] font-black uppercase tracking-widest [writing-mode:vertical-rl]">
              {label}
            </span>
            <span className="absolute right-full top-1/2 mr-3 -translate-y-1/2 whitespace-nowrap rounded-full border-[2px] border-black bg-white px-3 py-1 text-xs font-black uppercase tracking-wider text-black opacity-0 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-opacity duration-300 group-hover:opacity-100">
              {label}
            </span>
            <span className="flex h-9 w-10 items-center justify-center border-t-[2px] border-black bg-white/20">
              <Icon size={18} />
            </span>
          </a>
        ))}
      </div>

      <div className="fixed bottom-5 right-5 z-50 grid grid-cols-2 gap-3 md:hidden">
        {quickActions.map(({ label, href, color, icon: Icon, external }) => (
          <a
            key={label}
            href={href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
            aria-label={label}
            className={`flex h-14 w-14 items-center justify-center rounded-2xl border-[3px] border-black ${color} shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]`}
          >
            <Icon size={24} />
          </a>
        ))}
      </div>
    </>
  );
};

export default FloatingActions;
