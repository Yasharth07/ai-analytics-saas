import React from 'react';
import { Star, CheckCircle } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const reviews = [
    {
      quote: "CognitiveAI reduced our ad-hoc data requests from engineering by 85%. Our product managers now query Snowflake directly in Slack without bothering data scientists.",
      author: "Sarah Jenkins",
      role: "VP of Product at FinTech Scale",
      metric: "Saved 40+ eng hours weekly"
    },
    {
      quote: "The real-time anomaly detection caught a billing bug in our checkout flow 10 minutes after deploy. It literally saved us over $60k in lost ARR that weekend.",
      author: "Michael Chang",
      role: "CTO at CloudScale SaaS",
      metric: "$60k ARR preserved"
    },
    {
      quote: "Setup took 4 minutes. We connected our Postgres database and immediately started getting automated weekly forecasts that rival our enterprise BI tool.",
      author: "Elena Rostova",
      role: "Head of Data at GrowthLabs",
      metric: "10x faster insights"
    }
  ];

  return (
    <section className="py-24 bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-medium mb-4">
            Customer Success Stories
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Trusted by Data Leaders Worldwide
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            See how high-growth companies scale their business intelligence with autonomous AI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reviews.map((rev, index) => (
            <div 
              key={index}
              className="bg-slate-950 p-8 rounded-2xl border border-slate-800 flex flex-col justify-between hover:border-slate-700 transition"
            >
              <div>
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  &quot;{rev.quote}&quot;
                </p>
              </div>

              <div className="border-t border-slate-900 pt-4 flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-white flex items-center gap-1">
                    {rev.author}
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <div className="text-xs text-slate-400">{rev.role}</div>
                </div>
                <div className="text-xs font-mono font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
                  {rev.metric}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};