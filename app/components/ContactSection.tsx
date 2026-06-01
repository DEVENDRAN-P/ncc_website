import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { MapPin, Phone, Mail, Send, Loader2 } from 'lucide-react';
import { submitContactForm } from '@/lib/firestoreService';

const INFO = [
  {
    icon: MapPin,
    label: 'Address',
    value: 'Chennai Institute of Technology\nSarathy Nagar, Kundrathur\nChennai, Tamil Nadu – 600 069',
    color: '#D62828',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 44 6741 0000\n(NCC Office: Ext. 210)',
    color: '#F4B400',
  },
  {
    icon: Mail,
    label: 'Official Email',
    value: 'ncc@citchennai.net\nano.citncc@gmail.com',
    color: '#0A2342',
  },
];

export default function ContactSection() {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast({ description: 'Please fill in all fields.' });
      return;
    }
    setSaving(true);
    try {
      await submitContactForm(form);
      toast({ description: '✅ Message sent! We will get back to you soon.' });
      setForm({ name: '', email: '', message: '' });
    } catch {
      toast({ description: '❌ Failed to send message. Please try again.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-[#D62828] text-xs font-bold tracking-widest uppercase mb-2">Get In Touch</p>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0A2342] mb-3">Contact the NCC Unit</h2>
          <div className="flex justify-center gap-2 items-center mb-4">
            <div className="h-px w-16 bg-[#F4B400]" />
            <div className="w-2 h-2 rounded-full bg-[#F4B400]" />
            <div className="h-px w-16 bg-[#F4B400]" />
          </div>
          <p className="text-[#0A2342]/60 max-w-lg mx-auto text-sm">
            For admissions, queries, or to learn more about joining NCC at CIT, reach out to our ANO or the college office.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left: Info cards + Map */}
          <div className="space-y-4">
            {INFO.map((info) => (
              <div
                key={info.label}
                className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm border border-[#0A2342]/8 hover:shadow-md hover:border-[#F4B400]/40 transition-all duration-200"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${info.color}15` }}
                >
                  <info.icon className="w-5 h-5" style={{ color: info.color }} />
                </div>
                <div>
                  <p className="text-[#0A2342]/40 text-xs uppercase tracking-wider font-semibold mb-0.5">{info.label}</p>
                  {info.value.split('\n').map((line, i) => (
                    <p key={i} className="text-[#0A2342] text-sm font-medium leading-snug">{line}</p>
                  ))}
                </div>
              </div>
            ))}

            {/* Map placeholder */}
            <div className="rounded-2xl overflow-hidden shadow-sm border border-[#0A2342]/10 h-48 bg-[#0A2342]/5 flex flex-col items-center justify-center gap-2">
              <MapPin className="w-8 h-8 text-[#D62828]" />
              <p className="text-[#0A2342]/60 text-sm font-medium">Chennai Institute of Technology</p>
              <p className="text-[#0A2342]/40 text-xs">Kundrathur, Chennai – 600 069</p>
              <a
                href="https://maps.google.com/?q=Chennai+Institute+of+Technology+Kundrathur"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#0A2342] text-white hover:bg-[#D62828] transition-colors"
              >
                Open in Maps →
              </a>
            </div>
          </div>

          {/* Right: Contact form */}
          <div className="bg-white rounded-3xl shadow-md border border-[#0A2342]/8 p-6 sm:p-8">
            <h3 className="text-[#0A2342] font-black text-lg mb-6">Send us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label className="text-[#0A2342]/70 text-sm">Your Name</Label>
                <Input
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Full name"
                  className="border-[#0A2342]/15 focus:border-[#F4B400]"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#0A2342]/70 text-sm">Email Address</Label>
                <Input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="your@email.com"
                  className="border-[#0A2342]/15 focus:border-[#F4B400]"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#0A2342]/70 text-sm">Message</Label>
                <Textarea
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Your message or query..."
                  rows={5}
                  className="border-[#0A2342]/15 focus:border-[#F4B400] resize-none"
                />
              </div>
              <Button type="submit" disabled={saving} size="lg" className="w-full bg-[#0A2342] hover:bg-[#D62828] text-white font-bold transition-colors duration-300 disabled:opacity-50">
                {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Send className="w-4 h-4 mr-2" />}
                {saving ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
