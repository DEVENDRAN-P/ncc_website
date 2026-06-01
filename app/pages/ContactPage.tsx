import ContactSection from '@/app/components/ContactSection';

const OFFICERS = [
  { name: 'Lt. Ramesh Kumar', role: 'Associate NCC Officer (ANO)', phone: '+91 44 6741 0000 Ext. 210', email: 'ano.citncc@gmail.com' },
  { name: 'Sub. Suresh Kumar', role: 'Permanent Instructor (PI)', phone: '+91 44 6741 0000 Ext. 211', email: 'pi.citncc@gmail.com' },
  { name: 'Clerk R. Rajesh', role: 'Administrative Staff', phone: '+91 44 6741 0000 Ext. 212', email: 'admin.citncc@gmail.com' },
];

export default function ContactPage() {
  return (
    <>
      {/* Officer Details */}
      <section className="py-20 bg-gradient-to-br from-[#0A2342] via-[#0d2e54] to-[#1a3a6b] pt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#F4B400] text-xs font-bold tracking-widest uppercase mb-2">Our Team</p>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">NCC Officers</h2>
            <div className="flex justify-center gap-2 items-center mb-4">
              <div className="h-px w-16 bg-[#F4B400]" />
              <div className="w-2 h-2 rounded-full bg-[#F4B400]" />
              <div className="h-px w-16 bg-[#F4B400]" />
            </div>
            <p className="text-white/60 max-w-xl mx-auto text-sm">
              Dedicated officers and staff guiding CIT NCC cadets towards excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {OFFICERS.map((o) => (
              <div
                key={o.name}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-[#F4B400]/40 hover:-translate-y-1 transition-all duration-200"
              >
                <div className="w-14 h-14 rounded-full bg-[#F4B400]/20 flex items-center justify-center text-2xl mb-4 mx-auto">
                  <span className="text-[#F4B400] font-black text-xl">{o.name.charAt(0)}</span>
                </div>
                <h3 className="text-white font-bold text-base text-center">{o.name}</h3>
                <p className="text-[#F4B400] text-xs font-semibold text-center mb-4">{o.role}</p>
                <div className="space-y-2 text-sm text-white/60 text-center">
                  <p>{o.phone}</p>
                  <p className="text-white/80">{o.email}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
