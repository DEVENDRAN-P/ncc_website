const ITEMS = [
  { date: 'Jun 2025', text: 'NCC Enrollment Open for 2025-26 Academic Year - Register before 15 June', type: 'Enrollment' },
  { date: 'Jul 2025', text: 'CATC 2025 Camp dates announced - 20-30 July, Arakkonam Military Station', type: 'Camp' },
  { date: 'Aug 2025', text: 'Independence Day Parade Rehearsals begin 1 August - attendance mandatory', type: 'Parade' },
  { date: 'Sep 2025', text: 'Republic Day Camp (RDC) Selection Test on 15 September - apply via CO', type: 'Selection' },
  { date: 'Oct 2025', text: 'Community Outreach Blood Donation Drive - 10 October at CIT Campus', type: 'Outreach' },
  { date: 'Dec 2025', text: 'TSC Thal Sainik Camp applications open - contact ANO for eligibility details', type: 'Camp' },
];

const TYPE_COLORS: Record<string, string> = {
  Enrollment: '#F4B400',
  Camp: '#2d5a27',
  Parade: '#D62828',
  Selection: '#5b3fa6',
  Outreach: '#1a3a6b',
};

export default function AnnouncementsSection() {
  return (
    <section className="bg-[#0A2342] border-y border-[#F4B400]/20 py-4 overflow-hidden relative">
      <div className="absolute left-0 top-0 bottom-0 z-10 flex items-center px-4 bg-[#F4B400]">
        <span className="text-[#0A2342] text-xs font-black tracking-widest uppercase whitespace-nowrap">
          Notice Board
        </span>
      </div>
      <div className="ml-36 overflow-hidden">
        <div className="ncc-marquee flex items-center gap-10">
          {[...ITEMS, ...ITEMS].map((a, i) => (
            <span key={i} className="flex items-center gap-2 whitespace-nowrap text-sm text-white/80">
              <span
                className="px-2 py-0.5 rounded text-xs font-bold text-white flex-shrink-0"
                style={{ background: TYPE_COLORS[a.type] ?? '#F4B400' }}
              >
                {a.type}
              </span>
              <span className="text-[#F4B400]/70 text-xs font-mono">[{a.date}]</span>
              <span>{a.text}</span>
              <span className="text-[#F4B400]/30 mx-4">&#9670;</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
