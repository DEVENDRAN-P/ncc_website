const EVENTS = [
  { date: '15 Aug 2025', title: 'Independence Day Parade',       category: 'Parade',       color: '#D4A017', emoji: '🇮🇳', desc: 'Grand parade at college ground with cultural programme and flag hoisting ceremony.' },
  { date: '26 Jan 2026', title: 'Republic Day Celebration',      category: 'Celebration',  color: '#0B2E59', emoji: '🎖️', desc: 'Republic Day camp selection results and college-level parade and march-past.' },
  { date: '01 Jun 2025', title: 'NCC Enrollment 2025–26',        category: 'Enrollment',   color: '#D32F2F', emoji: '📋', desc: 'Open enrollment for first-year students. Physical test, medical check, and registration.' },
  { date: 'Every Sat',   title: 'Weekly Drill Training Sessions', category: 'Training',    color: '#0B2E59', emoji: '🪖', desc: 'Mandatory drill and weapon training sessions conducted every Saturday morning.' },
  { date: 'Oct 2025',    title: 'Community Outreach Program',    category: 'Outreach',     color: '#6B7280', emoji: '🤝', desc: 'Blood donation drive, tree plantation, and Swachh Bharat cleanliness drive in Kundrathur.' },
];

const CAT_COLORS: Record<string, string> = {
  Parade:      '#D4A017',
  Celebration: '#0B2E59',
  Enrollment:  '#D32F2F',
  Training:    '#0B2E59',
  Outreach:    '#6B7280',
};

export default function EventsSection() {
  return (
    <section id="events" className="section-padding bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="section-label">Calendar</p>
          <h2 className="section-title">Events Timeline</h2>
          <p className="section-subtitle">
            Upcoming and recurring events in the NCC calendar.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#D4A017] via-[#0B2E59] to-[#6B7280]" />

          <div className="space-y-6">
            {EVENTS.map((ev, i) => (
              <div key={ev.title} className="relative flex gap-5 sm:gap-8 pl-16 sm:pl-20">
                <div
                  className="absolute left-[18px] sm:left-[22px] w-5 h-5 rounded-full border-2 border-white flex items-center justify-center z-10"
                  style={{ background: CAT_COLORS[ev.category] ?? '#D4A017' }}
                >
                  <span className="text-white font-black text-[8px]">{i + 1}</span>
                </div>

                <div className="flex-1 card p-5 border border-gray-100">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{ev.emoji}</span>
                      <h3 className="text-[#1F2937] font-bold text-sm sm:text-base">{ev.title}</h3>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      <span
                        className="px-2.5 py-0.5 rounded text-xs font-bold text-white"
                        style={{ background: CAT_COLORS[ev.category] ?? '#D4A017' }}
                      >
                        {ev.category}
                      </span>
                      <span className="px-2.5 py-0.5 rounded text-xs border border-gray-200 text-[#6B7280] font-mono">
                        {ev.date}
                      </span>
                    </div>
                  </div>
                  <p className="text-[#6B7280] text-sm leading-relaxed">{ev.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
