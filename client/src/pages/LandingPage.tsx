import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, ArrowRight, Check, Clock, Shield, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation, useSearch } from "wouter";

const HEADLINE_MAP: Record<string, { headline: string; subhead: string; banner: string }> = {
  jobs: {
    banner: "OFFICIAL INCOME STABILITY ASSESSMENT",
    headline: "Most families feel safe… until the paycheck stops.",
    subhead: "AI layoffs and automation don't just cause stress—they cause collapse. This 60-second check reveals your household's true survival timeline."
  },
  medical: {
    banner: "OFFICIAL HEALTH COST EXPOSURE CHECK",
    headline: "Most families feel safe… until one diagnosis bankrupts them.",
    subhead: "The system is rigged to drain your savings. This 60-second check reveals exactly how vulnerable your household is right now."
  },
  groceries: {
    banner: "OFFICIAL SUPPLY CHAIN VULNERABILITY TEST",
    headline: "Most families feel safe… until the shelves go empty.",
    subhead: "Inflation is just the warning shot. The real crisis is scarcity. This 60-second check reveals if your household is prepared to survive."
  },
  default: {
    banner: "OFFICIAL HOUSEHOLD STABILITY ASSESSMENT",
    headline: "Most families feel \"safe\"… until the system breaks.",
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
      
      {/* DYNAMIC BANNER */}
      <div className="bg-gray-900 text-white py-3 px-4 text-center text-xs md:text-sm font-bold tracking-wide shadow-md">
        <span className="flex items-center justify-center gap-2">
          <Shield className="w-4 h-4 text-green-400" />
          {copy.banner}
        </span>
      </div>

      <main className="flex-grow flex flex-col items-center justify-center p-6 md:p-12 max-w-4xl mx-auto w-full">
        
        {/* LIVE COUNTER */}
        <div className="mb-6 bg-blue-50 border border-blue-100 text-blue-800 px-4 py-1.5 rounded-full text-sm font-semibold flex items-center gap-2 shadow-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          {count.toLocaleString()} people have taken this assessment in the last 30 days
        </div>

        {/* HEADLINE - Tight & Punchy */}
        <h1 className="text-3xl md:text-5xl font-extrabold text-center leading-tight md:leading-[0.95] tracking-tight mb-4 text-gray-900">
          {copy.headline}
        </h1>

        {/* SUBHEAD - Agitate Pain */}
        <p className="text-lg text-gray-800 font-medium text-center leading-snug mb-8">
          {copy.subhead}
        </p>

        {/* CTA BUTTON - Simplified & Direct */}
        <Button 
          onClick={() => window.location.href = "/quiz"}
          className="w-full md:w-auto md:min-w-[400px] bg-red-600 hover:bg-red-700 text-white font-black text-2xl py-8 rounded-xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all flex items-center justify-center gap-3 mb-6 group"
        >
          CHECK MY SURVIVAL SCORE
          <ArrowRight className="w-7 h-7 group-hover:translate-x-1 transition-transform" />
        </Button>

        {/* TRUST BADGES - Horizontal to save space */}
        <div className="flex items-center justify-center gap-4 text-xs text-gray-500 font-medium mb-8">
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> 60 Seconds</span>
          <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> 100% Private</span>
          <span className="flex items-center gap-1"><Users className="w-3 h-3" /> 500k+ Taken</span>
        </div>

        {/* AUTHORITY BAR */}
        <div className="mb-10 text-center">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Research Data Compiled From:</p>
          <img 
            src="/images/authority-bar.png" 
            alt="Research Data Sources" 
            className="h-10 md:h-12 mx-auto grayscale hover:grayscale-0 transition-all duration-500"
          />
        </div>

        {/* SOCIAL PROOF - Compact Card */}
        <Card className="bg-gray-50 border-none shadow-inner w-full">
          <CardContent className="p-4 flex items-start gap-3">
            <img src="/images/testimonial-1.jpg" alt="User" className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm" />
            <div>
              <div className="flex text-yellow-400 mb-1">
                {[1,2,3,4,5].map(i => <StarIcon key={i} className="w-3 h-3 fill-current" />)}
              </div>
              <p className="text-sm text-gray-700 italic leading-tight">
                "I thought I was ready. This quiz showed me a huge gap in my water storage. Fixed it immediately!"
              </p>
              <p className="text-xs text-gray-500 font-bold mt-1">- Sarah M., Ohio</p>
            </div>
          </CardContent>
        </Card>

      </main>

      {/* FOOTER - Minimal */}
      <footer className="py-4 text-center text-[10px] text-gray-400">
        &copy; 2025 4-Foot Farm Blueprint. All rights reserved.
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
