import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Shield, CheckCircle, Loader2 } from 'lucide-react';
import { submitCadetRegistration } from '@/lib/firestoreService';

const DEPTS = ['CSE', 'AI & DS', 'ECE', 'EEE', 'Mechanical', 'Civil', 'Other'];
const YEARS = ['I Year', 'II Year', 'III Year', 'IV Year'];
const WINGS = ['Army Wing', 'No Preference'];

type FormData = {
  name: string; regno: string; dept: string; year: string;
  email: string; mobile: string; gender: string; wing: string;
};

const EMPTY: FormData = { name: '', regno: '', dept: '', year: '', email: '', mobile: '', gender: '', wing: '' };

export default function JoinSection() {
  const { toast } = useToast();
  const [form, setForm] = useState<FormData>(EMPTY);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  const set = (k: keyof FormData, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: '' }));
  };

  const validate = () => {
    const e: Partial<FormData> = {};
    if (!form.name.trim())   e.name   = 'Name is required';
    if (!form.regno.trim())  e.regno  = 'Register number is required';
    if (!form.dept)          e.dept   = 'Select department';
    if (!form.year)          e.year   = 'Select year';
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Valid email required';
    if (!form.mobile.match(/^\d{10}$/))                   e.mobile = '10-digit mobile number required';
    if (!form.gender)        e.gender = 'Select gender';
    if (!form.wing)          e.wing   = 'Select wing preference';
    return e;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSaving(true);
    try {
      await submitCadetRegistration({
        name: form.name,
        regno: form.regno,
        dept: form.dept,
        year: form.year,
        email: form.email,
        mobile: form.mobile,
        gender: form.gender,
        wing: form.wing,
      });
      setSubmitted(true);
      toast({ description: 'Registration submitted! We will contact you shortly.' });
    } catch {
      toast({ description: 'Failed to submit registration. Please try again.' });
    } finally {
      setSaving(false);
    }
  };

  const reset = () => { setForm(EMPTY); setErrors({}); setSubmitted(false); };

  if (submitted) {
    return (
      <section id="join" className="py-20 bg-[#F8FAFC]">
        <div className="max-w-lg mx-auto px-4 text-center">
          <div className="bg-white rounded-3xl p-10 shadow-lg border border-[#D4A017]/20">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-black text-[#0B2E59] mb-2">Registration Submitted!</h2>
            <p className="text-[#1F2937]/60 mb-6">Thank you, <strong>{form.name}</strong>! Your application for {form.wing} has been received. Our NCC officer will contact you at {form.email}.</p>
            <Button onClick={reset} className="bg-[#0B2E59] hover:bg-[#0B2E59]/90 text-white">Submit Another</Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="join" className="section-padding bg-[#F8FAFC]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <p className="section-label">Enroll Now</p>
          <h2 className="section-title">Join NCC</h2>
          <div className="flex justify-center items-center gap-2 mb-4">
            <div className="h-px w-16 bg-[#D4A017]/30" />
            <div className="w-2 h-2 rounded-full bg-[#D4A017]" />
            <div className="h-px w-16 bg-[#D4A017]/30" />
          </div>
          <p className="section-subtitle">Fill the form below to register your interest in joining the National Cadet Corps at CIT.</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6 sm:p-8 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Name */}
            <div className="sm:col-span-2 space-y-1.5">
              <Label className="text-[#1F2937]/70 text-sm">Full Name *</Label>
              <Input value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Your full name" className="border-gray-200 focus:border-[#D4A017] focus:ring-[#D4A017]/20 rounded-xl" />
              {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
            </div>

            {/* Register No */}
            <div className="space-y-1.5">
              <Label className="text-[#1F2937]/70 text-sm">Register Number *</Label>
              <Input value={form.regno} onChange={(e) => set('regno', e.target.value)} placeholder="e.g. 2022001001" className="border-gray-200 focus:border-[#D4A017] focus:ring-[#D4A017]/20 rounded-xl" />
              {errors.regno && <p className="text-red-500 text-xs">{errors.regno}</p>}
            </div>

            {/* Department */}
            <div className="space-y-1.5">
              <Label className="text-[#1F2937]/70 text-sm">Department *</Label>
              <Select value={form.dept} onValueChange={(v) => set('dept', v)}>
                <SelectTrigger className="border-gray-200 focus:border-[#D4A017] rounded-xl">
                  <SelectValue placeholder="Select department" />
                </SelectTrigger>
                <SelectContent>
                  {DEPTS.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                </SelectContent>
              </Select>
              {errors.dept && <p className="text-red-500 text-xs">{errors.dept}</p>}
            </div>

            {/* Year */}
            <div className="space-y-1.5">
              <Label className="text-[#1F2937]/70 text-sm">Year *</Label>
              <Select value={form.year} onValueChange={(v) => set('year', v)}>
                <SelectTrigger className="border-gray-200 focus:border-[#D4A017] rounded-xl">
                  <SelectValue placeholder="Select year" />
                </SelectTrigger>
                <SelectContent>
                  {YEARS.map((y) => <SelectItem key={y} value={y}>{y}</SelectItem>)}
                </SelectContent>
              </Select>
              {errors.year && <p className="text-red-500 text-xs">{errors.year}</p>}
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <Label className="text-[#1F2937]/70 text-sm">Email *</Label>
              <Input type="email" value={form.email} onChange={(e) => set('email', e.target.value)} placeholder="your@email.com" className="border-gray-200 focus:border-[#D4A017] focus:ring-[#D4A017]/20 rounded-xl" />
              {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
            </div>

            {/* Mobile */}
            <div className="space-y-1.5">
              <Label className="text-[#1F2937]/70 text-sm">Mobile Number *</Label>
              <Input type="tel" value={form.mobile} onChange={(e) => set('mobile', e.target.value)} placeholder="10-digit number" className="border-gray-200 focus:border-[#D4A017] focus:ring-[#D4A017]/20 rounded-xl" />
              {errors.mobile && <p className="text-red-500 text-xs">{errors.mobile}</p>}
            </div>

            {/* Gender */}
            <div className="space-y-2">
              <Label className="text-[#1F2937]/70 text-sm">Gender *</Label>
              <RadioGroup value={form.gender} onValueChange={(v) => set('gender', v)} className="flex gap-6">
                {['Male', 'Female', 'Other'].map((g) => (
                  <div key={g} className="flex items-center gap-2">
                    <RadioGroupItem value={g} id={`g-${g}`} className="border-gray-300 text-[#D4A017]" />
                    <Label htmlFor={`g-${g}`} className="text-[#1F2937]/70 text-sm cursor-pointer">{g}</Label>
                  </div>
                ))}
              </RadioGroup>
              {errors.gender && <p className="text-red-500 text-xs">{errors.gender}</p>}
            </div>

            {/* Wing */}
            <div className="space-y-1.5">
              <Label className="text-[#1F2937]/70 text-sm">Wing Preference *</Label>
              <Select value={form.wing} onValueChange={(v) => set('wing', v)}>
                <SelectTrigger className="border-gray-200 focus:border-[#D4A017] rounded-xl">
                  <SelectValue placeholder="Select wing" />
                </SelectTrigger>
                <SelectContent>
                  {WINGS.map((w) => <SelectItem key={w} value={w}>{w}</SelectItem>)}
                </SelectContent>
              </Select>
              {errors.wing && <p className="text-red-500 text-xs">{errors.wing}</p>}
            </div>
          </div>

          <Button type="submit" disabled={saving} size="lg" className="w-full bg-[#0B2E59] hover:bg-[#0B2E59]/90 text-white font-bold text-base rounded-xl transition-colors disabled:opacity-50 h-12">
            {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Shield className="w-4 h-4 mr-2" />}
            {saving ? 'Submitting...' : 'Submit Registration'}
          </Button>
        </form>
      </div>
    </section>
  );
}
