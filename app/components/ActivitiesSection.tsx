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
    <section id="activities" className="section-padding bg-white">
      <div className="section-container">
        <div className="text-center mb-12">
          <p className="section-label">What We Do</p>
          <h2 className="section-title">Training & Activities</h2>
          <p className="section-subtitle">
            From drill and weapon training to community service and adventure camps — NCC at CIT offers a full spectrum of experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ACTIVITIES.map((a, i) => (
            <div
              key={a.title}
              className="card p-6 border border-gray-100 group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#0B2E59]/5 flex items-center justify-center text-2xl mb-4 transition-transform duration-300 group-hover:scale-110">
                {a.icon}
              </div>
              <h3 className="text-[#1F2937] font-bold text-sm mb-2">{a.title}</h3>
              <p className="text-[#6B7280] text-xs leading-relaxed">{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
