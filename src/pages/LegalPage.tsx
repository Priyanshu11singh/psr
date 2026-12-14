import type { ReactNode } from 'react';

export default function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <div className="pt-24 pb-16">
      <div className="bg-brand-navy text-brand-white py-12 md:py-16 mb-8 md:mb-12">
        <div className="container-custom text-center">
          <h1 className="text-3xl md:text-5xl font-heading font-bold">{title}</h1>
          <p className="text-brand-white/75 mt-3 text-sm">Last updated: {updated}</p>
        </div>
      </div>
      <div className="container-custom max-w-3xl space-y-4 text-base text-brand-gray leading-relaxed [&_h2]:text-xl [&_h2]:font-heading [&_h2]:font-bold [&_h2]:text-brand-navy [&_h2]:mt-8 [&_ul]:list-disc [&_ul]:pl-6 [&_a]:text-brand-orangeText [&_a]:underline [&_a]:break-all">
        {children}
      </div>
    </div>
  );
}

