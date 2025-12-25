import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, ArrowRight, Check, Clock, Shield, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation, useSearch } from "wouter";

const HEADLINE_MAP: Record<string, { headline: React.ReactNode; subhead: string; banner: string }> = {
  jobs: {
    banner: "OFFICIAL INCOME STABILITY ASSESSMENT",
    headline: <>Most Families Feel Safe… Until The <span className="bg-yellow-200 px-1">Paycheck Stops.</span></>,
    subhead: "AI layoffs and automation don't just cause stress—they cause collapse. This 60-second check reveals your household's true survival timeline."
  },
  medical: {
    banner: "OFFICIAL HEALTH COST EXPOSURE CHECK",
    headline: <>Most Families Feel Safe… Until One <span className="bg-yellow-200 px-1">Diagnosis Bankrupts Them.</span></>,
    subhead: "The system is rigged to drain your savings. This 60-second check reveals exactly how vulnerable your household is right now."
  },
  groceries: {
    banner: "OFFICIAL SUPPLY CHAIN VULNERABILITY TEST",
    headline: <>Most Families Feel Safe… Until The <span className="bg-yellow-200 px-1">Shelves Go Empty.</span></>,
    subhead: "Inflation is just the warning shot. The real crisis is scarcity. This 60-second check reveals if your household is prepared to survive."
  },
  default: {
    banner: "OFFICIAL HOUSEHOLD STABILITY ASSESSMENT",
    headline: <>Most Families Feel "Safe"… Until The <span className="bg-yellow-200 px-1">System Breaks.</span></>,
    subhead: "You are likely far more vulnerable than you think. This 60-second check reveals your household's true survival score."
  }
};

export default function LandingPage() {
  const [_, setLocation] = useLocation();
  const search = useSearch();
  const params = new URLSearchParams(search);
  const key = params.get("h") || "default";
  const copy = HEADLINE_MAP[key] || HEADLINE_MAP.default;

  // Live Counter Logic
  const [count, setCount] = useState(107482);
  useEffect(() => {
    const interval = setInterval(() => {
      setCount(c => c + Math.floor(Math.random() * 3));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 flex flex-col">
      
      {/* DYNAMIC BANNER - Replaced with Live Counter */}
      <div className="bg-blue-50 border-b border-blue-100 text-blue-900 py-2 px-2 text-center text-[10px] md:text-sm font-bold tracking-wide shadow-sm">
        <span className="flex items-center justify-center gap-1.5">
          <span className="relative flex h-1.5 w-1.5 md:h-2 md:w-2 flex-shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-full w-full bg-green-600"></span>
          </span>
          <span>{count.toLocaleString()} people have taken this assessment in the last 30 days</span>
        </span>
      </div>

      <main className="flex-grow flex flex-col items-center justify-center p-6 md:p-12 max-w-4xl mx-auto w-full">

        {/* HEADLINE - Tight & Punchy */}
        <h1 className="text-3xl md:text-5xl font-extrabold text-center leading-tight md:leading-[0.95] tracking-tight mb-4 text-gray-900">
          {copy.headline}
        </h1>

        {/* SUBHEAD - Agitate Pain */}
        <p className="text-lg text-gray-800 font-medium text-center leading-snug mb-8">
          {copy.subhead}
        </p>

        {/* URGENCY BADGE */}
        <div className="flex items-center justify-center gap-2 mb-3 animate-pulse">
          <span className="bg-red-100 text-red-700 text-[10px] font-bold px-2 py-0.5 rounded border border-red-200 uppercase tracking-wider flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping"></span>
            High Traffic Warning
          </span>
        </div>

        {/* CTA BUTTON - Pulse Effect & Hypnotic */}
        <div className="relative group w-full md:w-auto px-2">
          <div className="absolute -inset-1 bg-red-500 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
          <Button 
            onClick={() => window.location.href = "/quiz"}
            className="relative w-full md:w-auto md:min-w-[400px] bg-red-600 hover:bg-red-700 text-white font-black text-lg md:text-2xl py-6 md:py-8 h-auto whitespace-normal leading-tight rounded-xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all flex items-center justify-center gap-2 md:gap-3 mb-6 group animate-[pulse_3s_ease-in-out_infinite]"
          >
            TAP HERE TO CHECK YOUR SCORE 👆
          </Button>
        </div>

        {/* TRUST BADGES - Horizontal to save space */}
        <div className="flex items-center justify-center gap-4 text-xs text-gray-500 font-medium mb-8">
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> 60 Seconds</span>
          <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> 100% Private</span>
          <span className="flex items-center gap-1"><Users className="w-3 h-3" /> 500k+ Taken</span>
        </div>

        {/* AUTHORITY BAR */}
        <div className="mb-12 text-center w-full">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Research Data Compiled From:</p>
          <img 
            src="/images/authority-bar-real.png" 
            alt="FEMA, USDA, World Economic Forum" 
            className="w-full max-w-xl mx-auto opacity-80 hover:opacity-100 transition-all duration-500 mb-2"
          />
          <p className="text-[9px] text-gray-400 italic leading-tight max-w-lg mx-auto">
            The organizations listed above are cited for research data purposes only. This site is not affiliated with, endorsed by, or sponsored by these entities.
          </p>
        </div>

        {/* SOCIAL PROOF - Compact Card */}
        <Card className="bg-gray-50 border-none shadow-inner w-full mb-8">
          <CardContent className="p-4 flex items-start gap-3">
            <img src="/images/testimonial-1.jpg" alt="User" className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm" />
            <div>
              <div className="flex text-yellow-400 mb-1">
                {[1,2,3,4,5].map(i => <StarIcon key={i} className="w-3 h-3 fill-current" />)}
              </div>
              <p className="text-sm text-gray-700 italic leading-tight">
                "I honestly thought we were prepared. This assessment found three critical blind spots I never even considered. Better to know now than when it's too late."
              </p>
              <p className="text-xs text-gray-500 font-bold mt-1">- Sarah M., Ohio</p>
            </div>
          </CardContent>
        </Card>

      </main>

      {/* EXACT REPLICATED FOOTER */}
      <footer className="bg-white border-t border-gray-100 py-10 mt-auto text-center">
        <div className="container mx-auto px-4 max-w-5xl">
          
          {/* Copyright Line */}
          <p className="text-xs text-gray-500 mb-6">
            &copy; 2025 Gravitational Media Partners LLC x Part of The Brain2 Project. All rights reserved.
          </p>

          {/* Main Links */}
          <div className="flex flex-wrap justify-center gap-6 text-xs text-green-600 font-medium mb-4">
            <a href="#" className="hover:underline">Home</a>
            <a href="#" className="hover:underline">Site References</a>
            <a href="#" className="hover:underline">Support</a>
            <a href="#" className="hover:underline">Contact</a>
          </div>

          {/* Legal Links */}
          <div className="flex flex-wrap justify-center gap-6 text-xs text-green-600 font-medium mb-8">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
            <a href="#" className="hover:underline">Affiliate Disclaimer</a>
            <a href="#" className="hover:underline">Earnings Disclaimer</a>
          </div>

          {/* Portfolio Sites */}
          <div className="flex flex-wrap justify-center items-center gap-4 text-[10px] text-gray-400 mb-8 border-t border-b border-gray-50 py-4">
            <span className="font-semibold text-gray-500">Portfolio sites:</span>
            <a href="#" className="hover:text-green-600 transition-colors">Self Reliance Report</a>
            <span className="text-gray-300">|</span>
            <a href="#" className="hover:text-green-600 transition-colors">American Downfall</a>
            <span className="text-gray-300">|</span>
            <a href="#" className="hover:text-green-600 transition-colors">Seven Nutrition</a>
            <span className="text-gray-300">|</span>
            <a href="#" className="hover:text-green-600 transition-colors">Freedom Health Daily</a>
          </div>

          {/* Disclaimer Text */}
          <p className="text-[10px] text-gray-400 leading-relaxed max-w-3xl mx-auto italic">
            Results vary. Gardening outcomes depend on climate, effort, and Inputs. The chief editor of this website uses an alias.
          </p>
        </div>
      </footer>
    </div>
  );
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}
