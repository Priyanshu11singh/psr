import { site } from '../config/site';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Check, ChevronRight, ArrowUp } from 'lucide-react';
import logoImg from '../assets/images/logo.webp';

interface FooterLink {
  label: string;
  to: string;
}

const highlights: string[] = [
  'Quality Products',
  'Durable & Reliable',
  'Customized Solutions',
  'On-Time Delivery',
];

const quickLinks: FooterLink[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Services', to: '/services' },
  { label: 'Contact Us', to: '/contact' },
];

const productLinks: FooterLink[] = [
  { label: 'Commercial Kitchen Equipment', to: '/products' },
  { label: 'Cooking Equipment', to: '/products/cooking' },
  { label: 'Refrigeration Equipment', to: '/products/refrigeration' },
  { label: 'Display Cabinets', to: '/products/display-cabinets' },
  { label: 'Table & Sinks', to: '/products/table-sinks' },
  { label: 'Preparation Equipment', to: '/products/preparation' },
  { label: 'Exhaust Equipment', to: '/products/exhaust' },
  { label: 'Trolley & Racks', to: '/products/trolley-racks' },
  { label: 'Island Kitchen', to: '/products/island-kitchen' },
];

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-7">
      <h4 className="font-heading font-bold text-lg text-white">{children}</h4>
      <span className="mt-2 block h-[3px] w-10 rounded-full bg-brand-orange" />
    </div>
  );
}

function LinkList({ links }: { links: FooterLink[] }) {
  return (
    <ul className="space-y-1">
      {links.map((l) => (
        <li key={l.label}>
          <Link
            to={l.to}
            className="group min-h-[44px] inline-flex items-center gap-1.5 text-white/85 hover:text-[#FFAB5E] transition-all duration-200"
          >
            <ChevronRight className="w-4 h-4 text-brand-orange opacity-60 group-hover:translate-x-1 group-hover:opacity-100 transition-all duration-200 shrink-0" />
            <span>{l.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function ContactItem({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-4">
      <span className="w-10 h-10 shrink-0 rounded-lg bg-white/10 flex items-center justify-center text-brand-orange">
        {icon}
      </span>
      <div className="pt-1.5 text-white/80 leading-relaxed">{children}</div>
    </li>
  );
}

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative bg-brand-navy text-white">
      {/* CTA banner */}
     

      {/* Highlights */}
      <div className="border-b border-white/10 bg-black/10">
        <div className="container-custom py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {highlights.map((item) => (
            <div key={item} className="flex items-center gap-3 text-sm font-semibold">
              <span className="w-7 h-7 rounded-full bg-brand-orange/20 flex items-center justify-center shrink-0">
                <Check className="w-4 h-4 text-brand-orange" />
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main columns */}
      <div className="container-custom pt-12 md:pt-16 pb-10 md:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.3fr] gap-10 lg:gap-12">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-block mb-5 bg-white p-2 rounded-lg shadow-lg">
              <img src={logoImg} alt="PSR Equipment Logo" className="h-10 w-auto object-contain" loading="lazy" decoding="async" />
            </Link>
            <h3 className="font-heading font-bold text-xl mb-1">PSR Equipment</h3>
            <p className="text-[#FFAB5E] text-sm font-semibold mb-4">
              Manufacturer & Supplier of Commercial Kitchen Equipment
            </p>
            <p className="text-white/85 leading-relaxed">
              PSR Equipment is a manufacturer and supplier of commercial kitchen equipment, providing
              durable, reliable, and customized solutions for commercial kitchens.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <FooterHeading>Quick Links</FooterHeading>
            <LinkList links={quickLinks} />
          </div>

          {/* Products */}
          <div>
            <FooterHeading>Products</FooterHeading>
            <LinkList links={productLinks} />
          </div>

          {/* Contact */}
          <div>
            <FooterHeading>Contact Us</FooterHeading>
            <ul className="space-y-4">
              <ContactItem icon={<Phone className="w-5 h-5" />}>
                <a href={`tel:${site.phoneTel}`} className="min-h-[44px] inline-flex items-center hover:text-brand-orange transition-colors">
                  {site.phoneDisplay}
                </a>
              </ContactItem>
              <ContactItem icon={<Mail className="w-5 h-5" />}>
                <a
                  href={`mailto:${site.email}`}
                  className="min-h-[44px] inline-flex items-center hover:text-brand-orange transition-colors break-all"
                >
                  {site.email}
                </a>
              </ContactItem>
              <ContactItem icon={<MapPin className="w-5 h-5" />}>
                <span className="break-words">
                  {site.addressLines.map((line, i) => (
                    <span key={line}>
                      {line}
                      {i < site.addressLines.length - 1 && <br />}
                    </span>
                  ))}
                </span>
              </ContactItem>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-black/25 border-t border-white/10">
        <div className="container-custom pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] flex flex-col md:flex-row items-center justify-between gap-3 text-sm">
          <p className="text-white/85 text-center md:text-left">
            © 2026 PSR Equipment. All Rights Reserved.
          </p>
          <p className="text-[#FFAB5E] font-semibold italic text-center">Better Kitchen… Better Business…</p>
          <div className="flex flex-wrap items-center justify-center gap-5 text-white/85">
            <Link to="/privacy-policy" className="min-h-[44px] inline-flex items-center hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="min-h-[44px] inline-flex items-center hover:text-white transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>

      {/* Back to top */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className="absolute right-4 sm:right-6 -top-5 md:top-auto md:bottom-20 w-11 h-11 rounded-full bg-white text-brand-navy shadow-lg flex items-center justify-center hover:bg-brand-orange hover:text-white transition-colors"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </footer>
  );
}
