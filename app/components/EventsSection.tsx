const EVENTS = [
  { date: '15 Aug 2025', title: 'Independence Day Parade',       category: 'Parade',       color: '#F4B400', emoji: '🇮🇳', desc: 'Grand parade at college ground with cultural programme and flag hoisting ceremony.' },
  { date: '26 Jan 2026', title: 'Republic Day Celebration',      category: 'Celebration',  color: '#D62828', emoji: '🎖️', desc: 'Republic Day camp selection results and college-level parade and march-past.' },
  { date: '01 Jun 2025', title: 'NCC Enrollment 2025–26',        category: 'Enrollment',   color: '#0A2342', emoji: '📋', desc: 'Open enrollment for first-year students. Physical test, medical check, and registration.' },
  { date: 'Every Sat',   title: 'Weekly Drill Training Sessions', category: 'Training',    color: '#2d5a27', emoji: '🪖', desc: 'Mandatory drill and weapon training sessions conducted every Saturday morning.' },
  { date: 'Oct 2025',    title: 'Community Outreach Program',    category: 'Outreach',     color: '#5b3fa6', emoji: '🤝', desc: 'Blood donation drive, tree plantation, and Swachh Bharat cleanliness drive in Kundrathur.' },
];

const CAT_COLORS: Record<string, string> = {
  Parade:      '#F4B400',
  Celebration: '#D62828',
  Enrollment:  '#0A2342',
  Training:    '#2d5a27',
  Outreach:    '#5b3fa6',
};

export default function EventsSection() {
  return (
    <section id="events" className="py-20 bg-[#F5F7FA]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-[#D62828] text-xs font-bold tracking-widest uppercase mb-2">Calendar</p>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0A2342] mb-3">Events Timeline</h2>
          <div className="flex justify-center gap-2 items-center">
            <div className="h-px w-16 bg-[#F4B400]" />
            <div className="w-2 h-2 rounded-full bg-[#F4B400]" />
            <div className="h-px w-16 bg-[#F4B400]" />
          </div>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#F4B400] via-[#D62828] to-[#0A2342]" />

          <div className="space-y-6">
            {EVENTS.map((ev, i) => (
              <div key={ev.title} className="relative flex gap-5 sm:gap-8 pl-16 sm:pl-20">
                {/* Dot */}
                <div
                  className="absolute left-4 sm:left-5.5 w-5 h-5 rounded-full border-2 border-white flex items-center justify-center text-xs top-4 z-10"
                  style={{ background: CAT_COLORS[ev.category] ?? '#F4B400', left: i % 2 === 0 ? '18px' : '16px' }}
                >
                  <span className="text-white font-black text-[8px]">{i + 1}</span>
                </div>

                {/* Card */}
                <div className="flex-1 bg-white rounded-2xl shadow-sm border border-[#0A2342]/8 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 overflow-hidden">
                  <div
                    className="px-4 py-0.5"
                    style={{ background: `${CAT_COLORS[ev.category] ?? '#F4B400'}15` }}
                  />
                  <div className="p-4 sm:p-5">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{ev.emoji}</span>
                        <h3 className="text-[#0A2342] font-bold text-sm sm:text-base">{ev.title}</h3>
                      </div>
                      <div className="flex gap-2 flex-wrap">
                        <span
                          className="px-2.5 py-0.5 rounded-full text-xs font-bold text-white"
                          style={{ background: CAT_COLORS[ev.category] ?? '#F4B400' }}
                        >
                          {ev.category}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-xs border border-[#0A2342]/20 text-[#0A2342]/70 font-mono">
                          {ev.date}
                        </span>
                      </div>
                    </div>
                    <p className="text-[#0A2342]/60 text-sm leading-relaxed">{ev.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
