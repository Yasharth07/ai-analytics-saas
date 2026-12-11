import React from 'react';
import { Cpu, Github, Twitter, Linkedin, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Brand info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <Cpu className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                Cognitive<span className="text-indigo-400">IQ</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Advanced AI analytics and business intelligence platform transforming complex enterprise data into instant conversational insights.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#twitter" className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#github" className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition">
                <Github className="w-4 h-4" />
              </a>
              <a href="#linkedin" className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links Column 1 */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">Product</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#features" className="text-slate-400 hover:text-white transition">Natural Language BI</a></li>
              <li><a href="#features" className="text-slate-400 hover:text-white transition">Predictive Forecasting</a></li>
              <li><a href="#demo" className="text-slate-400 hover:text-white transition">Interactive Sandbox</a></li>
              <li><a href="#pricing" className="text-slate-400 hover:text-white transition">Pricing Plans</a></li>
            </ul>
          </div>

          {/* Links Column 2 */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">Resources</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#docs" className="text-slate-400 hover:text-white transition">Documentation</a></li>
              <li><a href="#api" className="text-slate-400 hover:text-white transition">API Reference</a></li>
              <li><a href="#security" className="text-slate-400 hover:text-white transition">Security & Compliance</a></li>
              <li><a href="#status" className="text-slate-400 hover:text-white transition">System Status</a></li>
            </ul>
          </div>

          {/* Links Column 3 */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">Company</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#about" className="text-slate-400 hover:text-white transition">About Us</a></li>
              <li><a href="#careers" className="text-slate-400 hover:text-white transition flex items-center gap-2">Careers <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300">We&apos;re hiring</span></a></li>
              <li><a href="#blog" className="text-slate-400 hover:text-white transition">Engineering Blog</a></li>
              <li><a href="#contact" className="text-slate-400 hover:text-white transition">Contact Sales</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} CognitiveIQ Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#privacy" className="hover:text-slate-400 transition">Privacy Policy</a>
            <a href="#terms" className="hover:text-slate-400 transition">Terms of Service</a>
            <a href="#cookies" className="hover:text-slate-400 transition">Cookie Settings</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
