import React from 'react';
import { Star, Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const reviews = [
    {
      quote: &quot;NexusAI cut our data engineering reporting workload by 70%. Non-technical PMs now build their own SQL-free cohort analyses in seconds.&quot;,
      author: &quot;Sarah Jenkins&quot;,
      title: &quot;VP of Data, FinTech Corp&quot;,
      rating: 5,
      avatar: &quot;https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80&quot;
    },
    {
      quote: &quot;The predictive anomaly detection caught a sudden drop in Stripe payment webhooks before any human noticed. It paid for itself in week one.&quot;,
      author: &quot;Marcus Chen&quot;,
      title: &quot;CTO, SaaSFlow&quot;,
      rating: 5,
      avatar: &quot;https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80&quot;
    },
    {
      quote: &quot;Incredible natural language accuracy. Connecting our Snowflake warehouse took literally 3 minutes with zero pipeline breakage.&quot;,
      author: &quot;Elena Rostova&quot;,
      title: &quot;Head of Analytics, GlobalRetail&quot;,
      rating: 5,
      avatar: &quot;https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80&quot;
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-slate-900 border-t border-b border-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-semibold text-indigo-400 uppercase tracking-widest mb-3">
            Customer Success Stories
          </h2>
          <p className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-6">
            Loved by data leaders and founders
          </p>
          <p className="text-slate-400 text-lg">
            See how high-growth companies rely on NexusAI to make faster, data-backed decisions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reviews.map((rev, index) => (
            <div 
              key={index}
              className="bg-slate-950 p-8 rounded-3xl border border-slate-800 flex flex-col justify-between shadow-xl relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-indigo-600/20" />
              <div>
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8">
                  &quot;{rev.quote}&quot;
                </p>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-slate-800/80">
                <img 
                  src={rev.avatar} 
                  alt={rev.author} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-indigo-500/30"
                />
                <div>
                  <h4 className="font-bold text-white text-sm">{rev.author}</h4>
                  <p className="text-xs text-slate-400">{rev.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};