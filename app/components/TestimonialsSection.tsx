const TESTIMONIALS = [
  { name: 'Lt. Ramesh Kumar',   role: 'NCC Officer, CIT',       stars: 5, quote: 'The cadets of CIT NCC have consistently demonstrated exceptional discipline and leadership at state and national levels. I am immensely proud of their achievements.' },
  { name: 'Cadet Ananya R.',    role: 'Senior Under Officer',   stars: 5, quote: 'NCC has transformed me completely. The training, camps, and the bond we share as a unit has shaped my personality and career choices in ways I never imagined.' },
  { name: 'Pradeep S.',         role: 'Alumni – 2020 Batch',    stars: 5, quote: 'The RDC experience in Delhi was life-changing. CIT NCC prepared me for challenges in my corporate career just as well as it did for the parade ground.' },
  { name: 'Cadet Deepika M.',   role: 'Cadet Sergeant',         stars: 5, quote: 'Blood donation drives and social outreach programs have given me a sense of purpose beyond academics. NCC is truly a way of life.' },
  { name: 'Arjun T.',           role: 'Alumni – IIT Madras',    stars: 5, quote: 'The discipline and time management skills I gained during my NCC days at CIT directly contributed to my selection in prestigious national programs.' },
  { name: 'Cadet Meera V.',     role: 'Junior Under Officer',   stars: 4, quote: 'CATC was the best experience of my college life. Living, training, and performing together with cadets from across Tamil Nadu built friendships for life.' },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < count ? 'text-[#F4B400]' : 'text-white/20'}>★</span>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-[#0A2342]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-[#F4B400] text-xs font-bold tracking-widest uppercase mb-2">Voices</p>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">Testimonials</h2>
          <div className="flex justify-center gap-2 items-center">
            <div className="h-px w-16 bg-[#F4B400]" />
            <div className="w-2 h-2 rounded-full bg-[#F4B400]" />
            <div className="h-px w-16 bg-[#F4B400]" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.name}
              className="rounded-2xl p-6 border border-white/10 hover:border-[#F4B400]/30 hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 relative overflow-hidden"
              style={{ background: i % 3 === 0 ? 'rgba(244,180,0,0.05)' : i % 3 === 1 ? 'rgba(214,40,40,0.05)' : 'rgba(255,255,255,0.03)' }}
            >
              <span className="absolute top-3 right-4 text-6xl font-serif text-white/5 leading-none select-none">"</span>
              <Stars count={t.stars} />
              <p className="text-white/75 text-sm leading-relaxed mt-3 mb-5 italic">"{t.quote}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                  style={{ background: i % 2 === 0 ? '#D62828' : '#0d2e54', border: '2px solid rgba(244,180,0,0.3)' }}
                >
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-[#F4B400]/70 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
