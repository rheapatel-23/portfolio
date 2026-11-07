import React, { useState } from 'react';
import { Award, ExternalLink, Sparkles, ChevronDown, ChevronUp, FileText, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { CertificateModal } from './CertificateModal';

export const ResearchSection = () => {
  const [expandedId, setExpandedId] = useState('ieee-paper');
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(prev => prev === id ? null : id);
  };

  return (
    <section id="research" className="py-20 sm:py-28 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto w-full">
        
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#9D4EDD]/15 to-[#7B2CBF]/15 border border-[#9D4EDD]/30 text-[#9D4EDD] font-display font-bold text-xs mb-3 shadow-sm">
            <Award size={13} />
            <span>03 // RESEARCH PAPERS & INTELLECTUAL PROPERTY</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-[#221E1B] tracking-tight">
            Peer-Reviewed Literature & Patent
          </h2>
          <p className="font-display text-base sm:text-lg text-[#6E655E] mt-2 max-w-2xl font-medium">
            International conference publications, Elsevier series literature, and patent disclosures pushing the boundaries of AI robustness and multimodal verification.
          </p>
        </div>

        {/* Publications List */}
        <div className="space-y-6">
          {portfolioData.research.map((item) => {
            const isExpanded = expandedId === item.id;

            return (
              <div 
                key={item.id}
                className="clay-card p-6 sm:p-8 space-y-4"
              >
                {/* Header line */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-gradient-to-r from-[#9D4EDD] to-[#7B2CBF] text-white shadow-sm">
                      {item.type}
                    </span>
                    {item.award && (
                      <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-gradient-to-r from-[#FFA07A] to-[#FFD166] text-[#221E1B] shadow-sm flex items-center gap-1">
                        <Award size={12} />
                        <span>{item.award}</span>
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-mono text-[#6E655E]">
                    {item.date || item.filingDate || item.status}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#221E1B]">
                  {item.title}
                </h3>

                {/* Subtitle */}
                <p className="text-xs sm:text-sm font-mono text-[#FF6B6B] font-semibold">
                  {item.venue || item.patentNumber} • {item.status}
                </p>

                {/* Abstract Text */}
                <p className={`text-xs sm:text-sm text-[#6E655E] leading-relaxed font-sans ${isExpanded ? '' : 'line-clamp-2'}`}>
                  {item.abstract}
                </p>

                {/* Footer / Links */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#EFE8DE]">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map(t => (
                      <span 
                        key={t}
                        className="px-2.5 py-1 rounded-lg bg-[#FAF7F2] text-[11px] font-mono text-[#6E655E]"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => toggleExpand(item.id)}
                      className="text-xs font-display font-bold text-[#221E1B] hover:text-[#FF6B6B] transition-colors flex items-center gap-1"
                    >
                      <span>{isExpanded ? 'Show Less' : 'Read Abstract'}</span>
                      {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>

                    {item.certificateUrl && (
                      <button
                        type="button"
                        onClick={() => setSelectedCertificate({
                          title: "Best Paper Presenter Award",
                          venue: item.venue || "ICDSCNC 2026 • Published in IEEE Xplore",
                          imageUrl: item.certificateUrl,
                          projectTitle: item.title
                        })}
                        className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#FFD166] to-[#FFA07A] text-[#1E1B18] text-xs font-display font-bold shadow-sm hover:scale-105 transition-all flex items-center gap-1.5"
                      >
                        <Award size={13} className="text-[#FF6B6B]" />
                        <span>Certificate</span>
                      </button>
                    )}

                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#FF6B6B] to-[#FFA07A] text-white text-xs font-display font-bold shadow-pill hover:scale-105 transition-all flex items-center gap-1.5"
                      >
                        <span>IEEE Xplore</span>
                        <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </div>

              </div>
            );
          })}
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

