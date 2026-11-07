import React, { useState } from 'react';
import { 
  CheckCircle2, 
  ExternalLink, 
  Sparkles, 
  ArrowRight, 
  GitBranch, 
  ShieldCheck, 
  Star, 
  Award,
  FileText
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { CertificateModal } from './CertificateModal';

export const ProjectsSection = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  return (
    <section id="projects" className="py-20 sm:py-28 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto w-full">
        
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#2EC4B6]/15 to-[#00B4D8]/15 border border-[#2EC4B6]/30 text-[#2EC4B6] font-display font-bold text-xs mb-3 shadow-sm">
            <Sparkles size={13} />
            <span>02 // MAJOR ENGINEERING SYSTEMS</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-[#221E1B] tracking-tight">
            Featured Projects & Code
          </h2>
          <p className="font-display text-base sm:text-lg text-[#6E655E] mt-2 max-w-2xl font-medium">
            Novel algorithmic architectures developed, benchmarked against rigorous adversarial stress, and published with open-source repositories.
          </p>
        </div>

        {/* Project Cards Stack */}
        <div className="space-y-12">
          {portfolioData.projects.map((proj) => (
            <div 
              key={proj.id}
              className="clay-card p-6 sm:p-9 space-y-6 relative overflow-hidden"
            >
              {/* Top Gradient Accent Bar */}
              <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${proj.gradient}`} />

              {/* Project Header Row */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-6 border-b border-[#EFE8DE]">
                <div>
                  <div className="flex items-center gap-2 flex-wrap mb-2">
                    <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-gradient-to-r from-[#FF6B6B] to-[#FFA07A] text-white shadow-sm">
                      {proj.badge}
                    </span>
                    <span className="text-xs font-mono text-[#6E655E] px-2.5 py-0.5 rounded-full bg-[#FAF7F2] border border-[#EFE8DE]">
                      {proj.category}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#221E1B]">
                    {proj.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6E655E] font-mono mt-1">
                    Role: {proj.role} • {proj.period}
                  </p>
                </div>

                {/* Direct GitHub, IEEE & Certificate Quick Buttons in Header */}
                <div className="flex items-center gap-2 flex-wrap shrink-0">
                  {proj.certificateUrl && (
                    <button
                      type="button"
                      onClick={() => setSelectedCertificate({
                        title: "Best Paper Presenter Award",
                        venue: "ICDSCNC 2026 • Published in IEEE Xplore",
                        imageUrl: proj.certificateUrl,
                        projectTitle: proj.title
                      })}
                      className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-[#FFD166] to-[#FFA07A] hover:from-[#FFA07A] hover:to-[#FF6B6B] text-[#1E1B18] hover:text-white text-xs font-mono font-bold flex items-center gap-1.5 shadow-sm hover:scale-105 transition-all duration-200"
                    >
                      <Award size={14} className="text-[#FF6B6B] group-hover:text-white" />
                      <span>View Certificate</span>
                    </button>
                  )}
                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 rounded-2xl bg-[#221E1B] hover:bg-[#38332E] text-white text-xs font-mono font-bold flex items-center gap-2 shadow-pill transition-all"
                    >
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                      </svg>
                      <span>View GitHub Repo</span>
                      <ExternalLink size={11} className="text-[#FFA07A]" />
                    </a>
                  )}
                  {proj.ieeeUrl && (
                    <a
                      href={proj.ieeeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-[#2EC4B6] to-[#00B4D8] text-white text-xs font-mono font-bold flex items-center gap-2 shadow-pill transition-all"
                    >
                      <Award size={14} />
                      <span>IEEE Paper</span>
                      <ExternalLink size={11} />
                    </a>
                  )}
                </div>
              </div>

              {/* Tagline & Punchy Description */}
              <p className="text-sm sm:text-base text-[#6E655E] leading-relaxed font-sans">
                {proj.description}
              </p>

              {/* Quantitative Metrics Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {proj.stats.map((st, sIdx) => (
                  <div 
                    key={sIdx}
                    className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EFE8DE] text-center sm:text-left"
                  >
                    <div className="font-display text-2xl sm:text-3xl font-black text-[#221E1B]">
                      {st.value}
                    </div>
                    <div className="text-xs font-display font-bold text-[#FF6B6B] uppercase tracking-wider mt-0.5">
                      {st.label}
                    </div>
                    <div className="text-[10px] text-[#6E655E] font-mono mt-0.5">
                      {st.sub}
                    </div>
                  </div>
                ))}
              </div>

              {/* Key Highlights Bulleted Strip */}
              <div className="space-y-2 pt-2">
                <p className="text-xs font-mono uppercase text-[#6E655E] tracking-wider font-bold">
                  Core Innovations:
                </p>
                <div className="space-y-2">
                  {proj.keyPoints.map((point, kIdx) => (
                    <div key={kIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#221E1B] leading-relaxed">
                      <CheckCircle2 size={16} className="text-[#2EC4B6] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack Pills & Direct Links Bar */}
              <div className="pt-4 border-t border-[#EFE8DE] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {proj.technologies.map(t => (
                    <span 
                      key={t}
                      className="px-3 py-1 rounded-xl bg-[#FAF7F2] border border-[#EFE8DE] text-xs font-mono text-[#221E1B] font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 flex-wrap">
                  {proj.certificateUrl && (
                    <button
                      type="button"
                      onClick={() => setSelectedCertificate({
                        title: "Best Paper Presenter Award",
                        venue: "ICDSCNC 2026 • Published in IEEE Xplore",
                        imageUrl: proj.certificateUrl,
                        projectTitle: proj.title
                      })}
                      className="text-xs font-mono font-bold text-[#FF6B6B] hover:text-[#FFA07A] transition-colors flex items-center gap-1 underline underline-offset-4"
                    >
                      <Award size={13} />
                      <span>View Award Certificate</span>
                    </button>
                  )}
                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono font-bold text-[#6E655E] hover:text-[#221E1B] flex items-center gap-1 transition-colors"
                    >
                      <span>github.com/rheapatel-23/...</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Certificate Modal with Doodles & Backdrop Blur */}
        <CertificateModal
          isOpen={!!selectedCertificate}
          onClose={() => setSelectedCertificate(null)}
          certificate={selectedCertificate}
        />

      </div>
    </section>
  );
};
