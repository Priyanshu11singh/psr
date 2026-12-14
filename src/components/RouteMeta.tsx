import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { categories, findProduct } from '../data/catalog';
import { site } from '../config/site';

interface PageMetaInfo {
  title: string;
  description: string;
  noindex?: boolean;
}

const staticRouteMeta: Record<string, PageMetaInfo> = {
  '/': {
    title: 'PSR Equipment | Commercial Kitchen Equipment Manufacturer & Supplier',
    description:
      'PSR Equipment manufactures and supplies durable, customized commercial kitchen equipment for hotels, restaurants, hospitals and canteens. Layout design, LPG pipeline, exhaust ducting and AMC.',
  },
  '/about': {
    title: 'About Us | PSR Equipment',
    description:
      'Learn about PSR Equipment, a manufacturer and supplier of durable, customized commercial kitchen equipment and complete kitchen services.',
  },
  '/products': {
    title: 'Commercial Kitchen Products | PSR Equipment',
    description:
      'Browse commercial kitchen equipment categories from PSR Equipment including cooking, refrigeration, display cabinets, tables & sinks, preparation, exhaust and trolleys.',
  },
  '/services': {
    title: 'Services & Maintenance | PSR Equipment',
    description:
      'Commercial kitchen consultancy, layout designing, LPG pipeline installation, exhaust ducting, fresh air supply systems, and annual maintenance contracts (AMC).',
  },
  '/services/consultancy': {
    title: 'Commercial Kitchen Consultancy | PSR Equipment',
    description:
      'Commercial kitchen planning and consulting services for efficient spatial workflow, equipment selection, and turnkey kitchen execution.',
  },
  '/services/layout-design': {
    title: 'Layout Designing & Kitchen Solutions | PSR Equipment',
    description:
      'Custom commercial kitchen layout designing for optimal workflow, space utilization, and smooth kitchen operations.',
  },
  '/services/lpg-pipeline': {
    title: 'L.P.G Pipeline Designing & Installation | PSR Equipment',
    description:
      'Standardized commercial kitchen LPG pipeline design and installation with peak-load estimation, CAD layout, and safety fittings.',
  },
  '/services/exhaust-ducting': {
    title: 'Exhaust System Ducting | PSR Equipment',
    description:
      'Commercial kitchen exhaust hoods and ducting systems designed to remove smoke and maintain a safe, clean kitchen environment.',
  },
  '/services/fresh-air': {
    title: 'Fresh Air Supply System | PSR Equipment',
    description:
      'Commercial kitchen fresh air replacement and ventilation systems for balanced airflow, thermal comfort, and contaminant removal.',
  },
  '/services/amc': {
    title: 'Annual Maintenance Contract (AMC) | PSR Equipment',
    description:
      'Scheduled commercial kitchen equipment maintenance visits and genuine spares support under the PSR Equipment AMC program.',
  },
  '/industries': {
    title: 'Industries We Serve | PSR Equipment',
    description:
      'Commercial kitchen equipment and planning for hotels, restaurants, hospitals, educational institutions, industrial canteens, and food businesses.',
  },
  '/contact': {
    title: 'Contact Us | PSR Equipment',
    description:
      'Contact PSR Equipment for commercial kitchen equipment quotations, custom sizing, layout planning, or service visits.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | PSR Equipment',
    description: 'Privacy policy explaining how PSR Equipment handles enquiry and contact information.',
  },
  '/terms': {
    title: 'Terms & Conditions | PSR Equipment',
    description: 'Terms and conditions for using the PSR Equipment website and requesting quotations.',
  },
};

function resolveMeta(pathname: string): PageMetaInfo {
  const cleanPath = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';
  if (staticRouteMeta[cleanPath]) return staticRouteMeta[cleanPath];

  const productMatch = cleanPath.match(/^\/products\/([^/]+)\/([^/]+)$/);
  if (productMatch) {
    const [, category, slug] = productMatch;
    const cat = categories.find((c) => c.href === `/products/${category}`);
    const product = findProduct(category, slug);
    if (cat && product) {
      return {
        title: `${product.name} | ${cat.label} | PSR Equipment`,
        description:
          product.description ??
          `Commercial-grade ${product.name} in ${cat.label} from PSR Equipment, available in custom sizes and configurations for professional kitchens.`,
      };
    }
  }

  const categoryMatch = cleanPath.match(/^\/products\/([^/]+)$/);
  if (categoryMatch) {
    const [, category] = categoryMatch;
    const cat = categories.find((c) => c.href === `/products/${category}`);
    if (cat) {
      return {
        title: `${cat.label} | PSR Equipment`,
        description: `Explore commercial ${cat.label.toLowerCase()} manufactured and supplied by PSR Equipment for hotels, restaurants, hospitals, and canteens.`,
      };
    }
  }

  return {
    title: 'Page Not Found | PSR Equipment',
    description: 'The requested page on PSR Equipment could not be found.',
    noindex: true,
  };
}

function setMetaTag(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

export default function RouteMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = resolveMeta(pathname);
    const origin = site.siteUrl || window.location.origin;
    const cleanPath = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';
    const canonicalUrl = `${origin}${cleanPath}`;

    document.title = meta.title;
    setMetaTag('name', 'description', meta.description);
    setMetaTag('property', 'og:title', meta.title);
    setMetaTag('property', 'og:description', meta.description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:image', `${origin}/psr-favicon.png`);
    setMetaTag('name', 'robots', meta.noindex ? 'noindex, nofollow' : 'index, follow');

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [pathname]);

  return null;
}

