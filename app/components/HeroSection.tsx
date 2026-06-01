import { Shield, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

function GeometricShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Large pentagon */}
      <div
        className="ncc-shape-1 absolute top-[10%] left-[5%] w-32 h-32 border-4 border-[#F4B400]/30 rounded-lg"
        style={{ clipPath: 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)' }}
      />
      {/* Diamond */}
      <div className="ncc-shape-2 absolute top-[20%] right-[8%] w-24 h-24 border-4 border-[#D62828]/25 rotate-45" />
      {/* Circle */}
      <div className="ncc-shape-3 absolute bottom-[30%] left-[12%] w-16 h-16 rounded-full border-4 border-white/15" />
      {/* Triangle */}
      <div
        className="ncc-shape-4 absolute top-[55%] right-[15%] w-20 h-20 border-4 border-[#F4B400]/20"
        style={{ clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)' }}
      />
      {/* Small square */}
      <div className="ncc-shape-5 absolute top-[70%] left-[25%] w-12 h-12 border-2 border-[#D62828]/20 rotate-12" />
      {/* Hexagon */}
      <div
        className="ncc-shape-1 absolute top-[35%] left-[40%] w-10 h-10 border-2 border-white/10"
        style={{ clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)' }}
      />
      {/* Gradient circles glow */}
      <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] rounded-full bg-[#D62828]/10 blur-3xl" />
      <div className="absolute bottom-[-80px] left-[-80px] w-[400px] h-[400px] rounded-full bg-[#F4B400]/8 blur-3xl" />
    </div>
  );
}

function LogoBadge({ label, sub, src }: { label: string; sub: string; src: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white/10 border-2 border-[#F4B400]/50 backdrop-blur-sm flex items-center justify-center shadow-xl p-2">
        <img src={src} alt={label} className="w-full h-full object-contain" />
      </div>
      <span className="text-[#F4B400] font-bold text-sm tracking-widest">{label}</span>
      <span className="text-white/60 text-xs">{sub}</span>
    </div>
  );
}

export default function HeroSection() {
  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0A2342 0%, #0d2e54 40%, #1a3a6b 70%, #0A2342 100%)' }}
    >
      <GeometricShapes />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 sm:px-6 max-w-4xl mx-auto">
        {/* Logos Row */}
        <div className="flex items-center gap-8 sm:gap-16 mb-8 sm:mb-10 fade-in-up">
          <LogoBadge label="CIT" sub="Chennai Institute of Technology" src="/cit-logo.svg" />
          <div className="flex flex-col items-center gap-1">
            <div className="w-1 h-12 w-px bg-[#F4B400]/30" />
          </div>
          <LogoBadge label="NCC" sub="National Cadet Corps" src="/ncc-logo.svg" />
        </div>

        {/* Main heading */}
        <h1 className="fade-in-up-delay-1 text-5xl sm:text-7xl lg:text-8xl font-black text-white tracking-tight leading-none mb-4">
          CIT{' '}
          <span
            className="text-transparent"
            style={{
              WebkitTextStroke: '2px #F4B400',
              textShadow: '0 0 40px rgba(244,180,0,0.3)',
            }}
          >
            NCC
          </span>
        </h1>

        {/* Gold divider */}
        <div className="fade-in-up-delay-1 flex items-center gap-3 mb-4">
          <div className="h-px w-12 bg-[#F4B400]" />
          <div className="w-2 h-2 rounded-full bg-[#F4B400]" />
          <div className="h-px w-12 bg-[#F4B400]" />
        </div>

        {/* Subtitle */}
        <p className="fade-in-up-delay-2 text-lg sm:text-2xl font-light text-white/80 tracking-widest uppercase mb-2">
          Discipline
          <span className="text-[#F4B400] mx-2">•</span>
          Leadership
          <span className="text-[#F4B400] mx-2">•</span>
          Patriotism
        </p>

        <p className="fade-in-up-delay-2 text-white/50 text-sm sm:text-base mb-10 max-w-md">
          Shaping Tomorrow's Leaders at Chennai Institute of Technology
        </p>

        {/* CTA Buttons */}
        <div className="fade-in-up-delay-3 flex flex-col sm:flex-row gap-4 items-center">
          <Button
            size="lg"
            className="bg-[#D62828] hover:bg-[#b52020] text-white font-semibold px-8 py-3 text-base shadow-lg shadow-red-900/30 hover:shadow-red-900/50 transition-all duration-300 hover:-translate-y-0.5"
            onClick={() => scrollToSection('#join')}
          >
            <Shield className="w-4 h-4 mr-2" />
            Join NCC
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-[#F4B400] text-[#F4B400] bg-transparent hover:bg-[#F4B400] hover:text-[#0A2342] font-semibold px-8 py-3 text-base transition-all duration-300 hover:-translate-y-0.5"
            onClick={() => scrollToSection('#activities')}
          >
            Explore Activities
          </Button>
        </div>

        {/* Stats row */}
        <div className="fade-in-up-delay-3 flex gap-8 sm:gap-16 mt-14 pt-8 border-t border-white/10">
          {[
            { value: '500+', label: 'Cadets' },
            { value: '20+', label: 'RDC Cadets' },
            { value: '15+', label: 'National Awards' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-[#F4B400]">{stat.value}</div>
              <div className="text-white/60 text-xs sm:text-sm mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/40">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </div>
    </section>
  );
}
