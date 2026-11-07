import React, { useState } from 'react';
import { FileText, Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Navbar = ({ activeSection, onNavigate }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#FAF7F2]/90 backdrop-blur-xl border-b border-[#EFE8DE]/80 transition-all duration-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-20 flex items-center justify-between">
          
          {/* Logo / Monogram */}
          <button
            onClick={() => onNavigate('hero')}
            className="flex items-center gap-3 group text-left"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#FF6B6B] to-[#FFA07A] text-white font-display font-extrabold text-base flex items-center justify-center shadow-pill group-hover:scale-105 group-hover:rotate-2 transition-all duration-200">
              RP
            </div>
            <div>
              <span className="font-display font-bold text-lg tracking-tight text-[#221E1B] group-hover:text-[#FF6B6B] transition-colors">
                Rhea Patel
              </span>
              <p className="text-[11px] font-mono text-[#6E655E] hidden sm:block">
                Computer Science Engineer & Researcher
              </p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5 bg-white/95 px-4 py-2 rounded-full border border-[#EFE8DE] shadow-pill">
            {portfolioData.sections.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <button
                  key={sec.id}
                  onClick={() => onNavigate(sec.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-display font-bold transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#FF6B6B] to-[#FFA07A] text-white shadow-sm scale-105'
                      : 'text-[#6E655E] hover:text-[#221E1B] hover:bg-[#FAF7F2]'
                  }`}
                >
                  {sec.label}
                </button>
              );
            })}
          </nav>

          {/* Resume PDF Download */}
          <div className="flex items-center gap-2">
            <a
              href="/Rhea Patel.pdf"
              download="Rhea_Patel_Resume.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#2EC4B6] to-[#20B2AA] text-white font-display font-bold text-xs shadow-pill hover:scale-105 hover:-translate-y-0.5 transition-all duration-200"
            >
              <FileText size={14} />
              <span>Resume (PDF)</span>
            </a>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2.5 rounded-2xl bg-white border border-[#EFE8DE] text-[#221E1B] shadow-sm"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#FAF7F2]/95 backdrop-blur-2xl pt-24 px-6 md:hidden flex flex-col justify-between pb-10 animate-fade-in">
          <div className="space-y-2">
            <div className="flex items-center justify-between pb-4 border-b border-[#EFE8DE]">
              <span className="text-xs font-mono uppercase tracking-wider text-[#6E655E]">Menu</span>
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 rounded-xl bg-white border border-[#EFE8DE]"
              >
                <X size={18} />
              </button>
            </div>
            {portfolioData.sections.map((sec) => (
              <button
                key={sec.id}
                onClick={() => {
                  onNavigate(sec.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full text-left py-3.5 px-5 rounded-2xl text-lg font-display font-bold transition-all ${
                  activeSection === sec.id
                    ? 'bg-gradient-to-r from-[#FF6B6B] to-[#FFA07A] text-white shadow-sm'
                    : 'text-[#221E1B] hover:bg-white'
                }`}
              >
                {sec.label}
              </button>
            ))}
          </div>

          <div className="pt-6 border-t border-[#EFE8DE] space-y-3">
            <a
              href="/Rhea Patel.pdf"
              download="Rhea_Patel_Resume.pdf"
              className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-[#2EC4B6] to-[#20B2AA] text-white font-display font-bold text-center block text-sm shadow-pill"
            >
              Download Resume (PDF)
            </a>
            <p className="text-xs text-center text-[#6E655E] font-mono">
              Bengaluru, India • rheapatel2307@gmail.com
            </p>
          </div>
        </div>
      )}
    </>
  );
};

