import { Target, Eye, Users, Globe, Heart, PersonStanding, Mountain } from 'lucide-react';

const OBJECTIVES = [
  { icon: Users,           label: 'Leadership Development',   desc: 'Cultivate command skills and decision-making under pressure.' },
  { icon: Globe,           label: 'Nation Building',          desc: 'Foster patriotism, unity, and civic responsibility.' },
  { icon: Heart,           label: 'Community Service',        desc: 'Engage in social welfare, NSS & Swachh Bharat drives.' },
  { icon: PersonStanding,  label: 'Personality Development',  desc: 'Build discipline, confidence, and communication skills.' },
  { icon: Mountain,        label: 'Adventure Training',       desc: 'Trekking, rock-climbing, and national integration camps.' },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Label */}
        <div className="mb-12 text-center">
          <p className="text-[#D62828] text-xs font-bold tracking-widest uppercase mb-2">About the Unit</p>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0A2342] mb-3">CIT NCC Unit</h2>
          <div className="flex justify-center gap-2 items-center">
            <div className="h-px w-16 bg-[#F4B400]" />
            <div className="w-2 h-2 rounded-full bg-[#F4B400]" />
            <div className="h-px w-16 bg-[#F4B400]" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left: Mission & Vision */}
          <div className="space-y-6">
            <div className="rounded-2xl bg-white shadow-md border-l-4 border-[#F4B400] p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-[#F4B400]/15 flex items-center justify-center">
                  <Target className="w-5 h-5 text-[#F4B400]" />
                </div>
                <div>
                  <p className="text-[#F4B400] text-xs font-bold tracking-widest uppercase">Our Mission</p>
                </div>
              </div>
              <p className="text-[#0A2342]/80 leading-relaxed">
                Develop leadership, discipline, character, and service spirit among students of Chennai Institute of Technology.
                We train cadets to become well-rounded individuals ready for defence, technology, or public service.
              </p>
            </div>

            <div className="rounded-2xl bg-white shadow-md border-l-4 border-[#D62828] p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-[#D62828]/10 flex items-center justify-center">
                  <Eye className="w-5 h-5 text-[#D62828]" />
                </div>
                <div>
                  <p className="text-[#D62828] text-xs font-bold tracking-widest uppercase">Our Vision</p>
                </div>
              </div>
              <p className="text-[#0A2342]/80 leading-relaxed">
                Build responsible citizens and future leaders who embody the values of unity, discipline, and selfless service.
                To be recognised as one of the top NCC units in Tamil Nadu.
              </p>
            </div>

            {/* Quick facts */}
            <div className="rounded-2xl bg-[#0A2342] p-6 text-white">
              <p className="text-[#F4B400] text-xs font-bold tracking-widest uppercase mb-4">Quick Facts</p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { v: '2001', l: 'Established' },
                  { v: 'Army', l: 'NCC Wing' },
                  { v: '512', l: 'Active Cadets' },
                  { v: 'Tamil Nadu', l: 'NCC Directorate' },
                ].map((f) => (
                  <div key={f.l}>
                    <p className="text-2xl font-black text-[#F4B400]">{f.v}</p>
                    <p className="text-white/60 text-xs">{f.l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Objectives */}
          <div>
            <p className="text-[#D62828] text-xs font-bold tracking-widest uppercase mb-5">Core Objectives</p>
            <div className="space-y-3">
              {OBJECTIVES.map((obj, i) => (
                <div
                  key={obj.label}
                  className="flex items-start gap-4 p-4 rounded-xl bg-white shadow-sm border border-[#0A2342]/8 hover:border-[#F4B400]/40 hover:shadow-md transition-all duration-200"
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-white text-sm font-bold"
                    style={{ background: i % 2 === 0 ? '#0A2342' : '#D62828' }}
                  >
                    <obj.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[#0A2342] font-bold text-sm">{obj.label}</p>
                    <p className="text-[#0A2342]/60 text-sm mt-0.5">{obj.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
