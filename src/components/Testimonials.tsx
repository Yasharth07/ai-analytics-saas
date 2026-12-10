import React from 'react';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Nexus AI cut our quarterly reporting cycle from 3 weeks down to 10 minutes. Our executive team makes strategic decisions 5x faster now.",
      author: "Sarah Jenkins",
      role: "VP of Data Analytics, FinTech Global",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
    },
    {
      quote: "The natural language querying is wizardry. Our non-technical product managers now query our warehouse independently without bugging data engineering.",
      author: "Michael Chang",
      role: "Head of Product, SaaSify",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
    },
    {
      quote: "We caught a massive customer churn spike 2 weeks before it happened thanks to Nexus's predictive AI models. It saved us over $400k in ARR.",
      author: "Elena Rostova",
      role: "Chief Customer Officer, Cloudscale",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-[#0B0F19] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-semibold mb-4 border border-amber-500/20">
            <Star className="w-3.5 h-3.5 fill-amber-400" /> Customer Success
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Loved by Data Leaders Worldwide
          </h2>
          <p className="text-slate-400 text-lg">
            See how high-growth enterprises and modern startups scale revenue with Nexus AI.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl p-8 flex flex-col justify-between hover:border-indigo-500/50 transition">
              <div>
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-base leading-relaxed mb-8">
                  &quot;{t.quote}&quot;
                </p>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-slate-800">
                <img src={t.avatar} alt={t.author} className="w-12 h-12 rounded-full object-cover border border-slate-700" />
                <div>
                  <h4 className="text-white font-bold text-sm">{t.author}</h4>
                  <p className="text-xs text-slate-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
