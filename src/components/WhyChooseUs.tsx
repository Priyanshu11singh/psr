import { motion } from 'framer-motion';
import { Target, Clock, Users, ClipboardCheck, Eye, Cpu, type LucideIcon } from 'lucide-react';
import whyImage from '../assets/images/why.webp';

type Reason = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const reasons: Reason[] = [
  {
    title: "Built to last in daily use",
    description:
      "Commercial kitchens run for long hours. Our equipment is made from sturdy, kitchen-grade materials and built to handle that routine.",
    icon: Target,
  },
  {
    title: "Custom-made for your kitchen",
    description:
      "Every kitchen is different. We manufacture to your menu, space and workflow instead of forcing a standard model.",
    icon: Cpu,
  },
  {
    title: "Planning, supply and installation",
    description:
      "Layout design, LPG pipeline, exhaust ducting and fresh-air systems from one team, so nothing falls between suppliers.",
    icon: ClipboardCheck,
  },
  {
    title: "One point of contact",
    description:
      "A single contact for your enquiry, quotation and installation, so you always know who to call.",
    icon: Users,
  },
  {
    title: "After-sales support & AMC",
    description:
      "Scheduled service plans and prompt support keep your kitchen running without worries.",
    icon: Clock,
  },
  {
    title: "Trusted by leading names",
    description:
      "We have supplied kitchens for hospitals, hotels and restaurant brands across India.",
    icon: Eye,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2">
        {/* Left: image panel with integrated heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[280px] sm:h-[380px] lg:sticky lg:top-24 lg:self-start lg:h-[620px] overflow-hidden"
        >
          <img
            src={whyImage}
            alt="Commercial kitchen exhaust system installed by PSR Equipment"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08386E] via-[#08386E]/35 to-transparent" />

          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 lg:p-10">
            <h2 className="font-heading font-bold text-white text-2xl sm:text-3xl md:text-4xl leading-[1.1] max-w-sm">
              Why kitchens choose PSR
            </h2>
          </div>
        </motion.div>

        {/* Right: reasons as spec-plate rows */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-center px-4 sm:px-6 md:px-12 py-8 sm:py-12 lg:py-8"
        >
          {reasons.map((reason, idx) => (
            <div
              key={reason.title}
              className={`group flex items-start gap-4 sm:gap-5 py-5 sm:py-6 transition-colors duration-300 hover:bg-[#F1F5F9]/60 px-2 sm:px-4 rounded-sm ${idx !== reasons.length - 1 ? 'border-b border-[#E2E8F0]' : ''
                }`}
            >
              {/* icon plate — cut top-right corner echoes the PSR logo's angled geometry */}
              <div
                className="flex-shrink-0 w-12 h-12 bg-[#0B4DA2] group-hover:bg-[#F58220] transition-colors duration-300 flex items-center justify-center"
                style={{
                  clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%)',
                }}
              >
                <reason.icon className="w-5 h-5 text-white" strokeWidth={1.75} />
              </div>

              <div>
                <h3 className="font-heading font-bold text-[#0B4DA2] text-lg mb-1.5">
                  {reason.title}
                </h3>
                <p className="text-[#64748B] text-base leading-relaxed max-w-md">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
