import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { AlertTriangle, Check, ChevronDown, Clock, Lock, Share2, Shield, Star, Unlock } from "lucide-react";
import { useEffect, useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [timeLeft, setTimeLeft] = useState(331); // 5 minutes 31 seconds
  const [score, setScore] = useState(0);
  
  // Simulate score animation
  useEffect(() => {
    const timer = setTimeout(() => setScore(78), 500);
    return () => clearTimeout(timer);
  }, []);

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => setIsSubmitting(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 text-lg md:text-xl">
      {/* Sticky Urgent Header */}
      <div className="sticky top-0 z-50 bg-green-600 text-white py-2 px-4 text-center font-bold shadow-md animate-pulse">
        <div className="container flex items-center justify-center gap-2 text-sm md:text-base">
          <Clock className="w-4 h-4" />
          <span>GOOD NEWS: Your FREE custom plan Is Available for The Next {formatTime(timeLeft)}</span>
        </div>
      </div>

      <main className="container max-w-4xl mx-auto px-4 py-8 md:py-12">
        
        {/* HERO SECTION: The Score & Diagnosis */}
        <div className="grid md:grid-cols-2 gap-8 mb-12 items-center">
          
          {/* Left: The Vulnerability Score */}
          <Card className="border-2 border-red-100 shadow-xl overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-500 via-yellow-500 to-red-500"></div>
            <CardContent className="p-8 text-center">
              <h2 className="text-gray-500 font-semibold uppercase tracking-wider text-sm mb-4">Your Vulnerability Score</h2>
              
              <div className="relative w-48 h-48 mx-auto mb-6 flex items-center justify-center">
                {/* Circular Gauge Background */}
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#f3f4f6" strokeWidth="10" />
                  <circle 
                    cx="50" 
                    cy="50" 
                    r="45" 
                    fill="none" 
                    stroke="#ef4444" 
                    strokeWidth="10" 
                    strokeDasharray="283" 
                    strokeDashoffset={283 - (283 * score / 100)} 
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-5xl font-extrabold text-gray-900">{score}%</span>
                  <span className="text-red-500 font-bold text-sm mt-1">HIGH RISK</span>
                </div>
              </div>

              <div className="bg-red-50 border border-red-100 rounded-lg p-4 text-left flex gap-3">
                <AlertTriangle className="w-6 h-6 text-red-500 flex-shrink-0" />
                <div>
                  <p className="font-bold text-black text-lg mb-1">CRITICAL ALERT</p>
                  <p className="text-black text-xl leading-tight font-medium">Your answers indicate your household is highly exposed to upcoming food supply disruptions.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Right: The Interpretation */}
          <div className="space-y-6">
            <h1 className="text-3xl md:text-4xl font-extrabold leading-tight text-gray-900">
              Your Household Is At <span className="bg-red-100 text-red-600 px-2">CRITICAL RISK</span> of Collapse.
            </h1>
            <p className="text-xl md:text-2xl text-gray-800 leading-relaxed font-medium">
              Your answers confirm what you likely feared: <strong>You are completely unprotected</strong> against the coming supply chain failure.
            </p>
            <p className="text-xl md:text-2xl text-gray-700 leading-relaxed">
              When the trucks stop, your family stops eating. But you can secure your own supply chain today—in less than 4 feet of space.
            </p>
            <div className="flex items-center gap-2 text-green-700 font-bold bg-green-50 p-3 rounded-lg border border-green-200">
              <Check className="w-6 h-6 bg-green-600 text-white rounded-full p-1" />
              <span>URGENT SOLUTION IDENTIFIED: The Loomunaty Method</span>
            </div>
          </div>
        </div>

        {/* THE SOLUTION: Product Reveal */}
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden mb-16">
          <div className="bg-gray-900 text-white p-4 text-center">
            <p className="font-bold flex items-center justify-center gap-2">
              <Unlock className="w-4 h-4 text-green-400" />
              RECOMMENDED SOLUTION UNLOCKED
            </p>
          </div>
          
          <div className="p-8 md:p-12">
            {/* Economic Timeline Hero */}
            <div className="mb-8 relative group">
               <div className="absolute -inset-1 bg-gradient-to-r from-green-400 to-emerald-600 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
               <img 
                 src="/images/economic-timeline.png" 
                 alt="Your 90-Day Economic Timeline" 
                 className="relative w-full rounded-xl shadow-2xl transform transition duration-500 hover:scale-[1.01]"
               />
            </div>

            {/* Share Button */}
            <div className="mb-12 flex justify-center">
              <button 
                onClick={() => {
                  const shareData = {
                    title: 'My Food Independence Timeline',
                    text: 'I just got my custom food security plan. I\'m starting my 90-day timeline to food independence! Check your score here:',
                    url: window.location.href
                  };
                  if (navigator.share) {
                    navigator.share(shareData).catch(console.error);
                  } else {
                    navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
                    alert('Link copied to clipboard!');
                  }
                }}
                className="flex items-center gap-2 text-green-600 font-bold hover:text-green-700 transition-colors bg-green-50 px-4 py-2 rounded-full border border-green-200 hover:bg-green-100"
              >
                <Share2 className="w-4 h-4" />
                Share My Timeline
              </button>
            </div>

            <div className="grid md:grid-cols-1 gap-12 items-center max-w-3xl mx-auto text-center">
            {/* The Offer Copy */}
            <div>
              <h3 className="text-3xl font-extrabold mb-2 text-gray-900">The Loomunaty Method</h3>
              <p className="text-green-600 font-bold text-xl mb-8">Official Mini-Guide (Retail: $27.00)</p>
              
              <ul className="space-y-6 mb-10 text-left inline-block">
                {[
                  "So simple a 75-year-old can do it (even if you've killed a cactus!)",
                  "Climate Proof: Works in hot, cold, wet, or dry conditions.",
                  "Cheap to start: Setup for under $20 (or free with what you have).",
                  "Fast Results: First harvest in as little as 2 weeks.",
                  "Big Impact: Slash your food bill by 20% within 60 days!"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="mt-1 bg-green-100 rounded-full p-2 flex-shrink-0">
                      <Check className="w-6 h-6 text-green-700 stroke-[3]" />
                    </div>
                    <span className="text-gray-800 font-bold text-xl leading-snug">{item}</span>
                  </li>
                ))}
              </ul>

              {/* OPTIN FORM */}
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                <p className="text-center font-bold text-gray-800 mb-4">Where should we send your free guide?</p>
                <form onSubmit={handleSubmit} className="space-y-3">
                  <input 
                    type="email" 
                    placeholder="Enter your best email address..." 
                    className="w-full p-6 border-4 border-gray-300 rounded-xl focus:border-green-500 focus:ring-4 focus:ring-green-200 outline-none transition-all text-2xl font-medium placeholder:text-gray-400"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <Button 
                    type="submit" 
                    className="w-full bg-green-500 hover:bg-green-600 text-white font-extrabold text-2xl md:text-3xl py-8 rounded-xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all flex items-center justify-center gap-3 mt-4"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      "Securing..."
                    ) : (
                      <>
                        SECURE MY SUPPLY CHAIN NOW
                        <ChevronDown className="w-6 h-6 rotate-[-90deg]" />
                      </>
                    )}
                  </Button>
                </form>
                <p className="text-xs text-center text-gray-500 mt-3 flex items-center justify-center gap-1">
                  <Lock className="w-3 h-3" />
                  Your information is 100% secure. We hate spam.
                </p>
              </div>

              {/* AUTHORITY BAR */}
              <div className="mt-8 text-center">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Research Data Compiled From:</p>
                <img 
                  src="/images/authority-bar.png" 
                  alt="Research Data Sources" 
                  className="h-8 md:h-10 mx-auto opacity-60 grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>
          </div>
        </div>
        </div>

        {/* SOCIAL PROOF SECTION */}
        <div className="text-center mb-16">
          <h3 className="text-xl font-bold text-gray-900 mb-8">Join 500,000+ Families Who Are Already Prepared</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                img: "/images/testimonial-1.jpg",
                quote: "I never thought I could grow anything. Now I save $200/month!",
                name: "Sarah M., Ohio"
              },
              {
                img: "/images/testimonial-2.jpg",
                quote: "My knees can't handle a big garden anymore. This is perfect.",
                name: "Robert T., Arizona"
              },
              {
                img: "/images/testimonial-3.jpg",
                quote: "We set this up on our apartment balcony. Fresh salad every night!",
                name: "The Chen Family, NYC"
              }
            ].map((t, i) => (
              <Card key={i} className="border-none shadow-md bg-white">
                <CardContent className="p-6">
                  <div className="flex justify-center mb-4">
                    {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 text-yellow-400 fill-current" />)}
                  </div>
                  <p className="text-gray-600 italic mb-4">"{t.quote}"</p>
                  <div className="flex items-center justify-center gap-3">
                    <img src={t.img} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                    <span className="font-bold text-sm text-gray-900">{t.name}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* FAQ / OBJECTION HANDLING */}
        <div className="max-w-2xl mx-auto mb-16">
          <h3 className="text-2xl font-bold text-center mb-8">Frequently Asked Questions</h3>
          <div className="space-y-4">
            {[
              { q: "Do I need a backyard?", a: "No! This system is designed specifically for small spaces like balconies, patios, or even indoors." },
              { q: "Is it expensive to start?", a: "Most people start for under $20 using materials they can find at any hardware store." },
              { q: "How much time does it take?", a: "Once set up, it takes less than 10 minutes a week to maintain." }
            ].map((faq, i) => (
              <div key={i} className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
                <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <span className="bg-green-100 text-green-700 w-6 h-6 rounded-full flex items-center justify-center text-xs">Q</span>
                  {faq.q}
                </h4>
                <p className="text-gray-600 ml-8">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FINAL CTA */}
        <div className="text-center bg-gray-900 text-white rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('/images/hero-bg.jpg')] bg-cover bg-center"></div>
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-4">Don't Wait Until It's Too Late</h2>
            <p className="text-gray-300 mb-8 max-w-xl mx-auto">
              This guide is free for a limited time. Secure your family's food independence today.
            </p>
            <Button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="bg-green-500 hover:bg-green-600 text-white font-bold text-xl py-6 px-12 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all"
            >
              Get My Free Blueprint Now
            </Button>
            <div className="mt-6 flex items-center justify-center gap-4 text-sm text-gray-400">
              <span className="flex items-center gap-1"><Shield className="w-4 h-4" /> SSL Secure</span>
              <span className="flex items-center gap-1"><Check className="w-4 h-4" /> Instant Download</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-gray-400 text-sm pb-8">
          <p>&copy; 2025 Gravitational Media Partners LLC. All rights reserved.</p>
          <div className="flex justify-center gap-4 mt-4">
            <a href="#" className="hover:text-gray-600">Privacy Policy</a>
            <a href="#" className="hover:text-gray-600">Terms of Service</a>
            <a href="#" className="hover:text-gray-600">Contact</a>
          </div>
        </footer>

      </main>
    </div>
  );
}
