import React from 'react';
import { Cpu, Github, Twitter, Linkedin, Shield } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 pt-16 pb-12 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-5 gap-10 mb-16">
        {/* Brand Column */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <Cpu className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight text-white">
              Cognitive<span className="text-indigo-400">Pulse</span>
            </span>
          </div>
          <p className="text-xs md:text-sm text-slate-400 max-w-sm leading-relaxed">
            Autonomous AI analytics and business intelligence platform transforming raw data stacks into predictive revenue growth.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition">
              <Github className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition">
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Links Column 1 */}
        <div>
          <h4 className="font-semibold text-white text-xs uppercase tracking-wider mb-4">Product</h4>
          <ul className="space-y-2.5 text-xs">
            <li><a href="#features" className="hover:text-white transition">Features</a></li>
            <li><a href="#demo" className="hover:text-white transition">Interactive Demo</a></li>
            <li><a href="#roi" className="hover:text-white transition">ROI Calculator</a></li>
            <li><a href="#pricing" className="hover:text-white transition">Pricing</a></li>
            <li><a href="#faq" className="hover:text-white transition">Changelog</a></li>
          </ul>
        </div>

        {/* Links Column 2 */}
        <div>
          <h4 className="font-semibold text-white text-xs uppercase tracking-wider mb-4">Integrations</h4>
          <ul className="space-y-2.5 text-xs">
            <li><a href="#" className="hover:text-white transition">Snowflake</a></li>
            <li><a href="#" className="hover:text-white transition">Google BigQuery</a></li>
            <li><a href="#" className="hover:text-white transition">Amazon Redshift</a></li>
            <li><a href="#" className="hover:text-white transition">Databricks</a></li>
            <li><a href="#" className="hover:text-white transition">PostgreSQL</a></li>
          </ul>
        </div>

        {/* Links Column 3 */}
        <div>
          <h4 className="font-semibold text-white text-xs uppercase tracking-wider mb-4">Company & Legal</h4>
          <ul className="space-y-2.5 text-xs">
            <li><a href="#" className="hover:text-white transition">About Us</a></li>
            <li><a href="#" className="hover:text-white transition">Careers</a></li>
            <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
            <li><a href="#" className="hover:text-white transition">Security & Trust</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom bar with status indicator */}
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <p>© {new Date().getFullYear()} CognitivePulse Inc. All rights reserved.</p>
        <div className="flex items-center gap-2 bg-emerald-950/60 border border-emerald-900/50 text-emerald-400 px-3 py-1 rounded-full">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>All Systems Operational</span>
        </div>
      </div>
    </footer>
  );
};
