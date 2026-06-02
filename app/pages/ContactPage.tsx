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
      <section className="section-padding bg-[#F8FAFC] pt-32">
        <div className="section-container">
          <div className="text-center mb-12">
            <p className="section-label">Our Team</p>
            <h2 className="section-title">NCC Officers</h2>
            <div className="flex justify-center items-center gap-2 mb-4">
              <div className="h-px w-16 bg-[#D4A017]/30" />
              <div className="w-2 h-2 rounded-full bg-[#D4A017]" />
              <div className="h-px w-16 bg-[#D4A017]/30" />
            </div>
            <p className="section-subtitle">
              Dedicated officers and staff guiding CIT NCC cadets towards excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {OFFICERS.map((o) => (
              <div
                key={o.name}
                className="card p-6 border border-gray-100 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
              >
                <div className="w-14 h-14 rounded-full bg-[#D4A017]/10 flex items-center justify-center text-2xl mb-4 mx-auto">
                  <span className="text-[#D4A017] font-black text-xl">{o.name.charAt(0)}</span>
                </div>
                <h3 className="text-[#0B2E59] font-bold text-base text-center">{o.name}</h3>
                <p className="text-[#D4A017] text-xs font-semibold text-center mb-4">{o.role}</p>
                <div className="space-y-2 text-sm text-[#6B7280] text-center">
                  <p>{o.phone}</p>
                  <p className="text-[#0B2E59]/80">{o.email}</p>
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
