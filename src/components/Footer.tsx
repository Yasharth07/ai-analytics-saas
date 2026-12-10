import React, { useState } from 'react';
import { Cpu, Send, Check } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          
          {/* Col 1: Brand */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-md">
                <Cpu className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                CognitiveAI
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Autonomous business intelligence platform empowering modern data teams with natural language SQL and real-time predictive forecasting.
            </p>
            
            {/* Newsletter */}
            <div className="pt-2">
              <div className="text-xs font-semibold text-slate-300 mb-2">Subscribe to AI Data Weekly</div>
              {subscribed ? (
                <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/20">
                  <Check className="w-4 h-4" /> Thanks for subscribing!
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex items-center gap-2">
                  <input 
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your work email"
                    required
                    className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 flex-1"
                  />
                  <button 
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Col 2: Product */}
          <div>
            <div className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Product</div>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><a href="#demo" className="hover:text-white transition">Autonomous SQL</a></li>
              <li><a href="#features" className="hover:text-white transition">Anomaly Detection</a></li>
              <li><a href="#features" className="hover:text-white transition">Predictive Forecasts</a></li>
              <li><a href="#pricing" className="hover:text-white transition">Pricing Plans</a></li>
              <li><a href="#demo" className="hover:text-white transition">Live Sandbox</a></li>
            </ul>
          </div>

          {/* Col 3: Integrations */}
          <div>
            <div className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Integrations</div>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><a href="#" className="hover:text-white transition">Snowflake</a></li>
              <li><a href="#" className="hover:text-white transition">Google BigQuery</a></li>
              <li><a href="#" className="hover:text-white transition">Amazon Redshift</a></li>
              <li><a href="#" className="hover:text-white transition">PostgreSQL</a></li>
              <li><a href="#" className="hover:text-white transition">Databricks</a></li>
            </ul>
          </div>

          {/* Col 4: Company */}
          <div>
            <div className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Company</div>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><a href="#" className="hover:text-white transition">About Us</a></li>
              <li><a href="#" className="hover:text-white transition">Careers <span className="text-[10px] bg-indigo-500/20 text-indigo-400 px-1.5 py-0.5 rounded ml-1">We're hiring</span></a></li>
              <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition">Security & SOC2</a></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} CognitiveAI Inc. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-400 transition">Privacy</a>
            <a href="#" className="hover:text-slate-400 transition">Terms</a>
            <a href="#" className="hover:text-slate-400 transition">Security</a>
            <a href="#" className="hover:text-slate-400 transition">Status</a>
          </div>
        </div>

      </div>
    </footer>
  );
};