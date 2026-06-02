import { useEffect, useRef, useState } from 'react';

const UNITS = [
  {
    name: 'Army Wing',
    emoji: '🪖',
    color: '#0B2E59',
    code: '1 TN BN NCC',
    items: [
      { label: 'Training',  value: 'Drill, weapon handling, field craft' },
      { label: 'Schedule',  value: 'Every Sat & Sun, 6:00 – 8:00 AM' },
      { label: 'Parade',    value: 'Republic Day & Independence Day' },
      { label: 'Camps',     value: 'CATC, Army Attachment Camp, RDC' },
    ],
  },
];

function UnitCard({ unit, delay }: { unit: typeof UNITS[0]; delay: number }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 transition-all duration-700 hover:-translate-y-2 hover:shadow-xl"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(40px)',
        transitionDelay: `${delay}ms`,
        transition: 'opacity 0.6s ease, transform 0.6s ease, box-shadow 0.3s ease',
      }}
    >
      {/* Header */}
      <div className="bg-[#0B2E59] p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 opacity-10 text-8xl flex items-center justify-center">{unit.emoji}</div>
        <span className="text-5xl mb-3 block">{unit.emoji}</span>
        <h3 className="text-white text-xl font-black">{unit.name}</h3>
        <p className="text-white/60 text-xs mt-1 font-mono">{unit.code}</p>
      </div>

      {/* Body */}
      <div className="bg-white p-5 space-y-3">
        {unit.items.map((item) => (
          <div key={item.label} className="flex gap-3">
            <div
              className="w-1 rounded-full flex-shrink-0 self-stretch"
              style={{ background: unit.color }}
            />
            <div>
              <span className="text-[#6B7280] text-xs uppercase tracking-wider">{item.label}</span>
              <p className="text-[#1F2937] text-sm mt-0.5">{item.value}</p>
            </div>
          </div>
        ))}
        <button
          className="mt-4 w-full py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5"
          style={{ background: unit.color }}
        >
          Learn More →
        </button>
      </div>
    </div>
  );
}

export default function UnitsSection() {
  return (
    <section id="units" className="section-padding bg-white">
      <div className="section-container">
        <div className="text-center mb-12">
          <p className="section-label">Wings</p>
          <h2 className="section-title">NCC Units</h2>
          <div className="flex justify-center items-center gap-2 mb-4">
            <div className="h-px w-16 bg-[#D4A017]/30" />
            <div className="w-2 h-2 rounded-full bg-[#D4A017]" />
            <div className="h-px w-16 bg-[#D4A017]/30" />
          </div>
          <p className="section-subtitle">
            CIT NCC operates the Army Wing under the Tamil Nadu NCC Directorate, offering comprehensive training programs for every aspiring cadet.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-1 gap-6 max-w-md mx-auto">
          <UnitCard key={UNITS[0].name} unit={UNITS[0]} delay={0} />
        </div>
      </div>
    </section>
  );
}
