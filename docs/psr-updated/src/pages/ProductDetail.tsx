import { useParams, Link } from 'react-router-dom';
import { findProduct } from '../data/catalog';
import { whatsappLink } from '../config/site';
import NotFound from './NotFound';

export default function ProductDetail() {
  const { category, slug } = useParams();
  const product = findProduct(category, slug);

  if (!product) return <NotFound />;

  return (
    <div className="pt-24 pb-16">
      <div className="container-custom pt-8">
        <Link to={`/products/${category}`} className="text-sm text-brand-orange font-semibold hover:underline mb-8 inline-block">
          &larr; Back to {category?.replace(/-/g, ' ')}
        </Link>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="bg-white aspect-square rounded-xl flex items-center justify-center border border-gray-100 shadow-sm overflow-hidden p-6">
            <img src={product.image} alt={product.name} className="w-full h-full object-contain" />
          </div>
          <div>
            <h1 className="text-3xl md:text-5xl font-heading font-bold text-brand-navy mb-4">{product.name}</h1>
            {/* TODO(owner): add per-product description and specifications (size, material, fuel type) in src/data/catalog.ts, then render them here. */}
            <p className="text-brand-gray text-lg mb-6 leading-relaxed">
              Commercial-grade {product.name.toLowerCase()} from PSR Equipment, built for daily heavy use in professional kitchens.
              Sizes and configurations can be customized to suit your kitchen.
            </p>
            <ul className="space-y-2 mb-8 text-brand-gray">
              <li>• Manufactured for commercial kitchens</li>
              <li>• Custom sizes and configurations available</li>
              <li>• Installation and after-sales support</li>
            </ul>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/contact" className="btn-primary">Request a Quote</Link>
              <a
                href={whatsappLink(`Hi, I'm interested in the ${product.name}. Please share details and price.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary bg-brand-navy"
              >
                Enquire on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
