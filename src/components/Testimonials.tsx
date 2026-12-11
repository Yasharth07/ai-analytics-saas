import React from 'react';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      quote: "CognitiveAI reduced our data reporting cycle from 3 weeks to literally 30 seconds. Our executives now query metrics directly during board meetings.",
      author: "Sarah Jenkins",
      role: "VP of Data Analytics at FinTech Global",
      rating: 5,
    },
    {
      quote: "The predictive modeling accuracy is phenomenal. It caught a potential customer churn spike 3 weeks before it impacted our recurring revenue.",
      author: "Marcus Vance",
      role: "Chief Technology Officer at SaaSify",
      rating: 5,
    },
    {
      quote: "Setup took 10 minutes with our Snowflake data warehouse. The natural language interface makes complex data accessible to every department head.",
      author: "Elena Rostova",
      role: "Head of Business Intelligence at CloudScale",
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-28 bg-[#030712] relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold mb-4">
            <span>Customer Success Stories</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-6">
            Loved by Data Leaders Worldwide
          </h2>
          <p className="text-slate-400 text-base md:text-lg">
            See how top-performing data teams empower their organizations with autonomous AI analytics.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div
              key={i}
              className="bg-slate-900/60 border border-slate-800 p-8 rounded-2xl flex flex-col justify-between relative hover:border-indigo-500/40 transition group"
            >
              <div className="absolute top-6 right-6 text-indigo-500/20 group-hover:text-indigo-500/40 transition">
                <Quote className="w-10 h-10" />
              </div>
              <div>
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(r.rating)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-base leading-relaxed mb-8 relative z-10">
                  &quot;{r.quote}&quot;
                </p>
              </div>
              <div className="pt-6 border-t border-slate-800/80">
                <div className="font-bold text-white text-base">{r.author}</div>
                <div className="text-xs text-slate-400 mt-0.5">{r.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
