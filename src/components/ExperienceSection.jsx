import React from 'react';
import { Briefcase, Calendar, CheckCircle2, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const ExperienceSection = () => {
  return (
    <section id="experience" className="py-20 sm:py-28 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto w-full">
        
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#00B4D8]/15 to-[#2EC4B6]/15 border border-[#00B4D8]/30 text-[#00B4D8] font-display font-bold text-xs mb-3 shadow-sm">
            <Sparkles size={13} />
            <span>05 // PROFESSIONAL HISTORY</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-[#221E1B] tracking-tight">
            Work Experience
          </h2>
          <p className="font-display text-base sm:text-lg text-[#6E655E] mt-2 max-w-2xl font-medium">
            Software engineering internships spanning production Java enterprise architecture, secure multithreading, and generative AI synthesis.
          </p>
        </div>

        {/* Experience Stack */}
        <div className="space-y-8">
          {portfolioData.experience.map((exp, idx) => (
            <div 
              key={idx}
              className="clay-card p-6 sm:p-9 space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#EFE8DE]">
                <div>
                  <h3 className="font-display text-2xl font-extrabold text-[#221E1B]">
                    {exp.role}
                  </h3>
                  <p className="font-mono text-xs sm:text-sm text-[#FF6B6B] font-bold mt-0.5">
                    {exp.company} • {exp.location}
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FAF7F2] border border-[#EFE8DE] text-xs font-mono text-[#6E655E] self-start sm:self-auto">
                  <Calendar size={13} className="text-[#2EC4B6]" />
                  <span>{exp.period}</span>
                </div>
              </div>

              {/* Highlights */}
              <div className="space-y-2.5">
                {exp.highlights.map((hl, hIdx) => (
                  <div key={hIdx} className="flex items-start gap-3">
                    <CheckCircle2 size={16} className="text-[#2EC4B6] shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm text-[#6E655E] leading-relaxed font-sans">
                      {hl}
                    </p>
                  </div>
                ))}
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2 pt-3 border-t border-[#EFE8DE]">
                {exp.skills.map(s => (
                  <span 
                    key={s}
                    className="px-3 py-1 rounded-xl bg-[#FAF7F2] border border-[#EFE8DE] text-xs font-mono text-[#221E1B] font-medium"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

