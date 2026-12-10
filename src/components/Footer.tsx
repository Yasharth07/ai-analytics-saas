import React from 'react';
import { Cpu, Sparkles, Github, Twitter, Linkedin, ArrowRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-12 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-16">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <a href="#" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/25">
                <Cpu className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg tracking-tight text-white flex items-center gap-1.5">
                  Cognitive<span className="text-cyan-400">Pulse</span>
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                </span>
                <span className="text-[10px] text-slate-400 tracking-wider uppercase font-semibold">AI Analytics SaaS</span>
              </div>
            </a>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Empowering modern engineering and product teams with autonomous predictive intelligence and real-time telemetry analytics.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white transition">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white transition">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white transition">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links Column 1 */}
          <div>
            <div className="font-semibold text-white text-sm mb-4 uppercase tracking-wider">Product</div>
            <ul className="space-y-2.5">
              <li><a href="#features" className="hover:text-white transition">Autonomous Queries</a></li>
              <li><a href="#features" className="hover:text-white transition">Predictive Anomalies</a></li>
              <li><a href="#demo" className="hover:text-white transition">Live Query Sandbox</a></li>
              <li><a href="#pricing" className="hover:text-white transition">Pricing Plans</a></li>
              <li><a href="#" className="hover:text-white transition">Changelog</a></li>
            </ul>
          </div>

          {/* Links Column 2 */}
          <div>
            <div className="font-semibold text-white text-sm mb-4 uppercase tracking-wider">Resources</div>
            <ul className="space-y-2.5">
              <li><a href="#" className="hover:text-white transition">Documentation</a></li>
              <li><a href="#" className="hover:text-white transition">API Reference</a></li>
              <li><a href="#" className="hover:text-white transition">Data Connectors</a></li>
              <li><a href="#testimonials" className="hover:text-white transition">Case Studies</a></li>
              <li><a href="#faq" className="hover:text-white transition">Security & Trust</a></li>
            </ul>
          </div>

          {/* Links Column 3 */}
          <div>
            <div className="font-semibold text-white text-sm mb-4 uppercase tracking-wider">Company</div>
            <ul className="space-y-2.5">
              <li><a href="#" className="hover:text-white transition">About Us</a></li>
              <li><a href="#" className="hover:text-white transition">Careers <span className="text-[10px] bg-indigo-900 text-indigo-300 px-2 py-0.5 rounded ml-1">We&apos;re hiring</span></a></li>
              <li><a href="#" className="hover:text-white transition">Press Kit</a></li>
              <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            &copy; {new Date().getFullYear()} CognitivePulse Inc. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-300 transition">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300 transition">Terms of Service</a>
            <a href="#" className="hover:text-slate-300 transition">Security Status</a>
          </div>
        </div>

      </div>
    </footer>
  );
};