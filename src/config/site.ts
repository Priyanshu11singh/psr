// Single source of truth for business details.
// Update here and every page (footer, navbar, contact, WhatsApp link) updates.

export const site = {
  name: 'PSR Equipment',
  tagline: 'Better Kitchen… Better Business…',
  description:
    'PSR Equipment is a manufacturer and supplier of commercial kitchen equipment, providing durable, reliable, and customized solutions for hotels, restaurants, hospitals, institutions, and canteens.',
  phoneDisplay: '+91 88609 11878',
  phoneTel: '+918860911878',
  whatsappNumber: '918860911878', // country code + number, no + or spaces
  email: 'psrequipments@gmail.com',
  addressLines: ['PLOT No. 22, Near Nangla Gujran, Sohna Road,', 'Faridabad – 121004, Haryana, India'],
  // TODO(owner): paste the Google Maps "Share > Embed a map" URL for the real location.
  mapEmbedUrl: '',
  // TODO(owner): confirm working hours with the client, then uncomment.
  // hours: 'Mon–Sat, 9:00 AM – 6:00 PM',
  // Web3Forms endpoint (override with VITE_FORM_ENDPOINT in Vercel if needed)
  formEndpoint: (import.meta.env.VITE_FORM_ENDPOINT as string | undefined) || 'https://api.web3forms.com/submit',
  // TODO(owner): set VITE_SITE_URL in Vercel and replace the placeholder domain in public/robots.txt and public/sitemap.xml.
  siteUrl: ((import.meta.env.VITE_SITE_URL as string | undefined) ?? '').replace(/\/+$/, ''),
} as const;

export const whatsappLink = (message = 'Hi, I want to know more about your commercial kitchen equipment.') =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

