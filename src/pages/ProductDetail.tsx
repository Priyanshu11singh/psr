import { useParams, Link } from 'react-router-dom';
import { Layers, Package, Snowflake, Store, UtensilsCrossed, Wind, type LucideIcon } from 'lucide-react';
import { findProduct } from '../data/catalog';
import { whatsappLink } from '../config/site';
import NotFound from './NotFound';

const placeholderIcons: Record<string, LucideIcon> = {
  refrigeration: Snowflake,
  'display-cabinets': Store,
  exhaust: Wind,
  'table-sinks': Layers,
  preparation: UtensilsCrossed,
};

export default function ProductDetail() {
  const { category, slug } = useParams();
  const product = findProduct(category, slug);

  if (!product) return <NotFound />;

  const PlaceholderIcon = placeholderIcons[category ?? ''] ?? Package;

  return (
    <div className="pt-24 pb-16">
      <div className="container-custom pt-4 sm:pt-8">
        <Link to={`/products/${category}`} className="min-h-[44px] inline-flex items-center text-sm text-brand-orange font-semibold hover:underline mb-4 sm:mb-6">
          &larr; Back to {category?.replace(/-/g, ' ')}
        </Link>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          <div className="bg-white aspect-square rounded-xl flex items-center justify-center border border-gray-100 shadow-sm overflow-hidden p-4 sm:p-6">
            {product.image ? (
              <img src={product.image} alt={product.name} decoding="async" className="w-full h-full object-contain" />
            ) : (
              <div className="w-full h-full rounded-lg bg-gray-100 flex flex-col items-center justify-center gap-3 p-6 text-center">
                <PlaceholderIcon className="w-16 h-16 text-brand-navy/40" strokeWidth={1.5} aria-hidden="true" />
                <span className="text-sm font-medium text-brand-gray">{product.name}</span>
              </div>
            )}
          </div>
          <div>
            {product.itemCode && (
              <span className="inline-block mb-3 px-3 py-1 rounded-full bg-brand-light text-brand-navy text-xs font-semibold tracking-wide uppercase">
                Item Code: {product.itemCode}
              </span>
            )}
            <h1 className="text-3xl md:text-5xl font-heading font-bold text-brand-navy mb-4">{product.name}</h1>
            {/* TODO(owner): add per-product description and specifications (size, material, fuel type) in src/data/catalog.ts, then render them here. */}
            <p className="text-brand-gray text-lg mb-6 leading-relaxed">
              {product.description ??
                `Commercial-grade ${product.name.toLowerCase()} from PSR Equipment, built for daily heavy use in professional kitchens. Sizes and configurations can be customized to suit your kitchen.`}
            </p>
            {product.specs && product.specs.length > 0 && (
              <div className="mb-8 border border-gray-200 rounded-lg overflow-hidden bg-white">
                <h2 className="bg-brand-navy text-white px-4 py-2.5 text-sm font-heading font-bold uppercase tracking-wider">
                  Specifications
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <tbody className="divide-y divide-gray-100">
                      {product.specs.map((spec) => (
                        <tr key={spec.label}>
                          <th scope="row" className="px-4 py-3 font-medium text-brand-navy whitespace-nowrap bg-gray-50/60 w-1/3">
                            {spec.label}
                          </th>
                          <td className="px-4 py-3 text-brand-gray">{spec.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
            {product.features && product.features.length > 0 && (
              <div className="mb-8">
                <h2 className="text-lg font-heading font-bold text-brand-navy mb-3">Product Features</h2>
                <ul className="list-disc pl-5 space-y-1.5 text-brand-gray">
                  {product.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
            )}
            <ul className="space-y-2 mb-8 text-brand-gray">
              <li>• Manufactured for commercial kitchens</li>
              <li>• Custom sizes and configurations available</li>
              <li>• Installation and after-sales support</li>
            </ul>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/contact" className="btn-primary w-full sm:w-auto justify-center">Request a Quote</Link>
              <a
                href={whatsappLink(`Hi, I'm interested in the ${product.name}. Please share details and price.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full sm:w-auto justify-center bg-brand-navy"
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
