import LegalPage from './LegalPage';
import { site } from '../config/site';

// TODO(owner): have this reviewed by the client / a legal advisor before launch.
export default function Terms() {
  return (
    <LegalPage title="Terms & Conditions" updated="December 2026">
      <p>By using this website you agree to the following terms.</p>
      <h2>Information on this site</h2>
      <p>Product images and descriptions are for general information. Specifications, sizes and designs may change or be customized, and are confirmed only in a written quotation.</p>
      <h2>Quotations and orders</h2>
      <p>Prices, delivery times and terms are confirmed in a written quotation or order confirmation from {site.name}. Enquiries through this website do not form a binding order.</p>
      <h2>Intellectual property</h2>
      <p>The content, logos and images on this website belong to {site.name} or are used with permission, and may not be copied without our consent.</p>
      <h2>Liability</h2>
      <p>We try to keep this website accurate and available, but we do not guarantee that it is free of errors or interruptions.</p>
      <h2>Contact</h2>
      <p>For questions, email <a href={`mailto:${site.email}`}>{site.email}</a> or call {site.phoneDisplay}.</p>
    </LegalPage>
  );
}

