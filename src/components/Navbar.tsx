import React, { useState, useEffect } from 'react';
import { BarChart3, Menu, X, ChevronRight, Sparkles } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-[#0B0F19]/90 backdrop-blur-md border-b border-slate-800 shadow-xl' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
              NexusAI <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 font-medium">v3.0</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('features')} className="text-sm font-medium text-slate-300 hover:text-white transition">
              Features
            </button>
            <button onClick={() => scrollToSection('demo')} className="text-sm font-medium text-slate-300 hover:text-white transition flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> Live Demo
            </button>
            <button onClick={() => scrollToSection('testimonials')} className="text-sm font-medium text-slate-300 hover:text-white transition">
              Testimonials
            </button>
            <button onClick={() => scrollToSection('pricing')} className="text-sm font-medium text-slate-300 hover:text-white transition">
              Pricing
            </button>
            <button onClick={() => scrollToSection('faq')} className="text-sm font-medium text-slate-300 hover:text-white transition">
              FAQ
            </button>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <button onClick={() => scrollToSection('pricing')} className="text-sm font-medium text-slate-300 hover:text-white transition px-4 py-2">
              Sign In
            </button>
            <button 
              onClick={() => scrollToSection('demo')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-medium text-sm shadow-lg shadow-indigo-600/30 transition transform hover:-translate-y-0.5"
            >
              Get Started Free
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-400 hover:text-white focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0F172A] border-b border-slate-800 px-4 pt-4 pb-6 space-y-3">
          <button onClick={() => scrollToSection('features')} className="block w-full text-left py-2 text-slate-300 hover:text-white font-medium">
            Features
          </button>
          <button onClick={() => scrollToSection('demo')} className="block w-full text-left py-2 text-slate-300 hover:text-white font-medium">
            Live Demo
          </button>
          <button onClick={() => scrollToSection('testimonials')} className="block w-full text-left py-2 text-slate-300 hover:text-white font-medium">
            Testimonials
          </button>
          <button onClick={() => scrollToSection('pricing')} className="block w-full text-left py-2 text-slate-300 hover:text-white font-medium">
            Pricing
          </button>
          <button onClick={() => scrollToSection('faq')} className="block w-full text-left py-2 text-slate-300 hover:text-white font-medium">
            FAQ
          </button>
          <div className="pt-4 flex flex-col gap-3">
            <button 
              onClick={() => scrollToSection('demo')}
              className="w-full py-3 rounded-xl bg-indigo-600 text-white font-medium text-center shadow-lg shadow-indigo-600/30"
            >
              Get Started Free
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
