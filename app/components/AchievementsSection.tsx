import { useEffect, useRef, useState } from 'react';

const STATS = [
  { end: 500, suffix: '+', label: 'Cadets Trained',       sub: 'Since establishment in 2001' },
  { end: 50,  suffix: '+', label: 'State Level Selections',sub: 'Across various NCC events' },
  { end: 20,  suffix: '+', label: 'RDC Participants',      sub: 'Republic Day Camp, New Delhi' },
  { end: 15,  suffix: '+', label: 'National Awards',       sub: 'Best Cadet, Shooting & more' },
];

function Counter({ end, suffix, duration = 1800 }: { end: number; suffix: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStarted(true); }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = Math.ceil(end / (duration / 16));
    const t = setInterval(() => {
      start = Math.min(start + step, end);
      setCount(start);
      if (start >= end) clearInterval(t);
    }, 16);
    return () => clearInterval(t);
  }, [started, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function AchievementsSection() {
  return (
    <section id="achievements" className="section-padding bg-[#F8FAFC]">
      <div className="section-container">
        <div className="text-center mb-12">
          <p className="section-label">Our Track Record</p>
          <h2 className="section-title">Achievements</h2>
          <p className="section-subtitle">
            Milestones that reflect the dedication and excellence of CIT NCC cadets.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className="card p-6 sm:p-8 text-center border border-gray-100 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#0B2E59]" />
              <div className="text-3xl sm:text-4xl font-black mb-2 text-[#D4A017]">
                <Counter end={s.end} suffix={s.suffix} />
              </div>
              <p className="text-[#1F2937] font-bold text-sm sm:text-base">{s.label}</p>
              <p className="text-[#6B7280] text-xs mt-1">{s.sub}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {['Best Cadet Award', 'RDC Selection', 'TSC Gold', 'NIC Participant', 'State Shooting Champion', 'Thal Sainik Camp'].map((a) => (
            <span
              key={a}
              className="px-3 py-1 rounded-full text-xs font-semibold bg-[#0B2E59]/5 text-[#0B2E59] border border-[#0B2E59]/10"
            >
              {a}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
