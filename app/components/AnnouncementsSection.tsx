const ITEMS = [
  { date: 'Jun 2025', text: 'NCC Enrollment Open for 2025-26 Academic Year - Register before 15 June', type: 'Enrollment' },
  { date: 'Jul 2025', text: 'CATC 2025 Camp dates announced - 20-30 July, Arakkonam Military Station', type: 'Camp' },
  { date: 'Aug 2025', text: 'Independence Day Parade Rehearsals begin 1 August - attendance mandatory', type: 'Parade' },
  { date: 'Sep 2025', text: 'Republic Day Camp (RDC) Selection Test on 15 September - apply via CO', type: 'Selection' },
  { date: 'Oct 2025', text: 'Community Outreach Blood Donation Drive - 10 October at CIT Campus', type: 'Outreach' },
  { date: 'Dec 2025', text: 'TSC Thal Sainik Camp applications open - contact ANO for eligibility details', type: 'Camp' },
];

const TYPE_COLORS: Record<string, string> = {
  Enrollment: '#D4A017',
  Camp: '#0B2E59',
  Parade: '#D32F2F',
  Selection: '#6B7280',
  Outreach: '#0B2E59',
};

export default function AnnouncementsSection() {
  return (
    <section className="bg-[#F8FAFC] py-3 overflow-hidden border-y border-[#0B2E59]/5">
      <div className="max-w-7xl mx-auto flex items-center gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 flex-shrink-0 bg-[#D4A017] text-white text-xs font-black tracking-widest uppercase px-3 py-1.5 rounded">
          Notice Board
        </div>
        <div className="overflow-hidden flex-1">
          <div className="ncc-marquee flex items-center gap-8">
            {[...ITEMS, ...ITEMS].map((a, i) => (
              <span key={i} className="flex items-center gap-2 whitespace-nowrap text-sm text-[#1F2937]/80">
                <span
                  className="px-2 py-0.5 rounded text-[10px] font-bold text-white flex-shrink-0"
                  style={{ background: TYPE_COLORS[a.type] ?? '#D4A017' }}
                >
                  {a.type}
                </span>
                <span className="text-[#D4A017]/60 text-xs font-mono">[{a.date}]</span>
                <span>{a.text}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
