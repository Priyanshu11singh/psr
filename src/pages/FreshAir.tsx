import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Wind } from 'lucide-react';

const serviceCategories = [
  { label: "Consultancy", href: "/services/consultancy" },
  { label: "Layout Designing & Kitchen Solutions", href: "/services/layout-design" },
  { label: "L.P.G Pipeline Designing & Installation", href: "/services/lpg-pipeline" },
  { label: "Exhaust System Ducting", href: "/services/exhaust-ducting" },
  { label: "Fresh Air Supply System", href: "/services/fresh-air" },
  { label: "AMC", href: "/services/amc" },
];

export default function FreshAir() {
  const location = useLocation();

  return (
    <div className="pt-24 pb-16 bg-gray-50 min-h-screen">
      {/* Inner Banner */}
      <section className="bg-brand-navy py-10 md:py-12 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
        <div className="container-custom relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-heading font-bold text-white mb-3"
          >
            Fresh Air Supply System
          </motion.h1>
          <motion.nav
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-y-1 text-sm font-medium text-white/75"
          >
            <Link to="/" className="min-h-[44px] inline-flex items-center hover:text-brand-orange transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4 mx-2 shrink-0" aria-hidden="true" />
            <Link to="/services" className="min-h-[44px] inline-flex items-center hover:text-brand-orange transition-colors">Services</Link>
            <ChevronRight className="w-4 h-4 mx-2 shrink-0" aria-hidden="true" />
            <span className="text-brand-orange min-h-[44px] inline-flex items-center">Fresh Air Supply</span>
          </motion.nav>
        </div>
      </section>

      {/* Main Content */}
      <section className="container-custom py-8 md:py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Main Article Content */}
          <div className="w-full lg:w-3/4 order-2 lg:order-1">
            <motion.div 
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-6 sm:p-8 md:p-10 rounded-xl shadow-sm border border-gray-100 text-brand-gray text-base leading-relaxed"
            >
              
              <div className="mb-8 flex flex-col sm:flex-row items-center text-center sm:text-left justify-center p-6 sm:p-8 bg-blue-50/50 rounded-xl border border-blue-100/50 text-blue-900">
                <Wind className="w-12 h-12 sm:w-16 sm:h-16 mb-4 sm:mb-0 sm:mr-6 shrink-0 text-brand-orange opacity-80" />
                <p className="text-lg sm:text-xl font-medium font-heading">
                  Ventilation plays an important role in providing comfortable and productive working conditions and in securing contaminant removal.
                </p>
              </div>

              <p className="mb-5">
                In a commercial kitchen, working conditions are especially demanding. There are four main factors affecting thermal comfort, these being: air temperature, radiation, air velocity and air humidity. At the same time, high emission rates of contaminants are released from the cooking process.
              </p>
              
              <p className="mb-5">
                The science of commercial kitchen ventilation includes both exhausting air as well as providing replacement air within the cooking area. Whether a restaurant is a small free-standing site or a large institutional kitchen, managing and balancing airflow is a complex issue. 
              </p>

              <p className="mb-5">
                It is a challenge to properly ventilate commercial kitchens, as they require moving large volumes of air through ductwork and equipment placement in very restricted spaces. So proper implementation of exhaust hoods with fresh air supply is necessary for every commercial kitchen creating a healthy environment.
              </p>
              
              <p className="mb-8 font-medium text-brand-navy">
                PSR Equipment offers performance enhancing ventilation products for commercial kitchen, centrifugal exhaust blowers for industries, for comfortable, energy-efficient, and safe environments for commercial kitchen. We provide solutions for creating positive indoor environment experiences for chefs and others working in the kitchen.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 pt-4 border-t border-gray-100">
                <Link to="/contact" className="btn-primary w-full sm:w-auto">
                  Send Enquiry
                </Link>
                <Link to="/contact" className="btn-secondary w-full sm:w-auto">
                  Contact Us
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <aside className="w-full lg:w-1/4 order-1 lg:order-2 space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden lg:sticky lg:top-24">
              <h3 className="bg-brand-navy text-white px-6 py-4 font-heading font-bold uppercase tracking-wider text-sm">
                Services
              </h3>
              <ul className="divide-y divide-gray-100">
                {serviceCategories.map((cat, i) => {
                  const isActive = location.pathname === cat.href;
                  return (
                    <li key={i}>
                      <Link
                        to={cat.href}
                        className={`min-h-[44px] flex items-center px-6 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? 'text-brand-orange bg-brand-orange/5 border-l-4 border-brand-orange'
                            : 'text-gray-600 hover:text-brand-orange hover:bg-gray-50 border-l-4 border-transparent'
                        }`}
                      >
                        {cat.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>

        </div>
      </section>
    </div>
  );
}
