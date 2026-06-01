import { useEffect, useRef, useState } from 'react';

const STATS = [
  { end: 500, suffix: '+', label: 'Cadets Trained',       sub: 'Since establishment in 2001',       color: '#F4B400' },
  { end: 50,  suffix: '+', label: 'State Level Selections',sub: 'Across various NCC events',          color: '#D62828' },
  { end: 20,  suffix: '+', label: 'RDC Participants',      sub: 'Republic Day Camp, New Delhi',       color: '#F4B400' },
  { end: 15,  suffix: '+', label: 'National Awards',       sub: 'Best Cadet, Shooting & more',        color: '#D62828' },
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
    <section id="achievements" className="py-20 bg-gradient-to-br from-[#0A2342] via-[#0d2e54] to-[#1a3a6b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-[#F4B400] text-xs font-bold tracking-widest uppercase mb-2">Our Track Record</p>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">Achievements</h2>
          <div className="flex justify-center gap-2 items-center">
            <div className="h-px w-16 bg-[#F4B400]" />
            <div className="w-2 h-2 rounded-full bg-[#F4B400]" />
            <div className="h-px w-16 bg-[#F4B400]" />
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl p-6 text-center relative overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              style={{
                background: `linear-gradient(135deg, ${s.color}15 0%, ${s.color}08 100%)`,
                border: `1px solid ${s.color}30`,
              }}
            >
              <div
                className="absolute top-0 right-0 w-20 h-20 rounded-full opacity-10 -translate-y-6 translate-x-6"
                style={{ background: s.color }}
              />
              <div
                className="text-4xl sm:text-5xl font-black mb-2"
                style={{ color: s.color }}
              >
                <Counter end={s.end} suffix={s.suffix} />
              </div>
              <p className="text-white font-bold text-sm sm:text-base">{s.label}</p>
              <p className="text-white/50 text-xs mt-1">{s.sub}</p>
            </div>
          ))}
        </div>

        {/* Award badges */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {['Best Cadet Award', 'RDC Selection', 'TSC Gold', 'NIC Participant', 'State Shooting Champion', 'Thal Sainik Camp'].map((a) => (
            <span
              key={a}
              className="px-4 py-1.5 rounded-full text-xs font-semibold border border-[#F4B400]/40 text-[#F4B400]/90 bg-[#F4B400]/5"
            >
              🏅 {a}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
