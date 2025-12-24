import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, ArrowRight, Check, Clock, Shield, Users } from "lucide-react";
import { useLocation, useSearch } from "wouter";

const HEADLINE_MAP: Record<string, { headline: string; subhead: string }> = {
  jobs: {
    headline: "Most families feel fine… until a job disappears.",
    subhead: "AI layoffs and automation can turn stability into stress fast. This 60-second check shows where you're exposed — and what you can do today."
  },
  medical: {
    headline: "Most families feel fine… until medical costs change everything.",
    subhead: "Medicare changes and surprise bills add up fast. This 60-second check shows where you're exposed — and what to do next."
  },
  groceries: {
    headline: "Most families feel fine… until grocery prices spike again.",
    subhead: "Food inflation hits hardest when you least expect it. This quick check shows where you're vulnerable."
  },
  default: {
    headline: "Most families feel \"fine\"… until small disruptions turn into stress.",
    subhead: "This 60-second check shows where you're exposed — and what you can do starting today."
  }
};

export default function LandingPage() {
  const [_, setLocation] = useLocation();
  const search = useSearch();
  const params = new URLSearchParams(search);
  const key = params.get("h") || "default";
  const copy = HEADLINE_MAP[key] || HEADLINE_MAP.default;

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 flex flex-col">
      
      {/* COMPACT HEADER */}
      <div className="bg-gray-900 text-white py-2 px-4 text-center text-xs md:text-sm font-bold tracking-wide">
        <span className="flex items-center justify-center gap-2">
          <Shield className="w-3 h-3 text-green-400" />
          OFFICIAL FOOD SECURITY ASSESSMENT
        </span>
      </div>

      <main className="flex-grow flex flex-col items-center justify-center p-4 md:p-6 max-w-md mx-auto w-full">
        
        {/* URGENCY BADGE */}
        <div className="mb-4 bg-red-50 border border-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1 animate-pulse">
          <AlertTriangle className="w-3 h-3" />
          High Demand Warning
        </div>

        {/* HEADLINE - Tight & Punchy */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-center leading-[0.95] tracking-tight mb-4 text-gray-900">
          {copy.headline}
        </h1>

        {/* SUBHEAD - Agitate Pain */}
        <p className="text-lg text-gray-600 text-center leading-snug mb-6">
          {copy.subhead}
        </p>

        {/* CTA BUTTON - Massive & Clickable */}
        <Button 
          onClick={() => window.location.href = "/quiz"}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-black text-2xl py-8 rounded-xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all flex items-center justify-center gap-2 mb-4 group"
        >
          <span className="flex flex-col items-center leading-none">
            <span className="text-sm font-medium opacity-90 mb-1">TAP TO START</span>
            <span className="flex items-center gap-2">
              CHECK MY SCORE
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </span>
          </span>
        </Button>

        {/* TRUST BADGES - Horizontal to save space */}
        <div className="flex items-center justify-center gap-4 text-xs text-gray-500 font-medium mb-8">
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> 60 Seconds</span>
          <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> 100% Private</span>
          <span className="flex items-center gap-1"><Users className="w-3 h-3" /> 500k+ Taken</span>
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
