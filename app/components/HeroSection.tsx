import { Shield, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import BrandText from './BrandText';

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="relative pt-20 lg:pt-24 overflow-hidden bg-white">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">
        <div className="flex flex-col items-center text-center">
          {/* Logos */}
          <div className="flex items-center gap-6 sm:gap-10 mb-8 fade-in-up">
            <div className="flex flex-col items-center gap-2">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center p-3">
                <img src="/cit-logo.png" alt="CIT" className="w-full h-full object-contain" />
              </div>
              <span className="text-[#D4A017] font-bold text-xs sm:text-sm tracking-wider">CIT</span>
              <span className="text-[#6B7280] text-[10px] sm:text-xs -mt-1">Chennai Institute of Technology</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center p-3">
                <img src="/ncc-logo-.png" alt="NCC" className="w-full h-full object-contain" />
              </div>
              <span className="text-[#D4A017] font-bold text-xs sm:text-sm tracking-wider">NCC</span>
              <span className="text-[#6B7280] text-[10px] sm:text-xs -mt-1">National Cadet Corps</span>
            </div>
          </div>

          {/* Main heading */}
          <h1 className="fade-in-up-delay-1 text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight mb-4">
            <BrandText />
          </h1>

          {/* Gold divider */}
          <div className="fade-in-up-delay-1 gold-divider w-32 mb-5" />

          {/* Subtitle */}
          <p className="fade-in-up-delay-2 text-base sm:text-lg text-[#6B7280] max-w-xl mb-8 leading-relaxed">
            Shaping Tomorrow's Leaders at Chennai Institute of Technology — since 2001
          </p>

          {/* CTA Buttons */}
          <div className="fade-in-up-delay-3 flex flex-col sm:flex-row gap-4 items-center">
            <Button
              size="lg"
              className="bg-[#0B2E59] hover:bg-[#0B2E59]/90 text-white font-semibold px-8 text-base rounded-xl shadow-lg shadow-[#0B2E59]/20 hover:shadow-[#0B2E59]/30 transition-all duration-300 h-12"
              onClick={() => navigate('/join')}
            >
              <Shield className="w-4 h-4 mr-2" />
              Join NCC
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-[#0B2E59]/20 text-[#0B2E59] hover:bg-[#0B2E59]/5 font-semibold px-8 text-base rounded-xl transition-all duration-300 h-12"
              onClick={() => navigate('/activities')}
            >
              Explore Activities
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          {/* Stats row */}
          <div className="fade-in-up-delay-3 flex gap-8 sm:gap-16 mt-12 pt-8 border-t border-[#0B2E59]/10 w-full max-w-lg mx-auto">
            {[
              { value: '500+', label: 'Cadets Trained' },
              { value: '20+', label: 'RDC Cadets' },
              { value: '15+', label: 'National Awards' },
            ].map((stat) => (
              <div key={stat.label} className="text-center flex-1">
                <div className="text-2xl sm:text-3xl font-bold text-[#D4A017]">{stat.value}</div>
                <div className="text-[#6B7280] text-xs sm:text-sm mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
