import AboutSection from '@/app/components/AboutSection';

const HISTORY = [
  { year: '2001', event: 'NCC unit established at Chennai Institute of Technology' },
  { year: '2005', event: 'First batch of cadets participated in Republic Day Camp' },
  { year: '2010', event: 'CIT NCC won Best Unit Award at State Level' },
  { year: '2015', event: 'Expanded training programs with advanced camps' },
  { year: '2020', event: 'Digital transformation of NCC administration and training' },
  { year: '2025', event: '500+ cadets trained with 15+ national awards' },
];

const CORE_VALUES = [
  { title: 'Discipline', desc: 'Uncompromising commitment to order, punctuality, and self-regulation in all endeavours.' },
  { title: 'Patriotism', desc: 'Deep love and devotion to the nation, serving with pride and honour.' },
  { title: 'Leadership', desc: 'Cultivating the ability to lead by example and inspire others to achieve excellence.' },
  { title: 'Service', desc: 'Selfless contribution to society and community welfare through active participation.' },
  { title: 'Integrity', desc: 'Maintaining honesty, transparency, and ethical conduct in all actions.' },
  { title: 'Courage', desc: 'Moral and physical bravery to face challenges and stand up for what is right.' },
];

export default function AboutNccPage() {
  return (
    <>
      {/* History Section */}
      <section className="py-20 bg-[#F5F7FA] pt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#D62828] text-xs font-bold tracking-widest uppercase mb-2">Our Journey</p>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0A2342] mb-3">History</h2>
            <div className="flex justify-center gap-2 items-center mb-4">
              <div className="h-px w-16 bg-[#F4B400]" />
              <div className="w-2 h-2 rounded-full bg-[#F4B400]" />
              <div className="h-px w-16 bg-[#F4B400]" />
            </div>
            <p className="text-[#0A2342]/60 max-w-xl mx-auto text-sm">
              From a small unit to a distinguished NCC battalion — tracing the journey of NCC at CIT.
            </p>
          </div>

          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#F4B400] via-[#D62828] to-[#0A2342]" />
            <div className="space-y-8">
              {HISTORY.map((h) => (
                <div key={h.year} className="relative pl-12">
                  <div className="absolute left-2 top-1 w-5 h-5 rounded-full bg-white border-4 border-[#F4B400] flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-[#F4B400]" />
                  </div>
                  <div className="bg-white rounded-xl p-5 shadow-sm border border-[#0A2342]/8 hover:shadow-md transition-all duration-200">
                    <span className="text-[#F4B400] font-black text-lg">{h.year}</span>
                    <p className="text-[#0A2342]/80 text-sm mt-1">{h.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Objectives (reused component) */}
      <AboutSection />

      {/* Core Values */}
      <section className="py-20 bg-[#0A2342]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#F4B400] text-xs font-bold tracking-widest uppercase mb-2">Our Ethos</p>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">Core Values</h2>
            <div className="flex justify-center gap-2 items-center mb-4">
              <div className="h-px w-16 bg-[#F4B400]" />
              <div className="w-2 h-2 rounded-full bg-[#F4B400]" />
              <div className="h-px w-16 bg-[#F4B400]" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_VALUES.map((v, i) => (
              <div
                key={v.title}
                className="rounded-2xl p-6 border border-white/10 hover:border-[#F4B400]/40 hover:-translate-y-1.5 transition-all duration-300"
                style={{ background: i % 2 === 0 ? 'rgba(244,180,0,0.05)' : 'rgba(214,40,40,0.05)' }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-black mb-4"
                  style={{ background: i % 2 === 0 ? '#F4B40020' : '#D6282820', color: i % 2 === 0 ? '#F4B400' : '#D62828' }}
                >
                  {i + 1}
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{v.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
