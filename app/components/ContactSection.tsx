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
    color: '#D4A017',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 44 6741 0000\n(NCC Office: Ext. 210)',
    color: '#0B2E59',
  },
  {
    icon: Mail,
    label: 'Official Email',
    value: 'ncc@citchennai.net\nano.citncc@gmail.com',
    color: '#D32F2F',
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
      toast({ description: 'Message sent! We will get back to you soon.' });
      setForm({ name: '', email: '', message: '' });
    } catch {
      toast({ description: 'Failed to send message. Please try again.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="section-container">
        <div className="text-center mb-12">
          <p className="section-label">Get In Touch</p>
          <h2 className="section-title">Contact the NCC Unit</h2>
          <p className="section-subtitle">
            For admissions, queries, or to learn more about joining NCC at CIT, reach out to our ANO or the college office.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Info cards + Map */}
          <div className="space-y-4">
            {INFO.map((info) => {
              const Icon = info.icon;
              return (
                <div key={info.label} className="card p-5 border border-gray-100 flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${info.color}15` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: info.color }} />
                  </div>
                  <div>
                    <p className="text-[#6B7280] text-xs uppercase tracking-wider font-semibold mb-0.5">{info.label}</p>
                    {info.value.split('\n').map((line, i) => (
                      <p key={i} className="text-[#1F2937] text-sm font-medium leading-snug">{line}</p>
                    ))}
                  </div>
                </div>
              );
            })}

            <div className="card p-5 border border-gray-100 h-48 flex flex-col items-center justify-center gap-2">
              <MapPin className="w-8 h-8 text-[#D32F2F]" />
              <p className="text-[#1F2937] text-sm font-medium">Chennai Institute of Technology</p>
              <p className="text-[#6B7280] text-xs">Kundrathur, Chennai – 600 069</p>
              <a
                href="https://maps.google.com/?q=Chennai+Institute+of+Technology+Kundrathur"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 px-4 py-1.5 rounded-lg text-xs font-semibold bg-[#0B2E59] text-white hover:bg-[#0B2E59]/90 transition-colors"
              >
                Open in Maps →
              </a>
            </div>
          </div>

          {/* Right: Contact form */}
          <div className="card-lg p-6 sm:p-8 border border-gray-100">
            <h3 className="text-[#1F2937] font-bold text-lg mb-6">Send us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label className="text-[#1F2937]/70 text-sm">Your Name</Label>
                <Input
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Full name"
                  className="border-gray-200 focus:border-[#D4A017] focus:ring-[#D4A017]/20 rounded-xl"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#1F2937]/70 text-sm">Email Address</Label>
                <Input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="your@email.com"
                  className="border-gray-200 focus:border-[#D4A017] focus:ring-[#D4A017]/20 rounded-xl"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#1F2937]/70 text-sm">Message</Label>
                <Textarea
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Your message or query..."
                  rows={5}
                  className="border-gray-200 focus:border-[#D4A017] focus:ring-[#D4A017]/20 rounded-xl resize-none"
                />
              </div>
              <Button type="submit" disabled={saving} size="lg" className="w-full bg-[#0B2E59] hover:bg-[#0B2E59]/90 text-white font-bold rounded-xl transition-colors disabled:opacity-50 h-12">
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
