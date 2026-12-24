import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  ArrowRight,
  Building,
  Calendar,
  ChefHat,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Compass,
  Factory,
  Flame,
  GraduationCap,
  Hammer,
  Layers,
  Mail,
  MapPin,
  Phone,
  PlusSquare,
  Settings,
  ShieldCheck,
  Snowflake,
  Store,
  Truck,
  UtensilsCrossed,
  Wind,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { site } from '../config/site';
import StatsStrip from '../components/StatsStrip';
import OurJourney from '../components/OurJourney';
import islandKitchenPhoto from '../assets/product/island-suites-new-side-a.webp';

type OfferingCard = {
  title: string;
  summary: string;
  href: string;
  anchorText: string;
  icon: LucideIcon;
};

const offerings: OfferingCard[] = [
  {
    title: 'Hot Cooking Equipment',
    summary: 'Heavy-duty commercial burner ranges, Chinese ranges, deep fat fryers, griddles, and chapatti plates.',
    href: '/products/cooking',
    anchorText: 'Browse commercial hot cooking equipment',
    icon: Flame,
  },
  {
    title: 'Cold & Refrigeration Equipment',
    summary: 'Prep counters, under-counter chillers, reach-in glass and solid-door refrigerators, and cold rooms.',
    href: '/products/refrigeration',
    anchorText: 'Explore commercial refrigeration equipment',
    icon: Snowflake,
  },
  {
    title: 'Tables, Worktops & Sinks',
    summary: 'Stainless steel kitchen work tables, dish landing tables, granite-top counters, and sink units.',
    href: '/products/table-sinks',
    anchorText: 'View stainless steel tables and sinks',
    icon: Layers,
  },
  {
    title: 'Trolleys & Storage Racks',
    summary: 'Service trolleys, GN pan speed racks, bussing carts, dish racks, and kitchen storage shelving.',
    href: '/products/trolley-racks',
    anchorText: 'Explore commercial trolleys and racks',
    icon: ClipboardList,
  },
  {
    title: 'Food Preparation Equipment',
    summary: 'Wet grinders, vegetable cutters, dough kneaders, spiral mixers, meat slicers, and pulverizers.',
    href: '/products/preparation',
    anchorText: 'Browse commercial preparation equipment',
    icon: UtensilsCrossed,
  },
  {
    title: 'Live Counters & Display Cabinets',
    summary: 'Hot, ambient, and refrigerated display counters plus custom live food stations for food courts.',
    href: '/products/display-cabinets',
    anchorText: 'View live counters and display cabinets',
    icon: Store,
  },
  {
    title: 'Island Kitchens & Mongolian Grill',
    summary: 'Central island cooking suites and custom Mongolian grill setups built around chef workflow.',
    href: '/products/island-kitchen',
    anchorText: 'Explore island kitchens and cooking suites',
    icon: Settings,
  },
  {
    title: 'Exhaust, Fresh Air & Kitchen Services',
    summary: 'Exhaust hoods, fresh air systems, kitchen layout design, LPG pipeline setup, and AMC support.',
    href: '/products/exhaust',
    anchorText: 'View exhaust and fresh air systems',
    icon: Wind,
  },
];

const industriesServed = [
  { name: 'Hotels', line: 'Main production kitchens, banquet cooking lines, and room-service equipment built for steady hospitality output.', icon: Building },
  { name: 'Restaurants', line: 'Compact and high-capacity cooking ranges, prep stations, and exhaust hoods tailored to each menu.', icon: ChefHat },
  { name: 'Clubs', line: 'Durable back-of-house kitchen equipment and live counters suited to dining rooms and lounges.', icon: Store },
  { name: 'Food Courts', line: 'Hygienic display counters, fast-prep cooking setups, and ventilation designed for rapid counter turnaround.', icon: Layers },
  { name: 'Hospitals', line: 'Clean stainless steel kitchen equipment planned for hygienic patient and staff meal service.', icon: PlusSquare },
  { name: 'Educational Institutions', line: 'High-volume cooking, food preparation, and dishwashing stations built for school and college kitchens.', icon: GraduationCap },
  { name: 'Industrial Canteens', line: 'Heavy-duty service counters, bulk cooking units, and storage racks engineered for peak shift service.', icon: Factory },
];

const reasonsToChoose = [
  {
    title: 'Custom Sizes & Configurations',
    description: 'Equipment fabricated around your kitchen dimensions, menu volume, and chef workflow instead of fixed stock sizes.',
    icon: Settings,
  },
  {
    title: 'Stainless Steel Construction',
    description: 'Hygienic stainless steel kitchen equipment built to handle heat, moisture, and daily commercial service.',
    icon: ShieldCheck,
  },
  {
    title: 'Kitchen Layout Design',
    description: 'Practical space and utility planning before manufacturing so cooking, prep, wash, and service areas flow cleanly.',
    icon: Compass,
  },
  {
    title: 'Installation & AMC Support',
    description: 'End-to-end setup including LPG pipeline and exhaust ducting, backed by Annual Maintenance Contracts.',
    icon: Wrench,
  },
  {
    title: 'Pan India Delivery',
    description: 'Coordinated dispatch and project support across India for single kitchens as well as institutional sites.',
    icon: Truck,
  },
  {
    title: '20+ Years of Experience',
    description: 'Over two decades of industry expertise behind PSR Equipment, helping clients avoid costly layout mistakes.',
    icon: Award,
  },
];

const workflowSteps = [
  {
    step: '01',
    title: 'Layout Design',
    description: 'Reviewing floor area, menu workflow, LPG points, and exhaust paths before any fabrication begins.',
    href: '/services/layout-design',
    linkLabel: 'See kitchen layout design services',
    icon: Compass,
  },
  {
    step: '02',
    title: 'Manufacturing',
    description: 'Building stainless steel kitchen equipment to approved dimensions with sturdy framing and clean finishes.',
    href: '/products',
    linkLabel: 'View manufactured product range',
    icon: Hammer,
  },
  {
    step: '03',
    title: 'Installation',
    description: 'Delivering, placing, and commissioning cooking ranges, exhaust ducting, fresh air units, and LPG pipelines.',
    href: '/services/exhaust-ducting',
    linkLabel: 'View exhaust & installation services',
    icon: Wrench,
  },
  {
    step: '04',
    title: 'AMC Support',
    description: 'Scheduled Annual Maintenance Contract visits and dependable after-sales support post handover.',
    href: '/services/amc',
    linkLabel: 'Explore AMC support plans',
    icon: CheckCircle2,
  },
];

type FaqItem = {
  question: string;
  answer: string;
};

const aboutFaqs: FaqItem[] = [
  {
    question: 'Do you make custom-size commercial kitchen equipment?',
    answer:
      'Yes. As a commercial kitchen equipment manufacturer in Faridabad, PSR Equipment customizes dimensions, shelf layouts, sink placements, and burner setups to suit your exact space and menu.',
  },
  {
    question: 'Do you deliver across India?',
    answer:
      'Yes. We offer Pan India delivery from our Faridabad facility, supplying commercial kitchens for hotels, restaurants, clubs, food courts, hospitals, educational institutions, and industrial canteens.',
  },
  {
    question: 'Do you provide commercial kitchen layout design?',
    answer:
      'Yes. We handle kitchen layout design prior to fabrication, aligning cooking, preparation, refrigeration, storage, exhaust ducting, and LPG pipeline requirements.',
  },
  {
    question: 'Do you offer Annual Maintenance Contracts (AMC)?',
    answer:
      'Yes. PSR Equipment provides scheduled Annual Maintenance Contract (AMC) plans and responsive post-installation support to keep kitchen equipment working smoothly.',
  },
  {
    question: 'Which industries do you serve?',
    answer:
      'We manufacture and supply stainless steel kitchen equipment for hotels, restaurants, clubs, food courts, hospitals, educational institutions, and industrial canteens.',
  },
  {
    question: 'How do I get a quote or free kitchen layout consultation?',
    answer:
      'Share your kitchen size, business type, expected meals per day, and menu details via our Contact page, by emailing info@psrequipment.com, or by calling +91 88609 11878.',
  },
];

const consultationChecklist = [
  'Approximate kitchen size or floor plan dimensions',
  'Business type (hotel, restaurant, hospital, school, or canteen)',
  'Estimated meals per day and peak service hours',
  'Core menu items and preferred cooking equipment',
];

export default function About() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const baseUrl = 'https://www.psrequipment.com';
    const organizationSchema = {
      '@type': 'Organization',
      name: 'PSR Equipment',
      url: baseUrl,
      logo: `${baseUrl}/psr-favicon.png`,
      foundingDate: '2026',
      email: 'info@psrequipment.com',
      telephone: '+918860911878',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Plot No. 22, Near Nangla Gujran, Sohna Road',
        addressLocality: 'Faridabad',
        addressRegion: 'Haryana',
        postalCode: '121004',
        addressCountry: 'IN',
      },
      areaServed: 'IN',
      description:
        'PSR Equipment is a commercial kitchen equipment manufacturer and supplier in Faridabad, Haryana, founded in 2026 and backed by 20+ years of experience with Pan India delivery.',
    };

    const faqSchema = {
      '@type': 'FAQPage',
      mainEntity: aboutFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    };

    const breadcrumbSchema = {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${baseUrl}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'About',
          item: `${baseUrl}/about`,
        },
      ],
    };

    const graphData = {
      '@context': 'https://schema.org',
      '@graph': [organizationSchema, faqSchema, breadcrumbSchema],
    };

    const script = document.createElement('script');
    script.id = 'about-page-jsonld';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(graphData);
    document.head.appendChild(script);

    return () => {
      document.getElementById('about-page-jsonld')?.remove();
    };
  }, []);

  return (
    <div className="pt-24 pb-16 bg-brand-light min-h-screen">
      {/* 1. HERO BANNER WITH SINGLE H1 & 20+ YEARS HIGHLIGHT */}
      <section className="bg-[#08386E] text-white py-12 md:py-20 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}
        />
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="text-sm font-bold uppercase tracking-widest text-[#FFAB5E] mb-3">{site.tagline}</p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold leading-tight mb-5">
                About PSR Equipment: Commercial Kitchen Equipment Manufacturer in Faridabad
              </h1>
              <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-3xl mb-6">
                Founded in 2026 in Faridabad, Haryana, PSR Equipment is a commercial kitchen equipment manufacturer and
                supplier backed by 20+ years of industry experience. We build stainless steel kitchen equipment and
                deliver turnkey kitchen layout design, installation, and AMC services across India.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/products"
                  className="min-h-[44px] inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#F58220] hover:bg-[#D66C0F] text-[#08386E] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Explore Equipment Catalogue</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="min-h-[44px] inline-flex items-center justify-center px-6 py-3 rounded-md border-2 border-white text-white hover:bg-white hover:text-[#08386E] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Get a Free Consultation
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 sm:p-8 text-center">
                <div className="inline-flex items-center gap-2 text-[#FFAB5E] mb-2">
                  <Award className="w-5 h-5" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-widest">Industry Experience</span>
                </div>
                <div className="text-5xl sm:text-6xl font-heading font-bold text-white leading-none">20+</div>
                <p className="mt-2 text-base font-semibold text-white">Years of Experience</p>
                <div className="mt-4 pt-4 border-t border-white/15 inline-flex items-center gap-2 text-sm text-white/90">
                  <Calendar className="w-4 h-4 text-[#FFAB5E] shrink-0" aria-hidden="true" />
                  <span>Company founded in 2026 in Faridabad</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR STORY */}
      <section aria-labelledby="our-story-heading" className="py-12 md:py-16 bg-white border-b border-brand-gray/15">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 id="our-story-heading" className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-[#08386E] mb-6">
              Our story
            </h2>
            <div className="space-y-4 text-brand-gray text-base sm:text-lg leading-relaxed">
              <p>
                PSR Equipment was founded in 2026 in Faridabad, Haryana, bringing together 20+ years of practical
                industry experience in commercial kitchen planning and stainless steel fabrication. From our facility on
                Sohna Road, we work closely with hospitality, healthcare, and institutional teams across India to build
                reliable working kitchens.
              </p>
              <p>
                Everything we fabricate and supply is guided by one principle:{' '}
                <strong className="text-[#08386E]">Better Kitchen… Better Business…</strong> By pairing accurate kitchen
                layout design with durable stainless steel equipment, proper exhaust ducting, safe LPG pipelines, and
                AMC support, we help kitchens run smoothly during every shift.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHAT WE MAKE AND DO */}
      <section aria-labelledby="what-we-make-heading" className="py-12 md:py-16 bg-brand-light border-b border-brand-gray/15">
        <div className="container-custom">
          <div className="max-w-3xl mb-10">
            <h2 id="what-we-make-heading" className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-[#08386E] mb-3">
              What we make and do
            </h2>
            <p className="text-brand-gray text-base sm:text-lg leading-relaxed">
              As a Faridabad commercial kitchen equipment supplier and manufacturer, we offer hot and cold equipment,
              Mongolian grills, tables, sinks, racks, live counters, island kitchens, and ventilation services.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {offerings.map((item) => (
              <div key={item.title} className="card p-6 flex flex-col justify-between bg-white">
                <div>
                  <div className="w-12 h-12 rounded-lg bg-[#08386E]/10 text-[#08386E] flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-heading font-bold text-[#08386E] mb-2">{item.title}</h3>
                  <p className="text-sm sm:text-base text-brand-gray leading-relaxed mb-5">{item.summary}</p>
                </div>
                <Link
                  to={item.href}
                  className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-brand-orangeText hover:text-[#08386E] transition-colors"
                >
                  <span>{item.anchorText}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-4 items-center justify-between bg-white border border-brand-gray/15 rounded-xl p-6">
            <p className="text-base text-brand-dark font-medium">
              Need kitchen layout design, LPG pipeline installation, exhaust ducting, or AMC support?
            </p>
            <Link
              to="/services"
              className="min-h-[44px] inline-flex items-center gap-2 font-semibold text-[#08386E] hover:text-brand-orangeText transition-colors"
            >
              <span>Explore all PSR commercial kitchen services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. INDUSTRIES WE SERVE */}
      <section aria-labelledby="industries-heading" className="py-12 md:py-16 bg-white border-b border-brand-gray/15">
        <div className="container-custom">
          <div className="max-w-3xl mb-10">
            <h2 id="industries-heading" className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-[#08386E] mb-3">
              Industries we serve
            </h2>
            <p className="text-brand-gray text-base sm:text-lg leading-relaxed">
              We manufacture and supply hotel and restaurant kitchen equipment alongside institutional setups across India.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {industriesServed.map((industry) => (
              <div
                key={industry.name}
                className="p-6 rounded-xl border border-brand-gray/15 bg-brand-light/50 flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-lg bg-[#08386E] text-white flex items-center justify-center shrink-0">
                  <industry.icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-heading font-bold text-[#08386E] mb-1">{industry.name}</h3>
                  <p className="text-sm sm:text-base text-brand-gray leading-relaxed">{industry.line}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE PSR EQUIPMENT */}
      <section aria-labelledby="why-choose-heading" className="py-12 md:py-16 bg-brand-light border-b border-brand-gray/15">
        <div className="container-custom">
          <div className="max-w-3xl mb-10">
            <h2 id="why-choose-heading" className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-[#08386E] mb-3">
              Why choose PSR Equipment
            </h2>
            <p className="text-brand-gray text-base sm:text-lg leading-relaxed">
              Custom fabrication and single-team project coordination built around commercial kitchen reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reasonsToChoose.map((reason) => (
              <div key={reason.title} className="bg-white rounded-xl border border-brand-gray/15 p-6 shadow-sm">
                <div className="w-11 h-11 rounded-lg bg-[#F58220]/15 text-brand-orangeText flex items-center justify-center mb-4">
                  <reason.icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-heading font-bold text-[#08386E] mb-2">{reason.title}</h3>
                <p className="text-sm sm:text-base text-brand-gray leading-relaxed">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. HOW WE WORK */}
      <section aria-labelledby="how-we-work-heading" className="py-12 md:py-16 bg-white border-b border-brand-gray/15">
        <div className="container-custom">
          <div className="max-w-3xl mb-10">
            <h2 id="how-we-work-heading" className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-[#08386E] mb-3">
              How we work
            </h2>
            <p className="text-brand-gray text-base sm:text-lg leading-relaxed">
              Four clear stages from early kitchen layout planning to ongoing equipment maintenance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {workflowSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-xl border border-brand-gray/15 bg-brand-light/60 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-lg bg-[#08386E] text-white flex items-center justify-center">
                      <step.icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-2xl font-heading font-bold text-brand-orangeText">{step.step}</span>
                  </div>
                  <h3 className="text-lg font-heading font-bold text-[#08386E] mb-2">{step.title}</h3>
                  <p className="text-sm sm:text-base text-brand-gray leading-relaxed mb-4">{step.description}</p>
                </div>
                <Link
                  to={step.href}
                  className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-[#08386E] hover:text-brand-orangeText transition-colors"
                >
                  <span>{step.linkLabel}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. QUALITY AND MATERIALS */}
      <section aria-labelledby="quality-heading" className="py-12 md:py-16 bg-brand-light">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <h2 id="quality-heading" className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-[#08386E] mb-4">
                Quality and materials
              </h2>
              <p className="text-brand-gray text-base sm:text-lg leading-relaxed mb-4">
                Commercial kitchens demand equipment that remains hygienic and sturdy through continuous heat, steam, and
                daily cleaning. PSR Equipment manufactures its kitchen equipment lines using durable stainless steel
                construction suited to busy professional foodservice operations.
              </p>
              <p className="text-brand-gray text-base sm:text-lg leading-relaxed mb-6">
                Every fabricated item undergoes general dimensional, finish, and operational checks before dispatch so
                frames, welds, fittings, and utility points align cleanly on site.
              </p>
              <Link
                to="/products/table-sinks"
                className="min-h-[44px] inline-flex items-center gap-2 font-semibold text-brand-orangeText hover:text-[#08386E] transition-colors"
              >
                <span>View stainless steel tables and sinks</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl border border-brand-gray/15 p-4 shadow-sm">
                <img
                  src={islandKitchenPhoto}
                  alt="Stainless steel island kitchen equipment manufactured by PSR Equipment in Faridabad"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto rounded-xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8A. EXISTING STATS STRIP (ABOUT PAGE ONLY) */}
      <StatsStrip />

      {/* 8B. OUR JOURNEY SECTION */}
      <OurJourney />

      {/* 9. FAQ SECTION */}
      <section aria-labelledby="faq-heading" className="py-12 md:py-16 bg-brand-light border-b border-brand-gray/15">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 id="faq-heading" className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-[#08386E] mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-brand-gray text-base sm:text-lg mb-8">
              Answers about custom sizes, Pan India delivery, layout design, AMC plans, and requesting a quote.
            </p>

            <div className="space-y-4">
              {aboutFaqs.map((faq, index) => {
                const isOpen = openFaq === index;
                const panelId = `about-faq-panel-${index}`;
                const buttonId = `about-faq-btn-${index}`;

                return (
                  <div
                    key={faq.question}
                    className="bg-white border border-brand-gray/15 rounded-xl overflow-hidden shadow-sm"
                  >
                    <h3 className="text-base sm:text-lg font-heading font-bold text-[#08386E]">
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                        className="w-full min-h-[56px] px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-brand-light/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-orange"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`w-5 h-5 text-brand-orangeText shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      hidden={!isOpen}
                      className="px-5 pb-5 pt-1 text-brand-gray text-base leading-relaxed border-t border-brand-gray/10"
                    >
                      {faq.answer}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA */}
      <section aria-labelledby="about-cta-heading" className="container-custom pt-12 md:pt-16">
        <div className="bg-[#08386E] text-white rounded-2xl p-6 sm:p-10 md:p-12 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <h2 id="about-cta-heading" className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold mb-4">
                Get a free kitchen layout consultation
              </h2>
              <p className="text-white/90 text-base sm:text-lg leading-relaxed mb-5">
                Tell us about your upcoming kitchen or upgrade and our team in Faridabad will recommend suitable stainless
                steel equipment sizing, layout arrangement, and utility planning. To speed up your consultation, share:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm sm:text-base text-white/90 mb-6">
                {consultationChecklist.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#F58220] shrink-0 mt-1" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-white/90 pt-4 border-t border-white/15">
                <a
                  href="tel:+918860911878"
                  className="min-h-[44px] inline-flex items-center gap-2 hover:text-[#FFAB5E] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#F58220] shrink-0" aria-hidden="true" />
                  <span>+91 88609 11878</span>
                </a>
                <a
                  href="mailto:info@psrequipment.com"
                  className="min-h-[44px] inline-flex items-center gap-2 hover:text-[#FFAB5E] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#F58220] shrink-0" aria-hidden="true" />
                  <span>info@psrequipment.com</span>
                </a>
                <div className="sm:col-span-2 flex items-start gap-2 pt-1">
                  <MapPin className="w-4 h-4 text-[#F58220] shrink-0 mt-1" aria-hidden="true" />
                  <span>Plot No. 22, Near Nangla Gujran, Sohna Road, Faridabad – 121004, Haryana, India</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3 w-full">
              <Link
                to="/contact"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#F58220] hover:bg-[#D66C0F] text-[#08386E] font-bold transition-colors text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href="mailto:info@psrequipment.com"
                className="min-h-[48px] inline-flex items-center justify-center px-6 py-3.5 rounded-md border-2 border-white text-white hover:bg-white hover:text-[#08386E] font-bold transition-colors text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Email info@psrequipment.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
