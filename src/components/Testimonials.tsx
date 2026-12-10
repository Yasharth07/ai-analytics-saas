import React from 'react';
import { Star, Quote, TrendingUp } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const testimonials = [
    {
      quote: "CognitivePulse cut our data engineering ticket queue by 85%. Our product managers now query Snowflake directly in seconds with absolute accuracy.",
      author: "Sarah Jenkins",
      role: "VP of Data & Analytics",
      company: "FinTech Global",
      metric: "+40% Faster Decision Making",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
    },
    {
      quote: "The predictive anomaly detection caught a server degradation pattern 6 hours before any customer noticed. It paid for itself on day one.",
      author: "Marcus Vance",
      role: "CTO",
      company: "CloudScale Infra",
      metric: "99.99% Uptime Maintained",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
    },
    {
      quote: "We simulated 4 different pricing scenarios ahead of our Series B raise. Investors were blown away by the rigorous predictive models we presented.",
      author: "Elena Rostova",
      role: "CEO & Co-Founder",
      company: "SaaSMetrics Inc.",
      metric: "$24M Series B Secured",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-950/80 border border-cyan-800 px-3.5 py-1.5 rounded-full">
            Customer Success
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-4 mb-6">
            Loved by data leaders at scale
          </h2>
          <p className="text-lg text-slate-300">
            See how modern engineering and analytics teams accelerate growth with CognitivePulse.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div 
              key={idx} 
              className="bg-slate-900 p-8 rounded-3xl border border-slate-800 flex flex-col justify-between relative shadow-xl hover:border-slate-700 transition"
            >
              <div className="absolute top-6 right-6 text-indigo-500/20">
                <Quote className="w-10 h-10" />
              </div>

              <div>
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-slate-200 text-base leading-relaxed mb-8">
                  &quot;{t.quote}&quot;
                </p>
              </div>

              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-950 border border-indigo-800 text-indigo-300 text-xs font-semibold mb-6">
                  <TrendingUp className="w-3.5 h-3.5" /> {t.metric}
                </div>

                <div className="flex items-center gap-4 pt-4 border-t border-slate-800">
                  <img 
                    src={t.avatar} 
                    alt={t.author} 
                    className="w-12 h-12 rounded-full object-cover border border-slate-700"
                  />
                  <div>
                    <div className="font-bold text-white text-sm">{t.author}</div>
                    <div className="text-xs text-slate-400">{t.role}, <span className="text-cyan-400">{t.company}</span></div>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};