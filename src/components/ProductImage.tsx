import { useState } from 'react';
import {
  Layers,
  Package,
  Snowflake,
  Store,
  UtensilsCrossed,
  Wind,
  type LucideIcon,
} from 'lucide-react';

const placeholderIcons: Record<string, LucideIcon> = {
  refrigeration: Snowflake,
  'display-cabinets': Store,
  exhaust: Wind,
  'table-sinks': Layers,
  preparation: UtensilsCrossed,
};

interface ProductImageProps {
  src?: string;
  alt: string;
  category?: string;
  eager?: boolean;
  size?: 'card' | 'detail';
  className?: string;
}

export default function ProductImage({
  src,
  alt,
  category,
  eager = false,
  size = 'card',
  className = '',
}: ProductImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);
  const PlaceholderIcon = placeholderIcons[category ?? ''] ?? Package;

  if (!src || errored) {
    return (
      <div className="w-full h-full rounded-lg bg-gray-100 flex flex-col items-center justify-center gap-2 p-4 text-center">
        <PlaceholderIcon
          className={
            size === 'detail'
              ? 'w-16 h-16 text-brand-navy/40'
              : 'w-10 h-10 text-brand-navy/40 group-hover:text-brand-orange transition-colors'
          }
          strokeWidth={1.5}
          aria-hidden="true"
        />
        <span className={size === 'detail' ? 'text-sm font-medium text-brand-gray' : 'text-xs font-medium text-brand-gray'}>
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {!loaded && (
        <div
          className="absolute inset-0 rounded-lg bg-gray-100 animate-pulse motion-reduce:animate-none"
          aria-hidden="true"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setErrored(true)}
        className={`w-full h-full object-contain transition-opacity duration-300 motion-reduce:transition-none ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  );
}

