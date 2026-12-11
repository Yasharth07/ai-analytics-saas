import React from 'react';
import { Star, Quote, ArrowUpRight } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      quote: "CognitiveIQ cut our weekly executive reporting time from 15 hours to literally 5 minutes. Our leadership team queries the live metrics directly during board meetings.",
      author: "Sarah Jenkins",
      role: "VP of Data & Analytics",
      company: "StellarPay",
      metric: "Saved 60+ hours/mo",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
    },
    {
      quote: "The predictive churn model flagged 22 high-value accounts before they cancelled. We retained $420k in ARR in our very first month using the platform.",
      author: "Marcus Vance",
      role: "Chief Revenue Officer",
      company: "CloudScale AI",
      metric: "$420K ARR Retained",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
    },
    {
      quote: "Setting up integrations with Snowflake and Postgres took less than 10 minutes. The natural language search is astonishingly accurate across our entire schema.",
      author: "Elena Rostova",
      role: "Head of Engineering",
      company: "FinTech Metrics",
      metric: "10 min setup time",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80"
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 uppercase tracking-wider">
            Customer Success Stories
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-4 mb-4">
            Loved by Data Leaders Worldwide
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            See how fast-growing tech companies scale their revenue intelligence with CognitiveIQ.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((t, index) => (
            <div 
              key={index}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-indigo-500/50 transition-all"
            >
              <div>
                {/* Rating & Metric badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {t.metric}
                  </span>
                </div>

                <Quote className="w-8 h-8 text-indigo-500/30 mb-4" />
                
                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  &quot;{t.quote}&quot;
                </p>
              </div>

              <div className="flex items-center gap-3 pt-6 border-t border-slate-800">
                <img 
                  src={t.avatar} 
                  alt={t.author}
                  className="w-10 h-10 rounded-full object-cover border border-indigo-500/30"
                />
                <div>
                  <div className="text-sm font-semibold text-white">{t.author}</div>
                  <div className="text-xs text-slate-400">{t.role}, <span className="text-indigo-400">{t.company}</span></div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
