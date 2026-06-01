const ACTIVITIES = [
  { icon: '🪖', title: 'Drill Training',            desc: 'Weekly parade and precision drill sessions to instil discipline and team coordination.' },
  { icon: '🎯', title: 'Weapon Training',            desc: '.22 rifle firing, air rifle training, and inter-NCC shooting competitions.' },
  { icon: '🌳', title: 'Tree Plantation',            desc: 'Annual green drives across the campus and neighbouring communities.' },
  { icon: '🩸', title: 'Blood Donation',             desc: 'Regular blood donation camps in partnership with government hospitals.' },
  { icon: '🧹', title: 'Swachh Bharat Campaign',    desc: 'Cleanliness drives in public spaces — roads, beaches, and monuments.' },
  { icon: '🚒', title: 'Disaster Management',        desc: 'First-aid, search & rescue, and disaster relief preparedness training.' },
  { icon: '📢', title: 'Social Awareness Programs',  desc: 'Voter awareness, anti-drug drives, and rural outreach initiatives.' },
  { icon: '🧘', title: 'Yoga Camps',                 desc: 'International Yoga Day events and regular wellness sessions for all cadets.' },
];

export default function ActivitiesSection() {
  return (
    <section id="activities" className="py-20 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-[#D62828] text-xs font-bold tracking-widest uppercase mb-2">What We Do</p>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0A2342] mb-3">Training & Activities</h2>
          <div className="flex justify-center gap-2 items-center mb-4">
            <div className="h-px w-16 bg-[#F4B400]" />
            <div className="w-2 h-2 rounded-full bg-[#F4B400]" />
            <div className="h-px w-16 bg-[#F4B400]" />
          </div>
          <p className="text-[#0A2342]/60 max-w-xl mx-auto text-sm">
            From drill and weapon training to community service and adventure camps — NCC at CIT offers a full spectrum of experiences that build character alongside skill.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ACTIVITIES.map((a, i) => (
            <div
              key={a.title}
              className="bg-white rounded-2xl p-6 shadow-sm border border-[#0A2342]/8 hover:shadow-lg hover:-translate-y-1.5 hover:border-[#F4B400]/40 transition-all duration-300 group"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4 transition-transform duration-300 group-hover:scale-110"
                style={{ background: i % 2 === 0 ? '#0A234215' : '#D6282815' }}
              >
                {a.icon}
              </div>
              <h3 className="text-[#0A2342] font-bold text-sm mb-2">{a.title}</h3>
              <p className="text-[#0A2342]/60 text-xs leading-relaxed">{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
