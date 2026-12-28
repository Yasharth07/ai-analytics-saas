import React, { useState } from 'react';
import { Cpu, Menu, X, ArrowRight, Sparkles } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:scale-105 transition">
              <Cpu className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg tracking-tight text-white flex items-center gap-1.5">
                CogniPulse <Sparkles className="w-4 h-4 text-cyan-400 inline" />
              </span>
              <span className="text-xs text-slate-400 tracking-wider font-medium">AI ANALYTICS</span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-slate-300 hover:text-white transition">Features</a>
            <a href="#dashboard" className="text-sm font-medium text-slate-300 hover:text-white transition">Live Demo</a>
            <a href="#testimonials" className="text-sm font-medium text-slate-300 hover:text-white transition">Testimonials</a>
            <a href="#pricing" className="text-sm font-medium text-slate-300 hover:text-white transition">Pricing</a>
            <a href="#faq" className="text-sm font-medium text-slate-300 hover:text-white transition">FAQ</a>
          </nav>

          {/* CTA Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <a href="#pricing" className="text-sm font-medium text-slate-300 hover:text-white px-4 py-2 transition">
              Sign In
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm shadow-lg shadow-indigo-600/25 transition"
            >
              Start Free Trial <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl bg-slate-900 text-slate-300 hover:text-white border border-slate-800 transition"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-6 py-6 space-y-4 animate-in fade-in slide-in-from-top-4">
          <a
            href="#features"
            onClick={() => setIsOpen(false)}
            className="block text-base font-medium text-slate-300 hover:text-white"
          >
            Features
          </a>
          <a
            href="#dashboard"
            onClick={() => setIsOpen(false)}
            className="block text-base font-medium text-slate-300 hover:text-white"
          >
            Live Demo
          </a>
          <a
            href="#testimonials"
            onClick={() => setIsOpen(false)}
            className="block text-base font-medium text-slate-300 hover:text-white"
          >
            Testimonials
          </a>
          <a
            href="#pricing"
            onClick={() => setIsOpen(false)}
            className="block text-base font-medium text-slate-300 hover:text-white"
          >
            Pricing
          </a>
          <a
            href="#faq"
            onClick={() => setIsOpen(false)}
            className="block text-base font-medium text-slate-300 hover:text-white"
          >
            FAQ
          </a>
          <div className="pt-4 border-t border-slate-800 flex flex-col gap-3">
            <a
              href="#pricing"
              onClick={() => setIsOpen(false)}
              className="w-full text-center py-3 rounded-xl bg-slate-800 text-white font-medium"
            >
              Sign In
            </a>
            <a
              href="#pricing"
              onClick={() => setIsOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-indigo-600 text-white font-medium"
            >
              Start Free Trial <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}