import { Link, useParams, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Layers, Package, Snowflake, Store, UtensilsCrossed, Wind, type LucideIcon } from 'lucide-react';
import { categories, productsByCategory, slugify } from '../data/catalog';
import { whatsappLink } from '../config/site';
import NotFound from './NotFound';

const categoryIntros: Record<string, string> = {
  refrigeration:
    'Refrigeration equipment for commercial kitchens, from preparation counters to freezers, built for continuous daily use.',
  'display-cabinets':
    'Display cabinets and food counters for bakeries, confectioneries, food courts and restaurants, built in hot and cold versions.',
  exhaust:
    'Kitchen exhaust hoods and fresh air systems that keep commercial kitchens clean, safe and comfortable.',
  'table-sinks':
    'Stainless steel work tables, sinks, counters and storage for every station of a commercial kitchen.',
  preparation:
    'Food preparation machines that save time and labour in busy commercial kitchens.',
};

const placeholderIcons: Record<string, LucideIcon> = {
  refrigeration: Snowflake,
  'display-cabinets': Store,
  exhaust: Wind,
  'table-sinks': Layers,
  preparation: UtensilsCrossed,
};

export default function ProductCategory() {
  const { category } = useParams();
  const location = useLocation();

  // Format category string (e.g. 'cooking' -> 'Cooking Equipment')
  const currentCategory = categories.find(c => c.href.includes(category || '')) ||
    { label: category?.replace(/-/g, ' ') || 'Products', href: '#' };

  const isKnownCategory = categories.some((c) => c.href === `/products/${category}`);
  if (!isKnownCategory) return <NotFound />;
  const displayedProducts = productsByCategory[category ?? ''] ?? [];
  const categoryIntro = categoryIntros[category ?? ''];
  const PlaceholderIcon = placeholderIcons[category ?? ''] ?? Package;

  return (
    <div className="pt-24 pb-16 bg-gray-50 min-h-screen">
      {/* Inner Banner */}
      <section className="bg-brand-navy py-10 md:py-12 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
        <div className="container-custom relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-heading font-bold text-white mb-3 capitalize"
          >
            {currentCategory.label}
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
            <Link to="/products" className="min-h-[44px] inline-flex items-center hover:text-brand-orange transition-colors">Products</Link>
            <ChevronRight className="w-4 h-4 mx-2 shrink-0" aria-hidden="true" />
            <span className="text-brand-orange min-h-[44px] inline-flex items-center">{currentCategory.label}</span>
          </motion.nav>
        </div>
      </section>

      {/* Main Content */}
      <section className="container-custom py-8 md:py-12">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Main Grid Content */}
          <div className="w-full lg:w-3/4 order-2 lg:order-1">
            {categoryIntro && (
              <p className="text-brand-gray leading-relaxed mb-6">
                {categoryIntro}
              </p>
            )}
            {displayedProducts.length === 0 && (
              <div className="bg-white border border-gray-100 rounded-xl p-6 sm:p-10 text-center">
                <h2 className="text-xl font-heading font-bold text-brand-navy mb-3">{currentCategory.label}</h2>
                <p className="text-brand-gray mb-6 max-w-md mx-auto text-base">
                  We supply and manufacture this range on request. Tell us what you need and we will send you options and a quote.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link to="/contact" className="btn-primary w-full sm:w-auto">Request a Quote</Link>
                  <a href={whatsappLink(`Hi, I want to know about ${currentCategory.label} from PSR Equipment.`)} target="_blank" rel="noopener noreferrer" className="btn-primary w-full sm:w-auto bg-brand-navy">WhatsApp Us</a>
                </div>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
              {displayedProducts.map((product, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (idx % 6) * 0.04 }}
                  key={idx}
                >
                  <Link
                    to={`/products/${category}/${slugify(product.name)}`}
                    className="block bg-white border border-gray-100 p-4 rounded-xl hover:shadow-xl hover:border-brand-orange/30 hover:-translate-y-1 transition-all duration-300 group h-full"
                  >
                    <div className="aspect-[4/3] rounded-lg overflow-hidden mb-4 relative flex items-center justify-center p-2">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 mix-blend-multiply"
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <div className="w-full h-full rounded-lg bg-gray-100 flex flex-col items-center justify-center gap-2 p-4 text-center">
                          <PlaceholderIcon
                            className="w-10 h-10 text-brand-navy/40 group-hover:text-brand-orange transition-colors"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                          <span className="text-xs font-medium text-brand-gray">{product.name}</span>
                        </div>
                      )}
                    </div>
                    <div className="text-center pb-2">
                      <h4 className="text-[#0e509a] font-bold text-base group-hover:text-brand-orange transition-colors leading-snug">
                        {product.name}
                      </h4>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            {displayedProducts.length > 0 && (
              <div className="mt-8 sm:mt-10 bg-white border border-gray-100 rounded-xl p-6 md:p-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 shadow-sm">
                <div>
                  <h2 className="text-lg md:text-xl font-heading font-bold text-brand-navy">
                    {category === 'refrigeration'
                      ? "Don't see what you need? We make custom sizes."
                      : 'Need a custom size or finish?'}
                  </h2>
                  <p className="text-sm sm:text-base text-brand-gray mt-1">
                    Share your kitchen requirements and our team will build to fit your space.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row flex-wrap gap-3 shrink-0">
                  <Link to="/contact" className="btn-primary w-full sm:w-auto text-sm px-5 py-2.5">
                    Request a Quote
                  </Link>
                  <a
                    href={whatsappLink(`Hi, I need custom ${currentCategory.label.toLowerCase()} from PSR Equipment.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary w-full sm:w-auto text-sm px-5 py-2.5"
                  >
                    WhatsApp Us
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="w-full lg:w-1/4 order-1 lg:order-2 space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <h3 className="bg-brand-navy text-white px-6 py-4 font-heading font-bold uppercase tracking-wider text-sm">
                Product Categories
              </h3>
              <ul className="divide-y divide-gray-100">
                {categories.map((cat, i) => {
                  const isActive = location.pathname.includes(cat.href);
                  return (
                    <li key={i}>
                      <Link
                        to={cat.href}
                        className={`min-h-[44px] flex items-center px-6 py-2.5 text-sm font-medium transition-colors ${isActive
                          ? 'text-brand-orange bg-brand-orange/5 border-l-4 border-brand-orange'
                          : 'text-gray-600 hover:text-brand-orange hover:bg-gray-50 border-l-4 border-transparent'
                          }`}
                      >
                        {cat.label}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>

            {/* Download Brochure CTA */}

          </aside>

        </div>
      </section>
    </div>
  );
}
