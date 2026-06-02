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
      <section className="section-padding bg-[#F8FAFC] pt-32">
        <div className="section-container">
          <div className="text-center mb-12">
            <p className="section-label">Our Journey</p>
            <h2 className="section-title">History</h2>
            <p className="section-subtitle">
              From a small unit to a distinguished NCC battalion — tracing the journey of NCC at CIT.
            </p>
          </div>

          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#D4A017] via-[#D32F2F] to-[#0B2E59]" />
            <div className="space-y-8">
              {HISTORY.map((h) => (
                <div key={h.year} className="relative pl-12">
                  <div className="absolute left-2 top-1 w-5 h-5 rounded-full bg-white border-4 border-[#D4A017] flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-[#D4A017]" />
                  </div>
                  <div className="card p-5 border border-gray-100 hover:shadow-md transition-all duration-200">
                    <span className="text-[#D4A017] font-black text-lg">{h.year}</span>
                    <p className="text-[#1F2937]/80 text-sm mt-1">{h.event}</p>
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
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="text-center mb-12">
            <p className="section-label">Our Ethos</p>
            <h2 className="section-title">Core Values</h2>
            <div className="flex justify-center items-center gap-2 mb-4">
              <div className="h-px w-16 bg-[#D4A017]/30" />
              <div className="w-2 h-2 rounded-full bg-[#D4A017]" />
              <div className="h-px w-16 bg-[#D4A017]/30" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_VALUES.map((v, i) => (
              <div
                key={v.title}
                className="card p-6 border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-black mb-4"
                  style={{ background: i % 2 === 0 ? '#D4A01715' : '#0B2E5915', color: i % 2 === 0 ? '#D4A017' : '#0B2E59' }}
                >
                  {i + 1}
                </div>
                <h3 className="text-[#0B2E59] font-bold text-lg mb-2">{v.title}</h3>
                <p className="text-[#6B7280] text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
