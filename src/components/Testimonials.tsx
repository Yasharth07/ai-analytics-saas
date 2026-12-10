import React from 'react';
import { Star, Quote, CheckCircle } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      quote: "NexusAI reduced our custom SQL query time from 4 days to 4 seconds. Our product managers now self-serve analytics without bothering data engineering.",
      author: "Sarah Jenkins",
      role: "VP of Data & Analytics, FinTech Global",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      badge: "Verified Enterprise"
    },
    {
      quote: "The predictive revenue modeling flagged 14 churn risks in our first week. Saving those accounts alone paid for our annual subscription 10x over.",
      author: "Michael Chang",
      role: "Head of Growth, SaaSify",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      badge: "Verified Customer"
    },
    {
      quote: "We evaluated 5 different BI tools. NexusAI was the only one that truly understood complex attribution queries in natural language right out of the box.",
      author: "Elena Rostova",
      role: "Chief Data Officer, OmniCorp",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      badge: "Verified Enterprise"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-[#090D16] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-4">
            <Star className="w-3.5 h-3.5 text-indigo-400 fill-indigo-400" />
            <span>Customer Success</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Loved By Data Leaders Worldwide
          </h2>
          <p className="text-slate-300 text-lg">
            Find out why high-growth tech companies and enterprise brands rely on NexusAI daily.
          </p>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="bg-slate-900/70 p-8 rounded-2xl border border-slate-800 hover:border-indigo-500/40 transition flex flex-col justify-between relative"
            >
              <div className="absolute top-6 right-6 text-indigo-500/20">
                <Quote className="w-10 h-10" />
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-200 text-sm leading-relaxed">
                  &quot;{rev.quote}&quot;
                </p>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-slate-800">
                <img
                  src={rev.image}
                  alt={rev.author}
                  className="w-12 h-12 rounded-full object-cover border border-indigo-500/30"
                />
                <div>
                  <h4 className="font-bold text-white text-sm flex items-center gap-1.5">
                    {rev.author}
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                  </h4>
                  <p className="text-xs text-slate-400">{rev.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
