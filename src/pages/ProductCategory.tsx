import { Link, useParams, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Package } from 'lucide-react';
import { categories, productsByCategory, slugify, type Product } from '../data/catalog';
import { whatsappLink } from '../config/site';
import ProductImage from '../components/ProductImage';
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
  imported:
    'Imported commercial bakery machinery and dishwashing equipment supplied for bakeries, hotels, restaurants, and central kitchens.',
};

const renderProductCard = (product: Product, category: string | undefined, idx: number) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: (idx % 6) * 0.03 }}
    key={`${slugify(product.name)}-${idx}`}
    className="h-full"
  >
    <Link
      to={`/products/${category}/${slugify(product.name)}`}
      className="h-full flex flex-col bg-white border border-gray-200/80 p-4 rounded-xl shadow-sm hover:shadow-lg hover:border-brand-orange/40 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 transition-all duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2"
    >
      <div className="aspect-[4/3] w-full rounded-lg overflow-hidden mb-3 relative flex items-center justify-center p-2 bg-gray-50/60">
        <ProductImage
          src={product.image}
          alt={product.name}
          category={category}
          className="group-hover:scale-105 transition-transform duration-300 motion-reduce:group-hover:scale-100 mix-blend-multiply"
        />
      </div>
      <div className="flex-1 flex flex-col items-center justify-center text-center pt-1 pb-1">
        <h4 className="text-[#0e509a] font-bold text-base group-hover:text-brand-orangeText transition-colors leading-snug">
          {product.name}
        </h4>
        {product.description && (
          <p className="text-xs sm:text-sm text-brand-gray mt-1.5 font-normal leading-relaxed">
            {product.description}
          </p>
        )}
      </div>
    </Link>
  </motion.div>
);

export default function ProductCategory() {
  const { category } = useParams();
  const location = useLocation();

  const currentCategory = categories.find((c) => c.href === `/products/${category}`);
  if (!currentCategory) return <NotFound />;

  const displayedProducts = productsByCategory[category ?? ''] ?? [];
  const categoryIntro = categoryIntros[category ?? ''];
  const productGroups = displayedProducts.some((p) => p.group)
    ? Array.from(
        displayedProducts.reduce((map, p) => {
          const key = p.group ?? currentCategory.label;
          const list = map.get(key) ?? [];
          list.push(p);
          map.set(key, list);
          return map;
        }, new Map<string, Product[]>())
      )
    : null;

  return (
    <div className="pt-24 pb-16 bg-gray-50 min-h-screen">
      {/* Inner Banner */}
      <section className="bg-brand-navy py-10 md:py-12 px-4 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}
        />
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
            className="flex flex-wrap items-center gap-y-1 text-sm font-medium text-white/80"
          >
            <Link
              to="/"
              className="min-h-[44px] inline-flex items-center hover:text-[#FFAB5E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
            >
              Home
            </Link>
            <ChevronRight className="w-4 h-4 mx-2 shrink-0" aria-hidden="true" />
            <Link
              to="/products"
              className="min-h-[44px] inline-flex items-center hover:text-[#FFAB5E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
            >
              Products
            </Link>
            <ChevronRight className="w-4 h-4 mx-2 shrink-0" aria-hidden="true" />
            <span className="text-[#FFAB5E] min-h-[44px] inline-flex items-center">{currentCategory.label}</span>
          </motion.nav>
        </div>
      </section>

      {/* Main Content */}
      <section className="container-custom py-8 md:py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Grid Content */}
          <div className="w-full lg:flex-1 min-w-0 order-1">
            {categoryIntro && (
              <p className="text-brand-gray text-base leading-relaxed mb-6">{categoryIntro}</p>
            )}

            {displayedProducts.length === 0 ? (
              <div className="bg-white border border-gray-200/80 rounded-xl p-6 sm:p-10 text-center shadow-sm lg:h-full flex flex-col items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-brand-light mx-auto mb-4 flex items-center justify-center text-brand-navy">
                  <Package className="w-7 h-7" aria-hidden="true" />
                </div>
                <h2 className="text-xl font-heading font-bold text-brand-navy mb-3">{currentCategory.label}</h2>
                <p className="text-brand-gray mb-6 max-w-md mx-auto text-base leading-relaxed">
                  We supply and manufacture this range on request. Tell us what you need and we will send you options
                  and a quote.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link to="/contact" className="btn-primary w-full sm:w-auto">
                    Request a Quote
                  </Link>
                  <a
                    href={whatsappLink(`Hi, I want to know about ${currentCategory.label} from PSR Equipment.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary w-full sm:w-auto"
                  >
                    WhatsApp Us
                  </a>
                </div>
              </div>
            ) : productGroups ? (
              <div className="space-y-10">
                {productGroups.map(([groupName, groupItems]) => (
                  <div key={groupName}>
                    <h2 className="text-xl font-heading font-bold text-brand-navy mb-4 pb-2 border-b border-gray-200">
                      {groupName}
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
                      {groupItems.map((product, idx) => renderProductCard(product, category, idx))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
                {displayedProducts.map((product, idx) => renderProductCard(product, category, idx))}
              </div>
            )}

            {displayedProducts.length > 0 && (
              <div className="mt-8 sm:mt-10 bg-white border border-gray-200/80 rounded-xl p-6 md:p-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 shadow-sm">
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
          <aside className="w-full lg:w-72 xl:w-80 lg:shrink-0 order-2 space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200/80 overflow-hidden lg:sticky lg:top-24">
              <h3 className="bg-brand-navy text-white px-6 py-4 font-heading font-bold uppercase tracking-wider text-sm">
                Product Categories
              </h3>
              <ul className="divide-y divide-gray-100">
                {categories.map((cat) => {
                  const isActive = location.pathname === cat.href;
                  return (
                    <li key={cat.href}>
                      <Link
                        to={cat.href}
                        className={`min-h-[44px] flex items-center px-6 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-orange ${isActive
                            ? 'text-brand-orangeText bg-brand-orange/5 border-l-4 border-brand-orange font-semibold'
                            : 'text-gray-700 hover:text-brand-orangeText hover:bg-gray-50 border-l-4 border-transparent'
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
