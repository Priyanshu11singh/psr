import { Link } from 'react-router-dom';

export default function Services() {
  return (
    <div className="pt-24 pb-16">
      <div className="bg-brand-navy text-brand-white pt-12 pb-16 md:pt-20 md:pb-24 angled-bottom mb-10 md:mb-16">
        <div className="container-custom text-center">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-heading font-bold mb-4 md:mb-6">Services & Maintenance</h1>
          <p className="text-base sm:text-lg text-brand-white/80 max-w-2xl mx-auto">
            Planning, installation and ongoing support for your commercial kitchen.
          </p>
        </div>
      </div>
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {[
            { title: "Commercial Kitchen Consulting", desc: "Expert guidance on kitchen planning, equipment selection and workflow.", link: "/services/consultancy" },
            { title: "Layout Designing & Kitchen Solutions", desc: "Efficient kitchen layouts that improve workflow, safety and space use.", link: "/services/layout-design" },
            { title: "L.P.G Pipeline Designing & Installation", desc: "Ensuring a standardized and perfectly safe L.P.G pipeline network in the Kitchen.", link: "/services/lpg-pipeline" },
            { title: "Exhaust System Ducting", desc: "Modern exhaust hoods with suppression systems to ensure a healthy working atmosphere.", link: "/services/exhaust-ducting" },
            { title: "Fresh Air Supply System", desc: "Providing comfortable, energy-efficient, and safe indoor environments with advanced replacement air.", link: "/services/fresh-air" },
            { title: "AMC (Annual Maintenance Contract)", desc: "Scheduled service plans and complete freedom from worries related to your product.", link: "/services/amc" },
            { title: "Installation & Commissioning", desc: "On-site installation and testing so your new equipment is ready to use from day one." },
            { title: "Custom Fabrication", desc: "Equipment made to your size and specification, or modified to fit your kitchen." }
          ].map((srv, i) => {
            return srv.link ? (
              <Link to={srv.link} key={i} className="card p-6 sm:p-8 group block hover:-translate-y-1 transition-transform">
                <h3 className="text-xl font-heading font-bold text-brand-navy mb-3 group-hover:text-brand-orange transition-colors">{srv.title}</h3>
                <p className="text-brand-gray text-base leading-relaxed">{srv.desc}</p>
              </Link>
            ) : (
              <div key={i} className="card p-6 sm:p-8">
                <h3 className="text-xl font-heading font-bold text-brand-navy mb-3">{srv.title}</h3>
                <p className="text-brand-gray text-base leading-relaxed">{srv.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
