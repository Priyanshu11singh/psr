import { ChefHat, Factory, MapPin, type LucideIcon } from 'lucide-react';

type JourneyStep = {
  value: string;
  label: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

const journeySteps: JourneyStep[] = [
  {
    value: '20+',
    label: 'years of experience',
    title: 'Industry expertise before launch',
    description:
      'PSR Equipment draws on over 20 years of practical experience in commercial kitchen planning, stainless steel fabrication, ventilation and hospitality setups.',
    icon: ChefHat,
  },
  {
    value: '2026',
    label: 'founded',
    title: 'Established in Faridabad, Haryana',
    description:
      'Founded at Plot No. 22, Near Nangla Gujran, Sohna Road, bringing equipment manufacturing, kitchen layout design, LPG pipeline setup and exhaust ducting under one roof.',
    icon: Factory,
  },
  {
    value: 'India',
    label: 'Pan India reach',
    title: 'Serving multi-sector commercial kitchens',
    description:
      'Supplying custom hot and cold lines, Mongolian grills, live counters, island kitchens and AMC support to hotels, restaurants, clubs, food courts, hospitals, schools and canteens.',
    icon: MapPin,
  },
];

export default function OurJourney() {
  return (
    <section aria-labelledby="journey-heading" className="w-full bg-[#eef3f9] font-sans text-[#08386e]">
      <div
        className="px-[20px] pt-[72px] pb-[150px] text-center text-white"
        style={{ background: 'radial-gradient(circle at top right, #14599f, #08386e 55%, #052448)' }}
      >
        <h2
          id="journey-heading"
          className="font-heading font-bold text-white leading-tight"
          style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)' }}
        >
          Our Journey
        </h2>
        <p className="mt-4 mx-auto max-w-[560px] text-[#cfe0f5] text-base sm:text-lg leading-relaxed">
          How two decades of commercial kitchen field expertise came together at PSR Equipment in Faridabad.
        </p>
      </div>

      <div className="-mt-[90px] mx-auto w-full max-w-[520px] min-[820px]:max-w-[1140px] px-[20px] pb-[72px]">
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden min-[820px]:block absolute left-[12%] right-[12%] top-[26px] h-[8px] rounded-full z-0"
            style={{ background: 'linear-gradient(180deg, #f4f7fa, #8c9db1)' }}
          />

          <ol className="relative z-10 grid grid-cols-1 min-[820px]:grid-cols-3 gap-[26px]">
            {journeySteps.map((step, index) => {
              const Icon = step.icon;
              const isLast = index === journeySteps.length - 1;

              return (
                <li key={step.value} className="relative flex flex-col items-center h-full">
                  <div
                    className="relative z-10 w-[60px] h-[60px] rounded-full bg-[#f58220] border-[6px] border-white flex items-center justify-center shrink-0"
                    style={{ boxShadow: '0 8px 20px rgba(245, 130, 32, 0.3)' }}
                  >
                    <Icon className="w-[26px] h-[26px] text-[#052448]" strokeWidth={2} aria-hidden="true" />
                  </div>

                  <div
                    className="relative z-10 mt-[22px] w-full flex-1 bg-white border border-[#d5dfeb] border-t-[5px] border-t-[#08386e] hover:border-t-[#f58220] rounded-t-[6px] rounded-b-[22px] p-[26px] shadow-[0_14px_30px_rgba(8,56,110,0.08)] transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-[6px] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  >
                    <div className="font-heading font-bold text-[3rem] leading-none text-[#08386e]">
                      {step.value}
                    </div>
                    <p className="mt-1.5 text-sm font-semibold text-[#b84f00]">{step.label}</p>
                    <h3 className="mt-3 font-heading font-bold text-[1.25rem] leading-snug text-[#08386e]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[0.95rem] leading-relaxed text-[#4a5a70]">{step.description}</p>
                  </div>

                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="min-[820px]:hidden absolute left-1/2 -translate-x-1/2 top-[calc(100%-2px)] w-[8px] h-[30px] rounded-full z-0"
                      style={{ background: 'linear-gradient(90deg, #f4f7fa, #8c9db1)' }}
                    />
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
