import { Factory, Building, ChefHat, PlusSquare, GraduationCap, Briefcase } from 'lucide-react';

export default function Industries() {
  return (
    <div className="pt-24 pb-16">
      <div className="bg-brand-navy text-brand-white pt-12 pb-16 md:pt-20 md:pb-24 angled-bottom mb-10 md:mb-16">
        <div className="container-custom text-center">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-heading font-bold mb-4 md:mb-6">Industries We Serve</h1>
          <p className="text-base sm:text-lg text-brand-white/80 max-w-2xl mx-auto">
            Commercial kitchen equipment and planning for every kind of food business.
          </p>
        </div>
      </div>
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {[
            { icon: Building, name: "Hotels", desc: "Durable, well-planned kitchens for banquets, restaurants and room service, built around your chefs' needs." },
            { icon: ChefHat, name: "Restaurants", desc: "Complete equipment lists and layouts so every station of your restaurant kitchen is covered." },
            { icon: PlusSquare, name: "Hospitals", desc: "Kitchen equipment for government and private hospitals, built for hygiene and continuous operation." },
            { icon: GraduationCap, name: "Educational Institutions", desc: "High-volume kitchens for schools, colleges and hostels serving varied menus at scale." },
            { icon: Factory, name: "Industrial Canteens", desc: "Serving counters and cooking lines designed for fast service during peak hours." },
            { icon: Briefcase, name: "Other Businesses", desc: "Caterers, clubs, malls and food courts: tell us your requirement and we will build to match." }
          ].map((ind, i) => (
            <div key={i} className="flex gap-4 sm:gap-6 items-start">
              <div className="w-14 h-14 sm:w-16 sm:h-16 shrink-0 bg-brand-light rounded-lg flex items-center justify-center text-brand-orange">
                <ind.icon className="w-7 h-7 sm:w-8 sm:h-8" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-heading font-bold text-brand-navy mb-2 sm:mb-3">{ind.name}</h3>
                <p className="text-brand-gray text-base leading-relaxed">{ind.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
