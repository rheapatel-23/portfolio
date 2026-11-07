import React, { useState } from 'react';
import { Award, Sparkles, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const SkillsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState(0);

  return (
    <section id="skills" className="py-20 sm:py-28 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto w-full">
        
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#FFD166]/20 to-[#FFA07A]/20 border border-[#FFD166]/40 text-[#221E1B] font-display font-bold text-xs mb-3 shadow-sm">
            <Sparkles size={13} className="text-[#FFA07A]" />
            <span>04 // TECHNICAL MATRIX & CERTIFICATIONS</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-[#221E1B] tracking-tight">
            Technical Stack & Expertise
          </h2>
          <p className="font-display text-base sm:text-lg text-[#6E655E] mt-2 max-w-2xl font-medium">
            Core computational competencies across deep learning architectures, end-to-end data pipelines, distributed computing, and software systems.
          </p>
        </div>

        {/* Category Selector Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {portfolioData.skills.categories.map((cat, idx) => (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(idx)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-display font-bold transition-all ${
                selectedCategory === idx
                  ? 'bg-gradient-to-r from-[#FF6B6B] to-[#FFA07A] text-white shadow-pill scale-105'
                  : 'bg-white border border-[#EFE8DE] text-[#6E655E] hover:text-[#221E1B] hover:bg-[#FAF7F2]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Active Category Display Box */}
        <div className="clay-card p-6 sm:p-8 mb-12">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#EFE8DE]">
            <h3 className="font-display text-xl font-bold text-[#221E1B]">
              {portfolioData.skills.categories[selectedCategory].name}
            </h3>
            <span className="text-xs font-mono text-[#FF6B6B] font-bold">
              {portfolioData.skills.categories[selectedCategory].skills.length} core competencies
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {portfolioData.skills.categories[selectedCategory].skills.map((skill, sIdx) => (
              <div 
                key={sIdx}
                className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EFE8DE] flex items-center gap-3 hover:border-[#FF6B6B] hover:scale-105 transition-all duration-200"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#FF6B6B] to-[#FFA07A] shrink-0" />
                <span className="text-xs sm:text-sm font-mono text-[#221E1B] font-semibold">
                  {skill}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Professional Certifications Row */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <Award size={20} className="text-[#2EC4B6]" />
            <h3 className="font-display text-2xl font-bold text-[#221E1B]">
              Verified Professional Certifications
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {portfolioData.skills.certifications.map((cert, cIdx) => (
              <div 
                key={cIdx}
                className="clay-card p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#2EC4B6]/15 text-[#2EC4B6] shadow-sm">
                    {cert.timeline}
                  </span>
                  <h4 className="font-display font-bold text-base text-[#221E1B] mt-3 mb-1">
                    {cert.title}
                  </h4>
                  <p className="text-xs font-mono text-[#FF6B6B] font-bold mb-2">
                    {cert.issuer} • {cert.badge}
                  </p>
                  <p className="text-xs text-[#6E655E] leading-relaxed font-sans">
                    {cert.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

