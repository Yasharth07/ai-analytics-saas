import React, { useState } from 'react';
import { Sparkles, Menu, X, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#090D16]/80 border-b border-slate-800">
      {/* Announcement Banner */}
      <div className="bg-gradient-to-r from-indigo-900/60 via-purple-900/60 to-indigo-900/60 border-b border-indigo-500/20 py-2 px-4 text-center text-xs sm:text-sm font-medium text-indigo-200 flex items-center justify-center gap-2">
        <span className="bg-indigo-500 text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded-full tracking-wide">v3.2 Live</span>
        <span>Introducing Autonomous Predictive Queries &amp; SQL Copilot 2.0</span>
        <a href="#pricing" className="underline hover:text-white inline-flex items-center gap-1 font-semibold ml-1">
          Explore <ArrowRight className="w-3 h-3" />
        </a>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 p-0.5 shadow-lg shadow-indigo-500/30 group-hover:scale-105 transition">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-indigo-400 group-hover:rotate-12 transition" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                NexusAI
              </span>
              <span className="text-[10px] text-indigo-400 font-medium tracking-widest uppercase">Intelligence Platform</span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#demo" className="text-sm font-medium text-slate-300 hover:text-white transition">Demo</a>
            <a href="#features" className="text-sm font-medium text-slate-300 hover:text-white transition">Features</a>
            <a href="#roi" className="text-sm font-medium text-slate-300 hover:text-white transition">ROI Calculator</a>
            <a href="#testimonials" className="text-sm font-medium text-slate-300 hover:text-white transition">Reviews</a>
            <a href="#pricing" className="text-sm font-medium text-slate-300 hover:text-white transition">Pricing</a>
            <a href="#faq" className="text-sm font-medium text-slate-300 hover:text-white transition">FAQ</a>
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <a href="#pricing" className="text-sm font-medium text-slate-300 hover:text-white px-3 py-2 transition">
              Sign In
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5 transition"
            >
              <Zap className="w-4 h-4" />
              Start Free Trial
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-950/95 backdrop-blur-2xl border-b border-slate-800 px-6 py-8 space-y-4">
          <nav className="flex flex-col space-y-4">
            <a
              href="#demo"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-200 hover:text-indigo-400"
            >
              Demo
            </a>
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-200 hover:text-indigo-400"
            >
              Features
            </a>
            <a
              href="#roi"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-200 hover:text-indigo-400"
            >
              ROI Calculator
            </a>
            <a
              href="#testimonials"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-200 hover:text-indigo-400"
            >
              Reviews
            </a>
            <a
              href="#pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-200 hover:text-indigo-400"
            >
              Pricing
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-200 hover:text-indigo-400"
            >
              FAQ
            </a>
          </nav>
          <div className="pt-4 border-t border-slate-800 flex flex-col gap-3">
            <a
              href="#pricing"
              className="w-full text-center py-3 rounded-xl bg-slate-900 text-slate-200 font-semibold border border-slate-800"
            >
              Sign In
            </a>
            <a
              href="#pricing"
              className="w-full text-center py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow-lg shadow-indigo-600/30"
            >
              Start Free Trial
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
