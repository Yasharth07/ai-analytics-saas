import React, { useState } from 'react';
import { Bot, Menu, X, ArrowRight, Sparkles } from 'lucide-react';

interface NavbarProps {
  onOpenDemo: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDemo }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-white via-slate-200 to-indigo-400 bg-clip-text text-transparent">
              NexusAI
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-slate-300 hover:text-white transition">
              Features
            </a>
            <a href="#demo" className="text-sm font-medium text-slate-300 hover:text-white transition">
              Live Simulator
            </a>
            <a href="#pricing" className="text-sm font-medium text-slate-300 hover:text-white transition">
              Pricing
            </a>
            <a href="#testimonials" className="text-sm font-medium text-slate-300 hover:text-white transition">
              Testimonials
            </a>
            <a href="#faq" className="text-sm font-medium text-slate-300 hover:text-white transition">
              FAQ
            </a>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={onOpenDemo}
              className="text-sm font-medium text-slate-300 hover:text-white px-4 py-2 transition"
            >
              Sign In
            </button>
            <button 
              onClick={onOpenDemo}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm shadow-lg shadow-indigo-600/30 transition transform hover:-translate-y-0.5"
            >
              <Sparkles className="w-4 h-4 text-pink-300" />
              Start Free Trial
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 transition"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="md:hidden bg-slate-950 border-b border-slate-800 px-4 pt-2 pb-6 space-y-4">
          <a 
            href="#features" 
            onClick={() => setIsOpen(false)}
            className="block py-2 text-base font-medium text-slate-300 hover:text-white"
          >
            Features
          </a>
          <a 
            href="#demo" 
            onClick={() => setIsOpen(false)}
            className="block py-2 text-base font-medium text-slate-300 hover:text-white"
          >
            Live Simulator
          </a>
          <a 
            href="#pricing" 
            onClick={() => setIsOpen(false)}
            className="block py-2 text-base font-medium text-slate-300 hover:text-white"
          >
            Pricing
          </a>
          <a 
            href="#testimonials" 
            onClick={() => setIsOpen(false)}
            className="block py-2 text-base font-medium text-slate-300 hover:text-white"
          >
            Testimonials
          </a>
          <a 
            href="#faq" 
            onClick={() => setIsOpen(false)}
            className="block py-2 text-base font-medium text-slate-300 hover:text-white"
          >
            FAQ
          </a>
          <div className="pt-4 flex flex-col gap-3">
            <button 
              onClick={() => { setIsOpen(false); onOpenDemo(); }}
              className="w-full py-3 rounded-xl bg-indigo-600 text-white font-medium flex items-center justify-center gap-2"
            >
              Start Free Trial <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};