import React, { useEffect } from 'react';
import { X, ExternalLink, Award, Sparkles, CheckCircle2 } from 'lucide-react';

export const CertificateModal = ({ isOpen, onClose, certificate }) => {
  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !certificate) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#181513]/55 backdrop-blur-md transition-opacity duration-300 animate-fade-in"
      onClick={onClose}
    >
      {/* Outer wrapper to hold decorative doodles around the card */}
      <div 
        className="relative max-w-lg w-full"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* DOODLE 1: Top-Left Golden Starburst & Laurel Doodle */}
        <div className="absolute -top-10 -left-10 pointer-events-none hidden sm:block animate-soft-float">
          <svg className="w-20 h-20 text-[#FFD166] drop-shadow-sm" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            {/* Playful star cluster */}
            <path d="M45,20 L50,5 L55,20 L70,25 L55,30 L50,45 L45,30 L30,25 Z" fill="#FFD166" fillOpacity="0.4" />
            <path d="M22,45 Q26,38 32,42" />
            <circle cx="20" cy="55" r="3" fill="#FFA07A" />
            <circle cx="68" cy="18" r="2.5" fill="#FF6B6B" />
            <path d="M15,30 Q25,18 40,15" strokeDasharray="3 3" />
          </svg>
        </div>

        {/* DOODLE 2: Top-Right Coral Sparkle Burst */}
        <div className="absolute -top-9 -right-9 pointer-events-none hidden sm:block animate-soft-float" style={{ animationDelay: '1.2s' }}>
          <svg className="w-20 h-20 text-[#FF6B6B] drop-shadow-sm" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            {/* Four-point sparkling star */}
            <path d="M50,15 Q50,42 22,50 Q50,58 50,85 Q50,58 78,50 Q50,42 50,15 Z" fill="#FF6B6B" fillOpacity="0.25" />
            <path d="M78,22 L78,32 M73,27 L83,27" />
            <circle cx="82" cy="65" r="3.5" fill="#FFD166" />
            <path d="M60,18 Q72,12 85,20" stroke="#FFA07A" strokeDasharray="2 3" />
          </svg>
        </div>

        {/* DOODLE 3: Bottom-Left Mint Squiggle & Celebration Dots */}
        <div className="absolute -bottom-10 -left-10 pointer-events-none hidden sm:block animate-soft-float" style={{ animationDelay: '2.4s' }}>
          <svg className="w-20 h-20 text-[#2EC4B6] drop-shadow-sm" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            {/* Wavy celebratory ribbon curve */}
            <path d="M20,40 Q35,18 50,40 T80,40" />
            <circle cx="25" cy="60" r="3.5" fill="#2EC4B6" />
            <circle cx="45" cy="68" r="2.5" fill="#FF6B6B" />
            <circle cx="65" cy="58" r="4" fill="#FFD166" />
            <path d="M30,75 L38,82 M45,78 L45,86" stroke="#9D4EDD" />
          </svg>
        </div>

        {/* DOODLE 4: Bottom-Right Medal Badge & Radiating Sparks */}
        <div className="absolute -bottom-10 -right-9 pointer-events-none hidden sm:block animate-soft-float" style={{ animationDelay: '0.8s' }}>
          <svg className="w-20 h-20 text-[#FFA07A] drop-shadow-sm" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            {/* Medal ribbon doodle */}
            <circle cx="50" cy="38" r="18" fill="#FFA07A" fillOpacity="0.25" />
            <path d="M42,52 L34,75 L48,68 L62,75 L54,52" fill="#FF6B6B" fillOpacity="0.2" />
            <path d="M50,28 L52,34 L58,35 L53,39 L54,45 L50,41 L46,45 L47,39 L42,35 L48,34 Z" fill="#FFD166" />
            <path d="M72,32 L80,28 M74,44 L82,46" stroke="#FFD166" />
          </svg>
        </div>

        {/* The Card Modal Container */}
        <div className="clay-card p-5 sm:p-6 bg-white/95 backdrop-blur-2xl border-2 border-white/95 shadow-[0_24px_50px_-10px_rgba(20,18,16,0.35)] relative overflow-hidden">
          
          {/* Top Rainbow Accent Strip */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#FF6B6B] via-[#FFA07A] via-[#FFD166] via-[#2EC4B6] to-[#9D4EDD]" />

          {/* Modal Header */}
          <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#EFE8DE] mb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#FFD166]/25 to-[#FFA07A]/25 border border-[#FFD166]/50 text-xs font-mono font-bold text-[#1E1B18] mb-1.5">
                <Award size={13} className="text-[#FF6B6B]" />
                <span>Verified Conference Credential</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-black text-[#1E1B18]">
                {certificate.title || "Best Paper Presenter Award"}
              </h3>
              <p className="text-xs font-mono text-[#6E655E] mt-0.5">
                {certificate.venue || "ICDSCNC 2026 • Published in IEEE Xplore"}
              </p>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-2 rounded-2xl bg-[#FAF7F2] hover:bg-[#FF6B6B] hover:text-white text-[#6E655E] transition-all duration-200 border border-[#EFE8DE] shrink-0"
              aria-label="Close Certificate Card"
            >
              <X size={18} />
            </button>
          </div>

          {/* Certificate Image Frame */}
          <div className="relative rounded-2xl overflow-hidden border-2 border-[#EFE8DE] bg-[#FAF7F2] shadow-inner mb-4 group">
            <img 
              src={certificate.imageUrl || "/best-paper-presenter-award.jpeg"} 
              alt={certificate.title || "Best Paper Presenter Award Certificate"}
              className="w-full h-auto max-h-[55vh] object-contain mx-auto transition-transform duration-300 group-hover:scale-[1.01]"
              loading="eager"
            />
          </div>

          {/* Modal Footer with Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <p className="text-[11px] font-mono text-[#6E655E] text-center sm:text-left">
              ✦ Hyb-Detect: Multimodal Deepfake Verification System
            </p>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <a
                href={certificate.imageUrl || "/best-paper-presenter-award.jpeg"}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#FF6B6B] to-[#FFA07A] text-white text-xs font-mono font-bold flex items-center gap-1.5 shadow-sm hover:scale-105 transition-all"
              >
                <span>Full Resolution Preview</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

