import React from 'react';
import { Star, Quote, ArrowUpRight } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Nexus AI changed how our executive team operates. We identified $450k in expansion revenue within the first 14 days of connecting our Snowflake data warehouse.",
      author: "Sarah Jenkins",
      title: "VP of Data & Analytics",
      company: "VortexScale",
      metric: "+34% Revenue Growth",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
    },
    {
      quote: "The predictive churn alerts alone saved us over 80 enterprise accounts this quarter. The natural language SQL query engine is pure magic for our product managers.",
      author: "Marcus Vance",
      title: "Chief Product Officer",
      company: "OmniMetrics",
      metric: "99.4% Churn Accuracy",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
    },
    {
      quote: "Setup took less than 10 minutes. We hooked up Stripe and PostgreSQL, and Nexus AI immediately started surfacing actionable growth recommendations.",
      author: "Elena Rostova",
      title: "Head of Growth",
      company: "HyperFlow",
      metric: "10x Faster Insights",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-xs font-semibold mb-4">
            <Star className="w-3.5 h-3.5 fill-purple-400" />
            <span>Customer Success Stories</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Loved by Data Leaders & Founders
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            See how high-growth tech companies scale revenue and eliminate data silos with Nexus AI.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-8 flex flex-col justify-between shadow-xl relative hover:border-indigo-500/50 transition"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full">
                    {t.metric}
                  </span>
                </div>

                <Quote className="w-8 h-8 text-indigo-500/30 mb-4" />

                <p className="text-slate-300 text-sm leading-relaxed mb-8">
                  "{t.quote}"
                </p>
              </div>

              <div className="flex items-center gap-4 pt-6 border-t border-slate-800">
                <img
                  src={t.avatar}
                  alt={t.author}
                  className="w-12 h-12 rounded-full object-cover border-2 border-indigo-500/30"
                />
                <div>
                  <h4 className="text-white font-bold text-sm">{t.author}</h4>
                  <p className="text-slate-400 text-xs">{t.title}, <span className="text-indigo-400 font-medium">{t.company}</span></p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}