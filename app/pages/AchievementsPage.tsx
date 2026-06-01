import AchievementsSection from '@/app/components/AchievementsSection';

const AWARDS_LIST = [
  { title: 'Best Cadet Award', desc: 'Recognizing outstanding performance in drill, academics, and social service.', emoji: '🏆' },
  { title: 'RDC Selection', desc: 'Cadets selected for the prestigious Republic Day Camp in New Delhi.', emoji: '🎖️' },
  { title: 'TSC Gold Medal', desc: 'Gold medal in Thal Sainik Camp at national level.', emoji: '🥇' },
  { title: 'State Shooting Champion', desc: 'First place in .22 rifle firing at Tamil Nadu State Championship.', emoji: '🎯' },
  { title: 'Best NCC Unit Award', desc: 'CIT NCC recognized as the best unit in Tamil Nadu Directorate.', emoji: '🏅' },
  { title: 'Social Service Excellence', desc: 'Award for outstanding community service and outreach programs.', emoji: '🌟' },
];

const BEST_CADETS = [
  { name: 'Cadet Arun Kumar', achievement: 'Best Cadet 2024-25', batch: '2022-25', emoji: '🥇' },
  { name: 'Cadet Priya Sharma', achievement: 'RDC Cadet 2024', batch: '2021-24', emoji: '🎖️' },
  { name: 'Cadet Vikram Singh', achievement: 'TSC Participant 2024', batch: '2022-25', emoji: '⭐' },
  { name: 'Cadet Deepa Nair', achievement: 'State Shooting Champion', batch: '2020-23', emoji: '🏆' },
];

export default function AchievementsPage() {
  return (
    <>
      <AchievementsSection />

      {/* Awards & Certificates */}
      <section className="py-20 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#D62828] text-xs font-bold tracking-widest uppercase mb-2">Recognition</p>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0A2342] mb-3">Awards & Certificates</h2>
            <div className="flex justify-center gap-2 items-center mb-4">
              <div className="h-px w-16 bg-[#F4B400]" />
              <div className="w-2 h-2 rounded-full bg-[#F4B400]" />
              <div className="h-px w-16 bg-[#F4B400]" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {AWARDS_LIST.map((a) => (
              <div
                key={a.title}
                className="bg-white rounded-2xl p-6 shadow-sm border border-[#0A2342]/8 hover:shadow-lg hover:border-[#F4B400]/40 hover:-translate-y-1 transition-all duration-200"
              >
                <div className="text-4xl mb-3">{a.emoji}</div>
                <h3 className="text-[#0A2342] font-bold text-base mb-1">{a.title}</h3>
                <p className="text-[#0A2342]/60 text-sm">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Cadets */}
      <section className="py-20 bg-gradient-to-br from-[#0A2342] via-[#0d2e54] to-[#1a3a6b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#F4B400] text-xs font-bold tracking-widest uppercase mb-2">Top Performers</p>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">Best Cadets</h2>
            <div className="flex justify-center gap-2 items-center mb-4">
              <div className="h-px w-16 bg-[#F4B400]" />
              <div className="w-2 h-2 rounded-full bg-[#F4B400]" />
              <div className="h-px w-16 bg-[#F4B400]" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BEST_CADETS.map((c) => (
              <div
                key={c.name}
                className="rounded-2xl p-6 text-center border border-white/10 hover:border-[#F4B400]/40 hover:-translate-y-1.5 transition-all duration-300 bg-white/5 backdrop-blur-sm"
              >
                <div className="text-5xl mb-3">{c.emoji}</div>
                <h3 className="text-white font-bold text-base">{c.name}</h3>
                <p className="text-[#F4B400] text-xs font-semibold mt-1">{c.achievement}</p>
                <p className="text-white/40 text-xs mt-1">Batch {c.batch}</p>
              </div>
            ))}
          </div>

          {/* Competition Results */}
          <div className="mt-16">
            <h3 className="text-white font-black text-2xl text-center mb-8">Competition Results</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
              {[
                { event: 'State Level Drill Competition', position: '1st Place', year: '2024' },
                { event: 'Shooting Championship (Tamil Nadu)', position: '2nd Place', year: '2024' },
                { event: 'RDC March Past (State Level)', position: '3rd Place', year: '2025' },
                { event: 'Best NCC Unit Award', position: 'Won', year: '2024' },
              ].map((r) => (
                <div key={r.event} className="flex items-center justify-between bg-white/5 border border-white/10 rounded-xl px-5 py-4 hover:border-[#F4B400]/40 transition-all duration-200">
                  <div>
                    <p className="text-white font-semibold text-sm">{r.event}</p>
                    <p className="text-white/40 text-xs mt-0.5">{r.year}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#F4B400] text-[#0A2342]">{r.position}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
