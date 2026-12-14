import { Link } from 'react-router-dom';
import { categories } from '../data/catalog';

export default function Products() {
  return (
    <div className="pt-24 pb-16">
      <div className="bg-brand-navy text-brand-white py-20 angled-bottom mb-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">Our Products</h1>
          <p className="text-lg text-brand-white/80 max-w-2xl mx-auto">
            Commercial kitchen equipment, manufactured and supplied for hotels, restaurants, hospitals and canteens.
          </p>
        </div>
      </div>
      <div className="container-custom">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((c) => (
            <Link key={c.href} to={c.href} className="card p-8 group block hover:-translate-y-1 transition-transform">
              <h2 className="text-xl font-heading font-bold text-brand-navy mb-3 group-hover:text-brand-orange transition-colors">{c.label}</h2>
              <span className="text-sm font-semibold text-brand-orange">View range &rarr;</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
