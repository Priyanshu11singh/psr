import { Link } from 'react-router-dom';
import { Settings } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center pt-28 pb-16 px-4 bg-gray-50">
      <div className="max-w-lg w-full mx-auto bg-white rounded-2xl border border-gray-200/80 shadow-sm p-8 sm:p-10 text-center">
        <div className="w-16 h-16 rounded-full bg-brand-light mx-auto mb-6 flex items-center justify-center">
          <Settings className="w-9 h-9 text-brand-orange animate-[spin_8s_linear_infinite] motion-reduce:animate-none" aria-hidden="true" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-heading font-bold text-brand-navy mb-3">404</h1>
        <h2 className="text-xl sm:text-2xl font-heading font-bold text-brand-navy mb-3">Page Not Found</h2>
        <p className="text-brand-gray text-base mb-8 leading-relaxed">
          The requested page does not exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/" className="btn-primary w-full sm:w-auto">
            Return Home
          </Link>
          <Link to="/products" className="btn-secondary w-full sm:w-auto">
            View Products
          </Link>
        </div>
      </div>
    </div>
  );
}
