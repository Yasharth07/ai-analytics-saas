import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "NexusAI reduced our data team's ad-hoc query queue by 80% in the first week. Business stakeholders now build their own reports without bothering engineering.",
    author: "Sarah Jenkins",
    title: "VP of Data & Analytics",
    company: "FintechFlow",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    metrics: "80% reduction in query backlog"
  },
  {
    quote: "The accuracy of the natural language translation is staggering. It correctly handles complex multi-table joins across Snowflake without a single error.",
    author: "Marcus Vance",
    title: "Head of Data Engineering",
    company: "CloudScale SaaS",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    metrics: "Connected 4.2M daily rows seamlessly"
  },
  {
    quote: "Our product managers love the autonomous dashboard feature. They get instant answers during sprint planning instead of waiting until the next BI sprint.",
    author: "Elena Rostova",
    title: "Chief Product Officer",
    company: "OmniCorp Retail",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80",
    metrics: "3.5x faster product decision cycles"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-semibold border border-indigo-500/20 mb-4">
            <Star className="w-3.5 h-3.5 fill-indigo-400" />
            <span>Customer Success Stories</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Trusted by Data Leaders Worldwide
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            See how high-growth startups and Fortune 500 enterprises accelerate their decision-making with NexusAI.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-slate-950 p-8 rounded-3xl border border-slate-800 flex flex-col justify-between relative hover:border-indigo-500/40 transition duration-300 shadow-xl"
            >
              <div className="absolute top-6 right-6 text-indigo-500/20">
                <Quote className="w-10 h-10" />
              </div>

              <div>
                {/* Star Rating */}
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-slate-300 text-base leading-relaxed mb-6">
                  &quot;{t.quote}&quot;
                </p>
              </div>

              <div>
                <div className="inline-block px-3 py-1 rounded-full bg-indigo-600/10 text-indigo-400 text-xs font-semibold border border-indigo-500/20 mb-6">
                  {t.metrics}
                </div>

                <div className="flex items-center gap-4 pt-4 border-t border-slate-800">
                  <img
                    src={t.avatar}
                    alt={t.author}
                    className="w-12 h-12 rounded-full object-cover border border-slate-700"
                  />
                  <div>
                    <h3 className="font-bold text-white text-base">{t.author}</h3>
                    <p className="text-xs text-slate-400">{t.title} • <span className="text-indigo-400 font-medium">{t.company}</span></p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
