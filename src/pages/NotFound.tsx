import { Link } from 'react-router-dom';
import { Settings } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center pt-24 pb-12 px-4">
      <div className="container-custom text-center">
        <Settings className="w-16 h-16 sm:w-20 sm:h-20 text-brand-orange mx-auto mb-6 animate-spin-slow" />
        <h1 className="text-4xl sm:text-5xl font-heading font-bold text-brand-navy mb-4">404</h1>
        <h2 className="text-2xl font-bold text-brand-navy mb-4">Page Not Found</h2>
        <p className="text-brand-gray text-base mb-8">The requested page does not exist or has been moved.</p>
        <Link to="/" className="btn-primary w-full sm:w-auto">
          Return Home
        </Link>
      </div>
    </div>
  );
}
