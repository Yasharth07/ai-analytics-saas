import React from 'react';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      quote: "CogniPulse allowed our data science team to automate churn prediction in under a week. We saw a 34% reduction in enterprise churn within the first quarter.",
      author: "Sarah Jenkins",
      role: "VP of Data & Analytics",
      company: "HyperScale Tech",
      metrics: "+34% Retention"
    },
    {
      quote: "The predictive revenue models are scarily accurate. Our executive board relies entirely on CogniPulse forecasts for quarterly planning.",
      author: "Marcus Vance",
      role: "CFO",
      company: "Nexus Cloud Systems",
      metrics: "99.2% Forecast Accuracy"
    },
    {
      quote: "Setup took 5 minutes with Snowflake. The AI agent immediately surfaced three pricing bottlenecks we had completely overlooked.",
      author: "Elena Rostova",
      role: "Head of Growth",
      company: "Vortex Analytics",
      metrics: "$420K Revenue Lift"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-indigo-400 mb-3">Customer Success Stories</h2>
          <p className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-6">
            Loved by data leaders worldwide
          </p>
          <p className="text-slate-400 text-lg">
            Discover how industry pioneers use CogniPulse to drive intelligent growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-900/90 p-8 rounded-2xl border border-slate-800 shadow-xl flex flex-col justify-between relative hover:border-indigo-500/40 transition"
            >
              <div className="absolute top-6 right-6 text-indigo-500/20">
                <Quote className="w-10 h-10" />
              </div>
              <div>
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-200 text-sm leading-relaxed mb-6 font-normal">
                  &quot;{item.quote}&quot;
                </p>
              </div>
              <div className="pt-6 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <div className="font-bold text-white text-sm">{item.author}</div>
                  <div className="text-xs text-slate-400">{item.role}, {item.company}</div>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-400 text-xs font-bold border border-indigo-500/20">
                  {item.metrics}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}