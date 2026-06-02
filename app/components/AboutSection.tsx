import { Target, Eye, Users, Globe, Heart, PersonStanding, Mountain } from 'lucide-react';
import BrandText from './BrandText';

const OBJECTIVES = [
  { icon: Users,           label: 'Leadership Development',   desc: 'Cultivate command skills and decision-making under pressure.' },
  { icon: Globe,           label: 'Nation Building',          desc: 'Foster patriotism, unity, and civic responsibility.' },
  { icon: Heart,           label: 'Community Service',        desc: 'Engage in social welfare, NSS & Swachh Bharat drives.' },
  { icon: PersonStanding,  label: 'Personality Development',  desc: 'Build discipline, confidence, and communication skills.' },
  { icon: Mountain,        label: 'Adventure Training',       desc: 'Trekking, rock-climbing, and national integration camps.' },
];

export default function AboutSection() {

  return (
    <section id="about" className="section-padding bg-[#F8FAFC]">
      <div className="section-container">
        <div className="text-center mb-12">
          <p className="section-label">About the Unit</p>
          <h2 className="section-title"><BrandText /> Unit</h2>
          <p className="section-subtitle">
            Developing leadership, discipline, and service spirit among students since 2001.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Mission & Vision */}
          <div className="space-y-6">
            <div className="card-lg p-6 sm:p-8 border border-gray-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-[#D4A017]/10 flex items-center justify-center">
                  <Target className="w-5 h-5 text-[#D4A017]" />
                </div>
                <p className="text-[#D4A017] text-xs font-bold tracking-widest uppercase">Our Mission</p>
              </div>
              <p className="text-[#1F2937]/80 leading-relaxed text-sm">
                Develop leadership, discipline, character, and service spirit among students of Chennai Institute of Technology.
                We train cadets to become well-rounded individuals ready for defence, technology, or public service.
              </p>
            </div>

            <div className="card-lg p-6 sm:p-8 border border-gray-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-[#D32F2F]/10 flex items-center justify-center">
                  <Eye className="w-5 h-5 text-[#D32F2F]" />
                </div>
                <p className="text-[#D32F2F] text-xs font-bold tracking-widest uppercase">Our Vision</p>
              </div>
              <p className="text-[#1F2937]/80 leading-relaxed text-sm">
                Build responsible citizens and future leaders who embody the values of unity, discipline, and selfless service.
                To be recognised as one of the top NCC units in Tamil Nadu.
              </p>
            </div>

            <div className="card-lg p-6 sm:p-8 border border-gray-100 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#0B2E59]" />
              <p className="text-[#D4A017] text-xs font-bold tracking-widest uppercase mb-4">Quick Facts</p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { v: '2001', l: 'Established' },
                  { v: 'Army', l: 'NCC Wing' },
                  { v: '512', l: 'Active Cadets' },
                  { v: 'Tamil Nadu', l: 'NCC Directorate' },
                ].map((f) => (
                  <div key={f.l}>
                    <p className="text-2xl font-black text-[#D4A017]">{f.v}</p>
                    <p className="text-[#6B7280] text-xs">{f.l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Objectives */}
          <div>
            <p className="text-[#6B7280] text-xs font-bold tracking-widest uppercase mb-5">Core Objectives</p>
            <div className="space-y-3">
              {OBJECTIVES.map((obj, i) => {
                const Icon = obj.icon;
                return (
                  <div
                    key={obj.label}
                    className="card p-4 sm:p-5 border border-gray-100 flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#0B2E59]/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-[#0B2E59]" />
                    </div>
                    <div>
                      <p className="text-[#1F2937] font-bold text-sm">{obj.label}</p>
                      <p className="text-[#6B7280] text-sm mt-0.5">{obj.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
