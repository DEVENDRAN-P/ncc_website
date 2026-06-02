const CAMPS = [
  {
    name: 'CATC',
    full: 'Combined Annual Training Camp',
    desc: 'The flagship annual camp held at a military training ground. Features joint exercises, leadership tasks, and adventure activities.',
    eligibility: 'All enrolled cadets',
    duration: '10 Days',
    color: '#0B2E59',
    emoji: '🏕️',
  },
  {
    name: 'RDC',
    full: 'Republic Day Camp',
    desc: 'The most prestigious NCC camp held in New Delhi. Selected cadets represent Tamil Nadu at the national parade on Republic Day.',
    eligibility: 'State-level selection',
    duration: '4 Weeks',
    color: '#D4A017',
    emoji: '🎖️',
  },
  {
    name: 'TSC',
    full: 'Thal Sainik Camp',
    desc: 'National-level camp for Army Wing cadets to showcase discipline, shooting, obstacle course, and cultural skills.',
    eligibility: 'Army Wing (C-cert)',
    duration: '2 Weeks',
    color: '#D32F2F',
    emoji: '🪖',
  },
  {
    name: 'NIC',
    full: 'National Integration Camp',
    desc: 'Promotes national unity and integration. Cadets from multiple states interact, perform, and share cultural experiences.',
    eligibility: 'All wings eligible',
    duration: '10 Days',
    color: '#0B2E59',
    emoji: '🇮🇳',
  },
  {
    name: 'Army Attachment Camp',
    full: 'Army Unit Attachment',
    desc: 'Cadets are attached to regular Army units to experience military life, training routines, and regimental discipline.',
    eligibility: 'Army Wing (B-cert+)',
    duration: '7 Days',
    color: '#6B7280',
    emoji: '⚔️',
  },
  {
    name: 'Leadership Camp',
    full: 'Senior Leadership Camp',
    desc: 'Intensive leadership development program with obstacle courses, team challenges, and personality assessments.',
    eligibility: 'Under Officer rank',
    duration: '5 Days',
    color: '#D4A017',
    emoji: '🌟',
  },
];

export default function CampsSection() {
  return (
    <section id="camps" className="section-padding bg-white">
      <div className="section-container">
        <div className="text-center mb-12">
          <p className="section-label">Annual Programs</p>
          <h2 className="section-title">Annual Camps</h2>
          <p className="section-subtitle">
            From local combined training camps to the prestigious Republic Day Camp in New Delhi.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CAMPS.map((c) => (
            <div
              key={c.name}
              className="card border border-gray-100 overflow-hidden"
            >
              <div
                className="px-5 py-4 flex items-center gap-3"
                style={{ background: c.color, color: '#fff' }}
              >
                <span className="text-3xl">{c.emoji}</span>
                <div>
                  <p className="text-white font-bold text-base">{c.name}</p>
                  <p className="text-white/70 text-xs">{c.full}</p>
                </div>
              </div>

              <div className="p-5">
                <p className="text-[#6B7280] text-sm leading-relaxed mb-4">{c.desc}</p>
                <div className="flex gap-3">
                  <div className="flex-1 rounded-lg bg-[#F8FAFC] px-3 py-2">
                    <p className="text-[#6B7280] text-xs uppercase tracking-wider">Eligibility</p>
                    <p className="text-[#1F2937] text-xs font-semibold mt-0.5">{c.eligibility}</p>
                  </div>
                  <div className="rounded-lg px-3 py-2 text-center" style={{ background: `${c.color}15`, border: `1px solid ${c.color}30` }}>
                    <p className="text-[#6B7280] text-xs uppercase tracking-wider">Duration</p>
                    <p className="text-xs font-bold mt-0.5" style={{ color: c.color }}>{c.duration}</p>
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
