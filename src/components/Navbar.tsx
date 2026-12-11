import React, { useState } from 'react';
import { Cpu, Menu, X, ArrowRight, ShieldCheck } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#090D16]/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <Cpu className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">
            Cognitive<span className="text-indigo-400">Pulse</span>
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#features" className="hover:text-white transition">Features</a>
          <a href="#demo" className="hover:text-white transition">Interactive Demo</a>
          <a href="#roi" className="hover:text-white transition">ROI Calculator</a>
          <a href="#pricing" className="hover:text-white transition">Pricing</a>
          <a href="#faq" className="hover:text-white transition">FAQ</a>
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
          <a href="#pricing" className="text-sm font-medium text-slate-300 hover:text-white transition">
            Sign In
          </a>
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm transition shadow-lg shadow-indigo-600/25"
          >
            Start Free Trial
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-slate-300 hover:text-white"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-[#090D16] border-b border-slate-800 px-6 py-6 space-y-4">
          <a
            href="#features"
            onClick={() => setIsOpen(false)}
            className="block text-slate-300 hover:text-white font-medium"
          >
            Features
          </a>
          <a
            href="#demo"
            onClick={() => setIsOpen(false)}
            className="block text-slate-300 hover:text-white font-medium"
          >
            Interactive Demo
          </a>
          <a
            href="#roi"
            onClick={() => setIsOpen(false)}
            className="block text-slate-300 hover:text-white font-medium"
          >
            ROI Calculator
          </a>
          <a
            href="#pricing"
            onClick={() => setIsOpen(false)}
            className="block text-slate-300 hover:text-white font-medium"
          >
            Pricing
          </a>
          <a
            href="#faq"
            onClick={() => setIsOpen(false)}
            className="block text-slate-300 hover:text-white font-medium"
          >
            FAQ
          </a>
          <div className="pt-4 border-t border-slate-800 flex flex-col gap-3">
            <a
              href="#pricing"
              onClick={() => setIsOpen(false)}
              className="w-full py-3 text-center rounded-xl bg-indigo-600 text-white font-medium"
            >
              Start Free Trial
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};
