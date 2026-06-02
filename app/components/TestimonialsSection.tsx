const TESTIMONIALS = [
  { name: 'Lt. Ramesh Kumar',   role: 'NCC Officer, CIT',       stars: 5, quote: 'The cadets of CIT NCC have consistently demonstrated exceptional discipline and leadership at state and national levels. I am immensely proud of their achievements.' },
  { name: 'Cadet Ananya R.',    role: 'Senior Under Officer',   stars: 5, quote: 'NCC has transformed me completely. The training, camps, and the bond we share as a unit has shaped my personality in ways I never imagined.' },
  { name: 'Pradeep S.',         role: 'Alumni – 2020 Batch',    stars: 5, quote: 'The RDC experience in Delhi was life-changing. CIT NCC prepared me for challenges in my corporate career just as well as it did for the parade ground.' },
  { name: 'Cadet Deepika M.',   role: 'Cadet Sergeant',         stars: 5, quote: 'Blood donation drives and social outreach programs have given me a sense of purpose beyond academics. NCC is truly a way of life.' },
  { name: 'Arjun T.',           role: 'Alumni – IIT Madras',    stars: 5, quote: 'The discipline and time management skills I gained during my NCC days at CIT directly contributed to my selection in prestigious national programs.' },
  { name: 'Cadet Meera V.',     role: 'Junior Under Officer',   stars: 4, quote: 'CATC was the best experience of my college life. Living, training, and performing together with cadets from across Tamil Nadu built friendships for life.' },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < count ? 'text-[#D4A017]' : 'text-gray-200'}>★</span>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section className="section-padding bg-[#F8FAFC]">
      <div className="section-container">
        <div className="text-center mb-12">
          <p className="section-label">Voices</p>
          <h2 className="section-title">Testimonials</h2>
          <p className="section-subtitle">
            Hear from our officers, cadets, and alumni about their NCC experience.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="card p-6 border border-gray-100">
              <Stars count={t.stars} />
              <p className="text-[#1F2937]/75 text-sm leading-relaxed mt-3 mb-5 italic">"{t.quote}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                  style={{ background: '#0B2E59', border: '2px solid rgba(212,160,23,0.3)' }}
                >
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-[#1F2937] font-semibold text-sm">{t.name}</p>
                  <p className="text-[#D4A017]/70 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
