import React from 'react';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      quote: "OmniPulse AI has completely revolutionized how our executive team reviews metrics. We replaced weekly manual slide decks with instant conversational AI queries.",
      author: "Sarah Jenkins",
      role: "VP of Data at CloudScale",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
      metric: "Saved 20 hrs/week"
    },
    {
      quote: "The predictive churn model flagged 14 enterprise accounts at risk before our customer success team even noticed. It paid for its annual subscription in week one.",
      author: "Michael Chang",
      role: "Head of Growth at PayFlow",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
      metric: "-28% Churn Rate"
    },
    {
      quote: "Incredible product. Being able to ask 'Why did conversion drop yesterday?' and get an immediate breakdown with SQL evidence is nothing short of magic.",
      author: "Elena Rostova",
      role: "CTO at FinTech Labs",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
      metric: "3.4x Faster Insights"
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-semibold mb-4">
            <span>Customer Success Stories</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Trusted by Data Leaders Worldwide
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            See how high-growth SaaS companies scale revenue and eliminate data blind spots with OmniPulse.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div key={i} className="bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-xl flex flex-col justify-between relative group hover:border-indigo-500/50 transition">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs font-mono font-semibold bg-indigo-500/10 text-indigo-300 px-2.5 py-1 rounded-lg border border-indigo-500/20">
                    {r.metric}
                  </span>
                </div>
                <Quote className="w-8 h-8 text-indigo-500/30 mb-3" />
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed mb-8">
                  &quot;{r.quote}&quot;
                </p>
              </div>

              <div className="flex items-center gap-4 pt-6 border-t border-slate-800">
                <img src={r.avatar} alt={r.author} className="w-12 h-12 rounded-full object-cover border-2 border-indigo-500/30" />
                <div>
                  <h4 className="font-bold text-white text-sm flex items-center gap-1.5">
                    {r.author}
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
                  </h4>
                  <p className="text-xs text-slate-400">{r.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}