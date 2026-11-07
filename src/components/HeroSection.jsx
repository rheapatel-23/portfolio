import React from 'react';
import { 
  ArrowRight, 
  Award, 
  ExternalLink, 
  Sparkles,
  FileText,
  Star,
  CheckCircle2,
  Trophy,
  Code2
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const HeroSection = ({ onExploreProjects, onExploreResearch }) => {
  return (
    <section id="hero" className="relative pt-12 pb-20 sm:pt-20 sm:pb-28 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto w-full relative z-10">
        
        {/* Status Pill */}
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/95 backdrop-blur-md border border-[#EFE8DE] shadow-pill text-xs font-display font-bold text-[#181513] mb-6 hover:shadow-lg transition-all duration-300">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B6B] animate-pulse" />
          <span>Computer Science Engineer & Researcher</span>
          <span className="text-[#8C827A]">•</span>
          <span className="text-[#2EC4B6] font-semibold">Bengaluru, India</span>
        </div>

        {/* Monumental Headline with High-Contrast Typography */}
        <div className="space-y-4 mb-6 relative">
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl font-black tracking-tight text-[#181513] leading-[1.02]">
            RHEA{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0F172A] via-[#312E81] to-[#4F46E5] drop-shadow-[0_2px_14px_rgba(255,255,255,0.95)]">
              PATEL
            </span>
          </h1>

          <p className="font-display text-xl sm:text-2xl md:text-3xl font-extrabold text-[#2C2724] max-w-3xl leading-snug">
            {portfolioData.personal.tagline}
          </p>

          <p className="text-sm sm:text-base font-sans text-[#5A524C] max-w-2xl leading-relaxed">
            An engineer by education, a researcher by curiosity, and a creator by instinct. Designing resilient software systems and bridging cutting-edge computer science with real-world impact.
          </p>
        </div>

        {/* Broader Domains of Specialization Strip */}
        <div className="flex flex-wrap gap-2 mb-8">
          {portfolioData.personal.specializations.map((spec, sIdx) => (
            <span
              key={sIdx}
              className="px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-[#EFE8DE] text-xs font-mono font-semibold text-[#181513] shadow-sm hover:border-[#FF6B6B] hover:scale-105 transition-all duration-200"
            >
              ✦ {spec}
            </span>
          ))}
        </div>

        {/* High-Attention Achievement Trophy Grid */}
        <div className="mb-10">
          <p className="text-xs font-mono uppercase tracking-widest text-[#5A524C] font-bold mb-3 flex items-center gap-1.5">
            <Trophy size={14} className="text-[#FFA07A]" />
            <span>Honors & Major Milestones</span>
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {portfolioData.personal.trophies.map((trophy, idx) => (
              <div 
                key={idx}
                className="p-5 rounded-3xl bg-white/95 backdrop-blur-md border-2 border-white shadow-clay hover:scale-[1.03] hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group"
              >
                <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${trophy.accent}`} />
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FAF7F2] text-[#181513] inline-block mb-2 group-hover:bg-[#FFF4E6] transition-colors">
                  {trophy.badge}
                </span>
                <h3 className="font-display font-bold text-base text-[#181513] mb-1">
                  {trophy.title}
                </h3>
                <p className="text-xs font-mono text-[#6E655E] mb-1.5">
                  {trophy.venue}
                </p>
                <p className="text-xs font-display font-semibold text-[#FF6B6B]">
                  {trophy.highlight}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons & Verified Profiles */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={onExploreProjects}
            className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#FF6B6B] to-[#FFA07A] text-white font-display font-extrabold text-sm shadow-glow-coral hover:scale-105 hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-2 group"
          >
            <span>Explore Projects & Repos</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onExploreResearch}
            className="px-6 py-3.5 rounded-2xl bg-white hover:bg-[#FFFDF9] border-2 border-[#EFE8DE] text-[#181513] font-display font-bold text-sm shadow-pill hover:scale-105 transition-all flex items-center gap-2"
          >
            <Award size={16} className="text-[#FF6B6B]" />
            <span>Research Papers & Patent</span>
          </button>

          <div className="flex items-center gap-2 text-xs font-mono sm:ml-2">
            <a
              href={portfolioData.personal.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-3 rounded-2xl bg-white/95 border border-[#EFE8DE] hover:border-[#FF6B6B] hover:text-[#FF6B6B] text-[#181513] transition-all flex items-center gap-1.5 shadow-sm"
              title="LinkedIn"
            >
              <span>LinkedIn</span>
              <ExternalLink size={12} className="text-[#6E655E]" />
            </a>
            <a
              href={portfolioData.personal.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-3 rounded-2xl bg-white/95 border border-[#EFE8DE] hover:border-[#2EC4B6] hover:text-[#2EC4B6] text-[#181513] transition-all flex items-center gap-1.5 shadow-sm"
              title="GitHub"
            >
              <span>GitHub</span>
              <ExternalLink size={12} className="text-[#6E655E]" />
            </a>
            <a
              href={portfolioData.personal.links.ieee}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-3 rounded-2xl bg-white/95 border border-[#EFE8DE] hover:border-[#9D4EDD] hover:text-[#9D4EDD] text-[#181513] transition-all flex items-center gap-1.5 shadow-sm"
              title="IEEE Publication"
            >
              <span>IEEE Xplore</span>
              <ExternalLink size={12} className="text-[#6E655E]" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

