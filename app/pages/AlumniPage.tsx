import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Loader2, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import TestimonialsSection from '@/app/components/TestimonialsSection';
import EventsSection from '@/app/components/EventsSection';
import JoinSection from '@/app/components/JoinSection';
import { submitAlumniRegistration } from '@/lib/firestoreService';

const ALUMNI = [
  { name: 'Maj. Suresh Rajan',     batch: '2010', dept: 'Mechanical', role: 'Indian Army Officer',          achievement: 'RDC 2010, Best Cadet Award',          emoji: '🪖' },
  { name: 'Dr. Arun Krishnamurthy',batch: '2014', dept: 'CSE',        role: 'IIT Research Scholar',          achievement: 'TSC Participant 2014',                emoji: '🎓' },
  { name: 'Capt. Deepa Pillai',    batch: '2016', dept: 'EEE',        role: 'Indian Air Force',              achievement: 'Best Cadet Award',                    emoji: '✈️' },
  { name: 'Ranjit Mohan',          batch: '2018', dept: 'Civil',      role: 'UPSC (IPS) Officer',            achievement: 'State Level Drill Champion',         emoji: '⭐' },
  { name: 'Ananya Selvam',         batch: '2019', dept: 'AI & DS',    role: 'Product Manager, Infosys',      achievement: 'Social Service Excellence Award',    emoji: '💼' },
  { name: 'Karthik Balu',          batch: '2020', dept: 'CSE',        role: 'Software Engineer, Google',     achievement: 'RDC 2020 Selection',                 emoji: '💻' },
  { name: 'Nithya Ramesh',         batch: '2021', dept: 'ECE',        role: 'PhD Scholar, NIT Trichy',       achievement: 'Blood Donation Champion',            emoji: '🔬' },
];

const DEPTS = ['All Departments', 'CSE', 'AI & DS', 'ECE', 'EEE', 'Mechanical', 'Civil'];
const BATCHES = ['All Batches', '2010', '2014', '2016', '2018', '2019', '2020', '2021'];

const ALUMNI_DEPTS = ['CSE', 'AI & DS', 'ECE', 'EEE', 'Mechanical', 'Civil', 'Other'];
const ALUMNI_BATCHES = ['2010', '2011', '2012', '2013', '2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'];

export default function AlumniPage() {
  const { toast } = useToast();
  const [regForm, setRegForm] = useState({ name: '', batch: '', dept: '', email: '', phone: '', linkedin: '' });
  const [regSubmitted, setRegSubmitted] = useState(false);
  const [regSaving, setRegSaving] = useState(false);

  const handleAlumniReg = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regForm.name || !regForm.batch || !regForm.dept || !regForm.email || !regForm.phone) {
      toast({ description: 'Please fill in all required fields.' });
      return;
    }
    setRegSaving(true);
    try {
      await submitAlumniRegistration(regForm);
      setRegSubmitted(true);
      toast({ description: '✅ Alumni registration submitted!' });
    } catch {
      toast({ description: '❌ Submission failed. Please try again.' });
    } finally {
      setRegSaving(false);
    }
  };

  return (
    <>
      {/* Alumni About & Vision */}
      <section className="py-20 bg-gradient-to-br from-[#0A2342] via-[#0d2e54] to-[#1a3a6b] pt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-[#F4B400] text-xs font-bold tracking-widest uppercase mb-2">Alumni Network</p>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">Our Alumni</h2>
            <div className="flex justify-center gap-2 items-center mb-4">
              <div className="h-px w-16 bg-[#F4B400]" />
              <div className="w-2 h-2 rounded-full bg-[#F4B400]" />
              <div className="h-px w-16 bg-[#F4B400]" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
              <h3 className="text-[#F4B400] font-bold text-sm tracking-widest uppercase mb-3">About the Network</h3>
              <p className="text-white/75 text-sm leading-relaxed">
                The CIT NCC Alumni Network is a vibrant community of former cadets who have carried the values of discipline, leadership, and service into diverse fields — defence, technology, academia, civil services, and entrepreneurship. Our alumni continue to inspire and guide current cadets.
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
              <h3 className="text-[#F4B400] font-bold text-sm tracking-widest uppercase mb-3">Our Vision</h3>
              <p className="text-white/75 text-sm leading-relaxed">
                To build a lifelong, connected community of NCC alumni that fosters mentorship, professional networking, and continued contribution to the NCC mission of nation-building and youth development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Alumni Directory */}
      <section className="py-20 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-black text-[#0A2342] mb-3">Alumni Directory</h2>
            <div className="flex justify-center gap-2 items-center mb-4">
              <div className="h-px w-16 bg-[#F4B400]" />
              <div className="w-2 h-2 rounded-full bg-[#F4B400]" />
              <div className="h-px w-16 bg-[#F4B400]" />
            </div>
          </div>

          <AlumniDirectory />
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Events */}
      <EventsSection />

      {/* Alumni Registration */}
      <section className="py-20 bg-[#F5F7FA]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="text-[#D62828] text-xs font-bold tracking-widest uppercase mb-2">Join the Network</p>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0A2342] mb-3">Alumni Registration</h2>
            <div className="flex justify-center gap-2 items-center mb-4">
              <div className="h-px w-16 bg-[#F4B400]" />
              <div className="w-2 h-2 rounded-full bg-[#F4B400]" />
              <div className="h-px w-16 bg-[#F4B400]" />
            </div>
            <p className="text-[#0A2342]/60 text-sm">Register to connect with fellow alumni and stay updated on events.</p>
          </div>

          {regSubmitted ? (
            <div className="bg-white rounded-3xl p-10 shadow-xl border border-[#F4B400]/20 text-center">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-black text-[#0A2342] mb-2">Registration Complete!</h3>
              <p className="text-[#0A2342]/60 text-sm">Thank you for registering. We'll be in touch soon.</p>
            </div>
          ) : (
            <form onSubmit={handleAlumniReg} className="bg-white rounded-3xl shadow-md border border-[#0A2342]/8 p-6 sm:p-8 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-[#0A2342]/70 text-sm">Full Name *</Label>
                  <Input value={regForm.name} onChange={(e) => setRegForm((f) => ({ ...f, name: e.target.value }))} placeholder="Your name" className="border-[#0A2342]/15 focus:border-[#F4B400]" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#0A2342]/70 text-sm">Batch Year *</Label>
                  <Select value={regForm.batch} onValueChange={(v) => setRegForm((f) => ({ ...f, batch: v }))}>
                    <SelectTrigger className="border-[#0A2342]/15 focus:border-[#F4B400]"><SelectValue placeholder="Select batch" /></SelectTrigger>
                    <SelectContent>
                      {ALUMNI_BATCHES.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#0A2342]/70 text-sm">Department *</Label>
                  <Select value={regForm.dept} onValueChange={(v) => setRegForm((f) => ({ ...f, dept: v }))}>
                    <SelectTrigger className="border-[#0A2342]/15 focus:border-[#F4B400]"><SelectValue placeholder="Select dept" /></SelectTrigger>
                    <SelectContent>
                      {ALUMNI_DEPTS.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#0A2342]/70 text-sm">Email *</Label>
                  <Input type="email" value={regForm.email} onChange={(e) => setRegForm((f) => ({ ...f, email: e.target.value }))} placeholder="your@email.com" className="border-[#0A2342]/15 focus:border-[#F4B400]" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#0A2342]/70 text-sm">Phone *</Label>
                  <Input type="tel" value={regForm.phone} onChange={(e) => setRegForm((f) => ({ ...f, phone: e.target.value }))} placeholder="10-digit number" className="border-[#0A2342]/15 focus:border-[#F4B400]" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#0A2342]/70 text-sm">LinkedIn (optional)</Label>
                  <Input value={regForm.linkedin} onChange={(e) => setRegForm((f) => ({ ...f, linkedin: e.target.value }))} placeholder="linkedin.com/in/..." className="border-[#0A2342]/15 focus:border-[#F4B400]" />
                </div>
              </div>
              <Button type="submit" disabled={regSaving} size="lg" className="w-full bg-[#0A2342] hover:bg-[#D62828] text-white font-bold transition-colors disabled:opacity-50">
                {regSaving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                {regSaving ? 'Submitting...' : 'Register as Alumni'}
              </Button>
            </form>
          )}
        </div>
      </section>

      {/* NCC Registration */}
      <JoinSection />
    </>
  );
}

function AlumniDirectory() {
  const [search, setSearch] = useState('');
  const [dept, setDept] = useState('All Departments');
  const [batch, setBatch] = useState('All Batches');

  const filtered = ALUMNI.filter((a) => {
    const q = search.toLowerCase();
    const matchSearch = !q || a.name.toLowerCase().includes(q) || a.role.toLowerCase().includes(q) || a.achievement.toLowerCase().includes(q);
    const matchDept = dept === 'All Departments' || a.dept === dept;
    const matchBatch = batch === 'All Batches' || a.batch === batch;
    return matchSearch && matchDept && matchBatch;
  });

  return (
    <>
      <div className="flex flex-col sm:flex-row gap-3 mb-8 max-w-2xl mx-auto">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0A2342]/40" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search alumni..."
            className="pl-9 bg-white border-[#0A2342]/15 focus:border-[#F4B400]"
          />
        </div>
        <Select value={dept} onValueChange={setDept}>
          <SelectTrigger className="w-full sm:w-44 bg-white border-[#0A2342]/15">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {DEPTS.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={batch} onValueChange={setBatch}>
          <SelectTrigger className="w-full sm:w-32 bg-white border-[#0A2342]/15">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {BATCHES.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-[#0A2342]/40">No alumni found matching your filters.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((a) => (
            <div
              key={a.name}
              className="bg-white rounded-2xl p-5 shadow-sm border border-[#0A2342]/8 hover:shadow-lg hover:border-[#F4B400]/40 hover:-translate-y-1 transition-all duration-200"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-[#0A2342] flex items-center justify-center text-2xl flex-shrink-0">
                  {a.emoji}
                </div>
                <div className="min-w-0">
                  <p className="text-[#0A2342] font-bold text-sm truncate">{a.name}</p>
                  <p className="text-[#0A2342]/50 text-xs">{a.dept} · {a.batch}</p>
                </div>
              </div>
              <p className="text-[#0A2342]/80 text-xs font-semibold mb-1">{a.role}</p>
              <div className="flex items-start gap-1.5 mt-2 pt-2 border-t border-[#0A2342]/8">
                <span className="text-[#F4B400] text-xs">🏅</span>
                <p className="text-[#0A2342]/60 text-xs leading-relaxed">{a.achievement}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
