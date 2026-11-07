import React from 'react';
import { GraduationCap, Award, Brain, Zap, Shield, Sparkles, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const AboutSection = () => {
  return (
    <section id="about" className="py-20 sm:py-28 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto w-full">
        
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#FF6B6B]/15 to-[#FFA07A]/15 border border-[#FF6B6B]/30 text-[#FF6B6B] font-display font-bold text-xs mb-3 shadow-sm">
            <Sparkles size={13} />
            <span>01 // PROFILE & FOUNDATIONS</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-[#221E1B] tracking-tight">
            {portfolioData.about.headline}
          </h2>
        </div>

        {/* 3 Core Highlight Cards Instead of Long Text Walls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
          {portfolioData.about.highlights.map((item, idx) => (
            <div 
              key={idx}
              className="clay-card p-6 bg-gradient-to-br from-white via-white to-[#FAF7F2] border-2 border-white shadow-clay relative overflow-hidden"
            >
              <div className="w-8 h-1 bg-gradient-to-r from-[#FF6B6B] to-[#FFA07A] rounded-full mb-3" />
              <h3 className="font-display font-bold text-lg text-[#221E1B] mb-1.5">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#6E655E] leading-relaxed font-sans">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Domains of Expertise with Vivid Gradients */}
        <div className="mb-14">
          <h3 className="font-display text-2xl font-bold text-[#221E1B] mb-5">
            Technical Research Domains
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {portfolioData.about.domains.map((dom, dIdx) => (
              <div 
                key={dIdx}
                className="clay-card p-6 relative overflow-hidden group hover:scale-[1.02] transition-all"
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${dom.gradient} text-white flex items-center justify-center font-bold text-lg mb-4 shadow-md`}>
                  0{dIdx + 1}
                </div>
                <h4 className="font-display font-bold text-base text-[#221E1B] mb-2 group-hover:text-[#FF6B6B] transition-colors">
                  {dom.title}
                </h4>
                <p className="text-xs text-[#6E655E] leading-relaxed font-sans">
                  {dom.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Academic Journey Timeline */}
        <div className="clay-card p-6 sm:p-8 bg-white/95">
          <div className="flex items-center gap-3 pb-4 border-b border-[#EFE8DE] mb-6">
            <div className="p-3 rounded-2xl bg-gradient-to-tr from-[#FF6B6B] to-[#FFA07A] text-white shadow-pill">
              <GraduationCap size={22} />
            </div>
            <div>
              <h3 className="font-display font-bold text-xl text-[#221E1B]">Academic Credentials</h3>
              <p className="text-xs font-mono text-[#6E655E]">Sai Vidya Institute of Technology & Kendriya Vidyalaya No. 2</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {portfolioData.about.education.map((edu, idx) => (
              <div 
                key={idx}
                className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#EFE8DE] hover:border-[#FF6B6B] transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#2EC4B6]/15 text-[#2EC4B6]">
                    {edu.grade}
                  </span>
                  <span className="text-[11px] font-mono text-[#6E655E]">{edu.timeline}</span>
                </div>
                <h4 className="font-display font-bold text-sm text-[#221E1B] mb-1">
                  {edu.degree}
                </h4>
                <p className="text-xs text-[#6E655E] font-mono mb-2">
                  {edu.institution}
                </p>
                {edu.highlights && (
                  <p className="text-[11px] font-mono text-[#221E1B] bg-white p-2 rounded-xl border border-[#EFE8DE]">
                    ★ {edu.highlights}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

