import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { 
  ArrowRight, Zap, Settings, Factory, Cog, Building, ChefHat, PlusSquare, GraduationCap, Briefcase, Snowflake, Store, Wind, Layers, UtensilsCrossed
} from 'lucide-react';
import Hero from '../components/Hero';
import WhyChooseUs from '../components/WhyChooseUs';
import centralParkLogo from '../assets/logo/central-park.webp';
import esicLogo from '../assets/logo/esic.webp';
import fortisLogo from '../assets/logo/fortis.webp';
import jaypeeLogo from '../assets/logo/jaypee.webp';
import nandosLogo from '../assets/logo/nandos.webp';

const clientLogos = [
  { name: 'Central Park', src: centralParkLogo },
  { name: 'ESIC', src: esicLogo },
  { name: 'Fortis', src: fortisLogo },
  { name: 'Jaypee', src: jaypeeLogo },
  { name: 'Nandos', src: nandosLogo }
];

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export default function Home() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div>
      {/* 1. HERO SECTION */}
      <Hero />

      {/* 2. TRUST BAR */}
      <section className="py-16 border-b border-brand-gray/10 bg-white relative overflow-hidden">
        {/* Subtle background element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="container-custom relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-sm font-bold text-brand-orangeText uppercase tracking-widest mb-2">Our Esteemed Clients</p>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-brand-navy">Trusted by Industry Leaders Worldwide</h2>
          </motion.div>
        </div>

        {/* Marquee Container */}
        <div className="relative flex overflow-hidden w-full group">
          {/* Gradient Edges for smooth fade in/out */}
          <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

          <motion.div
            className="flex flex-nowrap items-center gap-8 sm:gap-10 md:gap-20 w-max pl-6 sm:pl-10 md:pl-20"
            animate={prefersReducedMotion ? undefined : { x: ["0%", "-50%"] }}
            transition={
              prefersReducedMotion
                ? undefined
                : {
                    repeat: Infinity,
                    ease: "linear",
                    duration: 25,
                  }
            }
          >
            {/* We duplicate the logos array 4 times to ensure seamless infinite scroll even on wide screens */}
            {[...clientLogos, ...clientLogos, ...clientLogos, ...clientLogos].map((logo, i) => (
              <div 
                key={i} 
                className="flex-shrink-0 w-28 sm:w-32 md:w-44 h-20 sm:h-24 flex items-center justify-center group/logo bg-white rounded-xl p-3 sm:p-4 hover:shadow-xl hover:shadow-brand-orange/10 border border-transparent hover:border-brand-gray/10 transition-all duration-300"
              >
                <img 
                  src={logo.src} 
                  alt={logo.name} 
                  className="max-w-full max-h-full object-contain grayscale opacity-60 group-hover/logo:grayscale-0 group-hover/logo:opacity-100 transition-all duration-500 group-hover/logo:scale-110" 
                  loading="lazy" 
                  decoding="async"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 3. ABOUT PREVIEW */}
      <section className="section-padding bg-brand-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-heading font-bold text-brand-navy mb-6">
                Kitchens built to work as hard as you do.
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-brand-gray/80 text-base sm:text-lg mb-6 leading-relaxed">
                PSR Equipment is a manufacturer and supplier of commercial kitchen equipment. We design, build and install durable, customized kitchens for hotels, restaurants, hospitals, institutions and canteens.
              </motion.p>
              <motion.div variants={fadeInUp}>
                <Link to="/about" className="min-h-[44px] inline-flex items-center gap-2 font-semibold text-brand-orangeText hover:text-brand-navy transition-colors">
                  Learn more about PSR <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </motion.div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {[
                { number: "Custom", label: "Built To Your Space" },
                { number: "End-to-End", label: "Design To Installation" },
                { number: "Hospitals & Hotels", label: "Trusted By" },
                { number: "AMC", label: "After-Sales Support" },
              ].map((stat, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-brand-light p-6 sm:p-8 rounded-lg border border-brand-gray/10 text-center"
                >
                  <div className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-brand-navy mb-2 break-words">{stat.number}</div>
                  <div className="text-sm font-semibold tracking-wide text-brand-gray uppercase">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. PRODUCT CATEGORIES */}
      <section className="bg-brand-light angled-both relative z-10 pt-16 pb-20 md:pt-28 md:pb-32">
        <div className="container-custom">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-navy mb-4">What We Make</h2>
            <p className="text-brand-gray text-base sm:text-lg max-w-2xl mx-auto">Explore our range of commercial kitchen equipment, built for daily heavy use.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Cog, title: "Cooking Equipment", desc: "Burner ranges, Chinese ranges, fryers, griddles and more.", href: "/products/cooking" },
              { icon: Snowflake, title: "Refrigeration Equipment", desc: "Vertical chillers, freezers, under-counter units and cold rooms.", href: "/products/refrigeration" },
              { icon: Store, title: "Display Cabinets", desc: "Hot and cold display cabinets, salad studios and live counters.", href: "/products/display-cabinets" },
              { icon: Layers, title: "Table & Sinks", desc: "Stainless steel work tables, sinks, counters and storage.", href: "/products/table-sinks" },
              { icon: UtensilsCrossed, title: "Preparation Equipment", desc: "Grinders, peelers, mixers, slicers and vegetable cutters.", href: "/products/preparation" },
              { icon: Wind, title: "Exhaust Equipment", desc: "Wall-mounted and island exhaust hoods and blower units.", href: "/products/exhaust" },
              { icon: Factory, title: "Trolleys & Racks", desc: "Service trolleys, dish racks, pot racks and storage racks.", href: "/products/trolley-racks" },
              { icon: Settings, title: "Island Kitchens", desc: "Island suites planned around your service flow.", href: "/products/island-kitchen" },
              { icon: Zap, title: "Kitchen Services", desc: "Layout design, LPG pipelines, exhaust ducting and AMC.", href: "/services" },
            ].map((cat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.08 }}
                className="h-full"
              >
              <Link to={cat.href} className="card p-6 sm:p-8 group flex flex-col h-full bg-brand-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2">
                <div className="w-14 h-14 bg-brand-light rounded-lg flex items-center justify-center mb-6 group-hover:bg-brand-orange group-hover:text-brand-white transition-colors duration-300">
                  <cat.icon className="w-7 h-7 text-brand-navy group-hover:text-brand-white transition-colors" />
                </div>
                <h3 className="text-xl font-heading font-bold text-brand-navy mb-3">{cat.title}</h3>
                <p className="text-brand-gray/80 text-base mb-6">{cat.desc}</p>
                <span className="mt-auto text-sm font-semibold text-brand-orangeText flex items-center gap-1 group-hover:gap-2 transition-all">
                  View Category <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <WhyChooseUs />

      {/* 7. INDUSTRIES SERVED - 2026 NEXT-GEN DESIGN */}
      <section className="relative section-padding bg-[#051124] overflow-hidden text-center z-10">
        {/* Animated Background Glows */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#F58220]/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#0B4DA2]/20 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="container-custom relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 md:mb-20"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-white mb-4 sm:mb-6">
              Industries We Serve
            </h2>
            <p className="text-blue-200/75 text-base sm:text-lg max-w-2xl mx-auto font-medium">
              Equipment and kitchen planning tailored to the demands of each sector.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 text-left">
            {[
              { 
                title: "Hotels",
                icon: Building,
                desc: "Chefs are delighted to work with advanced & durable equipment. PSR Equipment has taken this challenge to provide a wide range of equipment that is precisely manufactured keeping in mind every need in a commercial kitchen setup."
              },
              {
                title: "Restaurants",
                icon: ChefHat,
                desc: "Our team of experts created a list of essential restaurant equipment, so you can be sure that all of your bases are covered when planning your kitchen with us."
              },
              {
                title: "Hospitals",
                icon: PlusSquare,
                desc: "PSR Equipment has proved its excellence as the manufacturer of kitchen equipment for both Government & Private Hospitals all over the country. PSR offers a full range of commercial kitchen equipment for the healthcare industry."
              },
              {
                title: "Educational Institutions",
                icon: GraduationCap,
                desc: "Schools, colleges and universities serve many tastes at large scale. We plan and equip high-volume kitchens that handle varied menus efficiently."
              },
              {
                title: "Industrial Canteens",
                icon: Factory,
                desc: "From staff canteens to food courts, we build serving counters and cooking lines designed for fast, smooth service during peak hours."
              },
              {
                title: "Other Industries",
                icon: Briefcase,
                desc: "Caterers, clubs, malls and other food businesses — tell us your requirement and we will build a kitchen to match."
              }
            ].map((ind, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.08, duration: 0.5, ease: "easeOut" }}
                className="group relative p-6 sm:p-8 md:p-10 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-md overflow-hidden hover:bg-white/[0.04] hover:border-white/10 transition-all duration-500 cursor-default"
              >
                {/* Glow effect on hover */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#0B4DA2]/30 to-[#F58220]/20 blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
                
                <div className="relative z-10">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center mb-6 sm:mb-8 border border-white/10 group-hover:border-[#F58220]/30 group-hover:scale-110 transition-all duration-500 shadow-[0_0_20px_rgba(11,77,162,0.1)] group-hover:shadow-[0_0_30px_rgba(245,130,32,0.2)]">
                    <ind.icon className="w-7 h-7 sm:w-8 sm:h-8 text-blue-300 group-hover:text-[#F58220] transition-colors duration-500" strokeWidth={1.5} />
                  </div>
                  
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-white mb-3 sm:mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-blue-200 transition-all duration-500">
                    {ind.title}
                  </h3>
                  
                  <p className="text-blue-200/75 text-base leading-relaxed group-hover:text-blue-200/95 transition-colors duration-500">
                    {ind.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CTA BANNER */}
      <section className="py-16 md:py-24 bg-brand-orange text-brand-navy relative overflow-hidden">
        <motion.div 
          className="absolute -left-20 -bottom-20 w-64 h-64 border-[30px] border-brand-navy/10 rounded-full pointer-events-none"
          animate={prefersReducedMotion ? undefined : { rotate: -360 }}
          transition={prefersReducedMotion ? undefined : { repeat: Infinity, duration: 20, ease: "linear" }}
        />
        <div className="container-custom relative z-10 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-6">Planning a new kitchen or upgrading yours?</h2>
          <p className="text-brand-navy/85 text-base sm:text-lg mb-8 sm:mb-10 max-w-2xl mx-auto font-medium">
            Talk to our team for a quote, a layout suggestion, or a service visit.
          </p>
          <Link to="/contact" className="btn-primary w-full sm:w-auto bg-brand-navy text-brand-white hover:bg-brand-dark shadow-xl hover:shadow-2xl">
            Get a Free Quote
          </Link>
        </div>
      </section>
    </div>
  );
}
