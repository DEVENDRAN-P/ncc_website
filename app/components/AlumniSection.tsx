import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search } from 'lucide-react';

const ALUMNI = [
  { name: 'Maj. Suresh Rajan',     batch: '2010', dept: 'Mechanical', role: 'Indian Army Officer',          achievement: 'RDC 2010, Best Cadet Award',          emoji: '🪖' },
  { name: 'Cdr. Priya Nair',       batch: '2012', dept: 'ECE',        role: 'Defence Officer',               achievement: 'NIC Gold Medalist',                   emoji: '⚓' },
  { name: 'Dr. Arun Krishnamurthy',batch: '2014', dept: 'CSE',        role: 'IIT Research Scholar',          achievement: 'TSC Participant 2014',                emoji: '🎓' },
  { name: 'Capt. Deepa Pillai',    batch: '2016', dept: 'EEE',        role: 'Indian Air Force',              achievement: 'Best Cadet Award',                   emoji: '✈️' },
  { name: 'Ranjit Mohan',          batch: '2018', dept: 'Civil',      role: 'UPSC (IPS) Officer',            achievement: 'State Level Drill Champion',         emoji: '⭐' },
  { name: 'Ananya Selvam',         batch: '2019', dept: 'AI & DS',    role: 'Product Manager, Infosys',      achievement: 'Social Service Excellence Award',    emoji: '💼' },
  { name: 'Karthik Balu',          batch: '2020', dept: 'CSE',        role: 'Software Engineer, Google',     achievement: 'RDC 2020 Selection',                 emoji: '💻' },
  { name: 'Nithya Ramesh',         batch: '2021', dept: 'ECE',        role: 'PhD Scholar, NIT Trichy',       achievement: 'Blood Donation Champion',            emoji: '🔬' },
];

const DEPTS = ['All Departments', 'CSE', 'AI & DS', 'ECE', 'EEE', 'Mechanical', 'Civil'];
const BATCHES = ['All Batches', '2010', '2012', '2014', '2016', '2018', '2019', '2020', '2021'];

export default function AlumniSection() {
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
    <section id="alumni" className="py-20 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-[#D62828] text-xs font-bold tracking-widest uppercase mb-2">Alumni Network</p>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0A2342] mb-3">Our Distinguished Alumni</h2>
          <div className="flex justify-center gap-2 items-center mb-4">
            <div className="h-px w-16 bg-[#F4B400]" />
            <div className="w-2 h-2 rounded-full bg-[#F4B400]" />
            <div className="h-px w-16 bg-[#F4B400]" />
          </div>
          <p className="text-[#0A2342]/60 max-w-xl mx-auto text-sm">
            A community of former cadets connected by shared values of discipline, service, and pride.
          </p>
        </div>

        {/* Filters */}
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

        {/* Grid */}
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
      </div>
    </section>
  );
}
