import React, { useState } from 'react';
import { BarChart3, Menu, X, Sparkles, ArrowRight } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
              Nexus<span className="text-indigo-400">AI</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-slate-300 hover:text-white transition">
              Features
            </a>
            <a href="#demo" className="text-sm font-medium text-slate-300 hover:text-white transition">
              Live Demo
            </a>
            <a href="#testimonials" className="text-sm font-medium text-slate-300 hover:text-white transition">
              Case Studies
            </a>
            <a href="#pricing" className="text-sm font-medium text-slate-300 hover:text-white transition">
              Pricing
            </a>
            <a href="#faq" className="text-sm font-medium text-slate-300 hover:text-white transition">
              FAQ
            </a>
          </nav>

          {/* Right CTA Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button className="text-sm font-medium text-slate-300 hover:text-white px-4 py-2 transition">
              Sign In
            </button>
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 px-4.5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-lg shadow-indigo-600/20 transition hover:scale-[1.02]"
            >
              <Sparkles className="w-4 h-4" />
              Start Free Trial
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 transition"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 pt-4 pb-6 space-y-4">
          <a
            href="#features"
            onClick={() => setIsOpen(false)}
            className="block text-base font-medium text-slate-300 hover:text-white"
          >
            Features
          </a>
          <a
            href="#demo"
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
            Case Studies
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
            <button className="w-full py-2.5 text-center text-sm font-medium text-slate-300 hover:text-white">
              Sign In
            </button>
            <a
              href="#pricing"
              onClick={() => setIsOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-indigo-600 text-white font-semibold shadow-lg shadow-indigo-600/25"
            >
              Start Free Trial <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}