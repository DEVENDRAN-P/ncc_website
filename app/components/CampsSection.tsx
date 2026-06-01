const CAMPS = [
  {
    name: 'CATC',
    full: 'Combined Annual Training Camp',
    desc: 'The flagship annual camp held at a military training ground. Features joint exercises, leadership tasks, and adventure activities for all cadets.',
    eligibility: 'All enrolled cadets',
    duration: '10 Days',
    color: '#2d5a27',
    emoji: '🏕️',
  },
  {
    name: 'RDC',
    full: 'Republic Day Camp',
    desc: 'The most prestigious NCC camp held in New Delhi. Selected cadets represent Tamil Nadu at the national parade on Republic Day.',
    eligibility: 'State-level selection',
    duration: '4 Weeks',
    color: '#D62828',
    emoji: '🎖️',
  },
  {
    name: 'TSC',
    full: 'Thal Sainik Camp',
    desc: 'National-level camp for Army Wing cadets to showcase discipline, shooting, obstacle course, and cultural skills.',
    eligibility: 'Army Wing (C-cert)',
    duration: '2 Weeks',
    color: '#0A2342',
    emoji: '🪖',
  },
  {
    name: 'NIC',
    full: 'National Integration Camp',
    desc: 'Promotes national unity and integration. Cadets from multiple states interact, perform, and share cultural experiences.',
    eligibility: 'All wings eligible',
    duration: '10 Days',
    color: '#F4B400',
    emoji: '🇮🇳',
  },
  {
    name: 'Army Attachment Camp',
    full: 'Army Unit Attachment',
    desc: 'Cadets are attached to regular Army units to experience military life, training routines, and regimental discipline.',
    eligibility: 'Army Wing (B-cert+)',
    duration: '7 Days',
    color: '#5b3fa6',
    emoji: '⚔️',
  },
  {
    name: 'Leadership Camp',
    full: 'Senior Leadership Camp',
    desc: 'Intensive leadership development program with obstacle courses, team challenges, and personality assessments.',
    eligibility: 'Under Officer rank',
    duration: '5 Days',
    color: '#1a3a6b',
    emoji: '🌟',
  },
];

export default function CampsSection() {
  return (
    <section id="camps" className="py-20 bg-[#0A2342]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-[#F4B400] text-xs font-bold tracking-widest uppercase mb-2">Annual Programs</p>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">Annual Camps</h2>
          <div className="flex justify-center gap-2 items-center mb-4">
            <div className="h-px w-16 bg-[#F4B400]" />
            <div className="w-2 h-2 rounded-full bg-[#F4B400]" />
            <div className="h-px w-16 bg-[#F4B400]" />
          </div>
          <p className="text-white/60 max-w-xl mx-auto text-sm">
            From local combined training camps to the prestigious Republic Day Camp in New Delhi — CIT NCC cadets participate across all levels.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAMPS.map((c) => (
            <div
              key={c.name}
              className="rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-300 group"
            >
              {/* Gradient header */}
              <div
                className="px-5 py-4 flex items-center gap-3"
                style={{ background: `linear-gradient(135deg, ${c.color}cc, ${c.color}88)` }}
              >
                <span className="text-3xl">{c.emoji}</span>
                <div>
                  <p className="text-white font-black text-lg">{c.name}</p>
                  <p className="text-white/70 text-xs">{c.full}</p>
                </div>
              </div>

              {/* Body */}
              <div className="bg-[#0d1b2e] p-5">
                <p className="text-white/70 text-sm leading-relaxed mb-4">{c.desc}</p>
                <div className="flex gap-3">
                  <div className="flex-1 rounded-lg bg-white/5 px-3 py-2">
                    <p className="text-white/40 text-xs uppercase tracking-wider">Eligibility</p>
                    <p className="text-white text-xs font-semibold mt-0.5">{c.eligibility}</p>
                  </div>
                  <div
                    className="rounded-lg px-3 py-2 flex flex-col items-center justify-center"
                    style={{ background: `${c.color}25`, border: `1px solid ${c.color}40` }}
                  >
                    <p className="text-white/40 text-xs uppercase tracking-wider">Duration</p>
                    <p className="text-xs font-black mt-0.5" style={{ color: c.color }}>{c.duration}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
