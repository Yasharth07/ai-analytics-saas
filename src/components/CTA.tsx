import React, { useState } from 'react';
import { Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';

interface CTAProps {
  onOpenDemo: () => void;
}

export const CTA: React.FC<CTAProps> = ({ onOpenDemo }) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <section className="py-20 bg-slate-900 border-t border-slate-800 text-white relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-indigo-600/15 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-gradient-to-b from-indigo-950/80 to-slate-950 rounded-3xl p-8 sm:p-16 border border-indigo-500/30 shadow-2xl text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-900/50 text-indigo-300 text-xs font-semibold mb-6">
            <Sparkles className="w-4 h-4 text-pink-400" />
            <span>Ready to transform your data workflow?</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-6">
            Start chatting with your data in minutes
          </h2>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto mb-10">
            Join 2,500+ data-driven teams using NexusAI to automate insights, predict revenue, and eliminate SQL bottlenecks.
          </p>

          {submitted ? (
            <div className="bg-emerald-950/60 border border-emerald-500/50 p-6 rounded-2xl max-w-md mx-auto flex items-center justify-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-400" />
              <p className="text-emerald-200 font-medium text-sm">
                Thanks! We&apos;ve sent your trial activation link to <span className="font-bold underline">{email}</span>
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your work email..."
                className="flex-1 px-5 py-4 bg-slate-900 border border-slate-800 rounded-2xl text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-2xl shadow-lg shadow-indigo-600/30 transition"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          <p className="text-xs text-slate-400 mt-6">
            14-day free trial &bull; No credit card required &bull; SOC-2 Compliant
          </p>
        </div>
      </div>
    </div>
</section>
  );
};