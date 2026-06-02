import { useNavigate } from 'react-router-dom';
import { Users, Shield, Award, UserCheck } from 'lucide-react';

const CARDS = [
  {
    title: 'Cadet Directory',
    desc: 'View and manage NCC cadet profiles, batch details, and unit information.',
    icon: Users,
    link: '/about',
  },
  {
    title: 'Cadet Strength',
    desc: 'Track active cadet enrollment, wing distribution, and year-wise strength.',
    icon: UserCheck,
    link: '/about',
  },
  {
    title: 'Achievements',
    desc: 'Explore awards, RDC selections, competition results, and best cadets.',
    icon: Award,
    link: '/achievements',
  },
  {
    title: 'NCC Teams',
    desc: 'Learn about Army Wing units, training teams, and camp contingents.',
    icon: Shield,
    link: '/activities',
  },
];

export default function QuickAccessCards() {
  const navigate = useNavigate();

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="section-label">Quick Access</p>
          <h2 className="section-title">NCC Dashboard</h2>
          <p className="section-subtitle">
            Essential resources and information at your fingertips.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.title}
                onClick={() => navigate(card.link)}
                className="card group text-left w-full cursor-pointer"
                style={{ padding: '28px 24px' }}
              >
                <div className="w-12 h-12 rounded-xl bg-[#0B2E59]/5 flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110">
                  <Icon className="w-6 h-6 text-[#0B2E59]" />
                </div>
                <h3 className="text-[#1F2937] font-bold text-base mb-1.5">{card.title}</h3>
                <p className="text-[#6B7280] text-sm leading-relaxed">{card.desc}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
