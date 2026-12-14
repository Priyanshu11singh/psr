import LegalPage from './LegalPage';
import { site } from '../config/site';

// TODO(owner): have this reviewed by the client / a legal advisor before launch.
export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" updated="December 2026">
      <p>{site.name} ("we", "us") respects your privacy. This policy explains what information we collect through this website and how we use it.</p>
      <h2>Information we collect</h2>
      <ul>
        <li>Details you submit through our contact form: name, phone number, email address, company name and message.</li>
        <li>Details you share when you contact us by phone, email or WhatsApp.</li>
        <li>Basic technical information (such as browser type and pages visited) if analytics are enabled on this site.</li>
      </ul>
      <h2>How we use it</h2>
      <p>We use your information only to respond to your enquiry, prepare quotations, provide service and support, and improve our website. We do not sell your personal information.</p>
      <h2>Sharing</h2>
      <p>We share information only with service providers that help us run the website and handle enquiries (for example, our form and email provider), or when required by law.</p>
      <h2>Retention and your choices</h2>
      <p>We keep enquiry details only as long as needed for the purpose above. You can ask us to access, correct or delete your information at any time.</p>
      <h2>Contact</h2>
      <p>Questions about this policy: <a href={`mailto:${site.email}`}>{site.email}</a> or {site.phoneDisplay}.</p>
    </LegalPage>
  );
}

