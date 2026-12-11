import React from 'react';
import { Star, Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const testimonials = [
    {
      quote: "CognitivePulse reduced our data engineering backlog by 80%. We replaced custom SQL reporting scripts with autonomous neural models in less than a day.",
      author: "Sarah Jenkins",
      title: "VP of Data & Analytics, HyperScale",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    },
    {
      quote: "The natural language query feature is a game changer. Our executive team now pulls real-time revenue forecasts without bothering our data science squad.",
      author: "Marcus Vance",
      title: "CTO, CloudSync Solutions",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    },
    {
      quote: "Absolute game changer for churn prediction. We caught a potential enterprise churn risk early and retained a $450k contract thanks to CognitivePulse alerts.",
      author: "Elena Rostova",
      title: "Head of Customer Success, Nexis AI",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80",
    },
  ];

  return (
    <section className="py-28 bg-[#090D16] border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/60 border border-indigo-800/50 text-indigo-400 text-xs font-semibold mb-4">
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span>Customer Success</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Loved by Data Leaders Worldwide
          </h2>
          <p className="text-slate-400 text-base md:text-lg">
            See how modern engineering teams accelerate decision making with CognitivePulse.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-slate-900/60 p-8 rounded-3xl border border-slate-800 flex flex-col justify-between hover:border-slate-700 transition relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-slate-800" />
              <div>
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-8">
                  &quot;{t.quote}&quot;
                </p>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-slate-800">
                <img
                  src={t.avatar}
                  alt={t.author}
                  className="w-12 h-12 rounded-full object-cover border border-indigo-500/30"
                />
                <div>
                  <h4 className="font-bold text-white text-sm">{t.author}</h4>
                  <p className="text-xs text-slate-400">{t.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
