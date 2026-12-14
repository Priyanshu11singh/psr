import { Link } from 'react-router-dom';
import { site } from '../config/site';

const strengths = [
  { title: 'Manufacturer & supplier', text: 'We make commercial kitchen equipment ourselves and supply complete kitchen setups.' },
  { title: 'Customized solutions', text: 'Equipment sized and configured to your menu, space and workflow.' },
  { title: 'Complete kitchen services', text: 'Layout design, LPG pipeline, exhaust ducting, fresh-air supply and AMC.' },
];

export default function About() {
  return (
    <div className="pt-24 pb-16">
      <div className="bg-brand-navy text-brand-white pt-12 pb-16 md:pt-20 md:pb-24 angled-bottom mb-10 md:mb-16">
        <div className="container-custom text-center">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-heading font-bold mb-4 md:mb-6">About PSR Equipment</h1>
          <p className="text-base sm:text-lg text-brand-white/80 max-w-2xl mx-auto">{site.tagline}</p>
        </div>
      </div>
      <div className="container-custom">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-brand-navy mb-4">Who we are</h2>
          {/* TODO(owner): add the founding year, founder story, factory size and certifications once confirmed by the client. */}
          <p className="text-brand-gray text-base leading-relaxed mb-6">
            PSR Equipment is a manufacturer and supplier of commercial kitchen equipment, providing durable,
            reliable and customized solutions for commercial kitchens. Our work serves hotels, restaurants,
            hospitals, educational institutions and industrial canteens.
          </p>
          <p className="text-brand-gray text-base leading-relaxed mb-10 md:mb-12">
            From cooking ranges, trolleys and racks to island kitchens, exhaust systems and LPG pipelines, we
            handle the planning, manufacturing and installation, and support you afterwards with service plans.
          </p>
          <div className="grid gap-6 md:grid-cols-3 mb-10 md:mb-12">
            {strengths.map((s) => (
              <div key={s.title} className="card p-6">
                <h3 className="font-heading font-bold text-brand-navy mb-2">{s.title}</h3>
                <p className="text-base text-brand-gray leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/contact" className="btn-primary w-full sm:w-auto">Talk to our team</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
