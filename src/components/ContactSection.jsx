import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Copy, 
  CheckCircle2, 
  ExternalLink, 
  FileText, 
  Send,
  Sparkles,
  Loader2,
  AlertCircle
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import confetti from 'canvas-confetti';

export const ContactSection = () => {
  const [copiedField, setCopiedField] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [validationError, setValidationError] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const recipientEmail = portfolioData.personal.email || 'rheapatel2307@gmail.com';
  const formspreeId = portfolioData.personal.formspreeId;

  const emailSubject = formData.name 
    ? `Portfolio Inquiry from ${formData.name}` 
    : 'Engineering & Research Collaboration Inquiry';

  const emailBody = `${formData.message || ''}\n\n---\nSender: ${formData.name || 'Visitor'}\nEmail: ${formData.email || 'Not provided'}\nSent from Rhea Patel's Interactive Portfolio`;

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${recipientEmail}&su=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(emailBody)}`;

  const mailtoUrl = `mailto:${recipientEmail}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(emailBody)}`;

  const validateForm = () => {
    if (!formData.name.trim()) {
      setValidationError('Please enter your name.');
      return false;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setValidationError('Please provide a valid contact email.');
      return false;
    }
    if (!formData.message.trim()) {
      setValidationError('Please enter a brief note or message.');
      return false;
    }
    setValidationError('');
    return true;
  };

  // Synchronous Gmail launch (never blocked by browser popup blockers)
  const handleSendViaGmail = (e) => {
    if (e) e.preventDefault();
    if (!validateForm()) return;

    window.open(gmailComposeUrl, '_blank');
    setIsSent(true);
    confetti({
      particleCount: 75,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#FF6B6B', '#FFA07A', '#2EC4B6', '#9D4EDD', '#FFD166']
    });
  };

  // Synchronous Mail client launch
  const handleSendViaMailto = (e) => {
    if (e) e.preventDefault();
    if (!validateForm()) return;

    window.location.href = mailtoUrl;
    setIsSent(true);
    confetti({
      particleCount: 75,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#FF6B6B', '#FFA07A', '#2EC4B6', '#9D4EDD', '#FFD166']
    });
  };

  // Direct AJAX submission if Formspree ID is configured
  const handleFormspreeSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (!formspreeId) {
      handleSendViaGmail();
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `✦ Portfolio Inquiry from ${formData.name}`
        })
      });

      if (res.ok) {
        setIsSent(true);
        confetti({
          particleCount: 75,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#FF6B6B', '#FFA07A', '#2EC4B6', '#9D4EDD', '#FFD166']
        });
      } else {
        // Fallback to Gmail
        handleSendViaGmail();
      }
    } catch (err) {
      console.warn('Formspree dispatch error, falling back to Gmail:', err);
      handleSendViaGmail();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto w-full">
        
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#FF6B6B]/15 to-[#FFA07A]/15 border border-[#FF6B6B]/30 text-[#FF6B6B] font-display font-bold text-xs mb-3 shadow-sm">
            <Sparkles size={13} />
            <span>06 // CONNECT & COLLABORATE</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-[#221E1B] tracking-tight">
            Let's Build Something Exceptional
          </h2>
          <p className="font-display text-base sm:text-lg text-[#6E655E] mt-2 max-w-2xl font-medium">
            Available for full-time AI/ML engineering roles, software architecture positions, and research collaborations.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          
          {/* Left Cards */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Email Card */}
            <div className="clay-card p-5 flex items-center justify-between group">
              <a 
                href={mailtoUrl}
                className="flex items-center gap-3 overflow-hidden flex-1 mr-2 hover:opacity-85 transition-opacity"
                title="Click to write email directly"
              >
                <div className="p-3 rounded-2xl bg-gradient-to-tr from-[#FF6B6B] to-[#FFA07A] text-white shadow-pill shrink-0">
                  <Mail size={18} />
                </div>
                <div className="truncate">
                  <p className="text-[10px] font-mono uppercase text-[#6E655E]">Email Address</p>
                  <p className="text-sm font-mono text-[#221E1B] font-bold truncate group-hover:text-[#FF6B6B] transition-colors">
                    {recipientEmail}
                  </p>
                </div>
              </a>
              <button
                onClick={() => handleCopy(recipientEmail, 'email')}
                className="p-2.5 rounded-2xl bg-[#FAF7F2] border border-[#EFE8DE] hover:bg-[#FF6B6B] hover:text-white transition-all shrink-0"
                title="Copy Email"
              >
                {copiedField === 'email' ? <CheckCircle2 size={16} className="text-[#2EC4B6]" /> : <Copy size={16} />}
              </button>
            </div>

            {/* Phone Card */}
            <div className="clay-card p-5 flex items-center justify-between group">
              <a 
                href={`tel:${portfolioData.personal.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 overflow-hidden flex-1 mr-2 hover:opacity-85 transition-opacity"
                title="Click to call"
              >
                <div className="p-3 rounded-2xl bg-gradient-to-tr from-[#2EC4B6] to-[#20B2AA] text-white shadow-pill shrink-0">
                  <Phone size={18} />
                </div>
                <div className="truncate">
                  <p className="text-[10px] font-mono uppercase text-[#6E655E]">Phone Contact</p>
                  <p className="text-sm font-mono text-[#221E1B] font-bold truncate group-hover:text-[#2EC4B6] transition-colors">
                    {portfolioData.personal.phone}
                  </p>
                </div>
              </a>
              <button
                onClick={() => handleCopy(portfolioData.personal.phone, 'phone')}
                className="p-2.5 rounded-2xl bg-[#FAF7F2] border border-[#EFE8DE] hover:bg-[#2EC4B6] hover:text-white transition-all shrink-0"
                title="Copy Phone"
              >
                {copiedField === 'phone' ? <CheckCircle2 size={16} className="text-[#2EC4B6]" /> : <Copy size={16} />}
              </button>
            </div>

            {/* Location Card */}
            <div className="clay-card p-5 flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-gradient-to-tr from-[#9D4EDD] to-[#7B2CBF] text-white shadow-pill">
                <MapPin size={18} />
              </div>
              <div>
                <p className="text-[10px] font-mono uppercase text-[#6E655E]">Location</p>
                <p className="text-sm font-mono text-[#221E1B] font-bold">
                  {portfolioData.personal.location}
                </p>
              </div>
            </div>

            {/* Verified Profiles Box */}
            <div className="clay-card p-5 space-y-3">
              <p className="text-xs font-mono uppercase tracking-wider text-[#6E655E]">
                Verified Profiles
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <a
                  href={portfolioData.personal.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-[#FAF7F2] hover:bg-white border border-[#EFE8DE] text-xs font-display font-bold text-[#221E1B] flex items-center justify-between group transition-all shadow-sm"
                >
                  <span>LinkedIn</span>
                  <ExternalLink size={12} className="text-[#FF6B6B] group-hover:translate-x-0.5 transition-transform" />
                </a>
                <a
                  href={portfolioData.personal.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-[#FAF7F2] hover:bg-white border border-[#EFE8DE] text-xs font-display font-bold text-[#221E1B] flex items-center justify-between group transition-all shadow-sm"
                >
                  <span>GitHub</span>
                  <ExternalLink size={12} className="text-[#2EC4B6] group-hover:translate-x-0.5 transition-transform" />
                </a>
                <a
                  href={portfolioData.personal.links.ieee}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-[#FAF7F2] hover:bg-white border border-[#EFE8DE] text-xs font-display font-bold text-[#221E1B] flex items-center justify-between group transition-all shadow-sm"
                >
                  <span>IEEE Paper</span>
                  <ExternalLink size={12} className="text-[#9D4EDD] group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </div>

            {/* Download Official CV */}
            <a
              href="/Rhea Patel.pdf"
              download="Rhea_Patel_Resume.pdf"
              className="clay-card p-4 flex items-center justify-center gap-2 text-xs font-display font-bold text-white bg-gradient-to-r from-[#2EC4B6] via-[#20B2AA] to-[#00B4D8] hover:scale-105 transition-all shadow-pill"
            >
              <FileText size={16} />
              <span>Download Official Resume (PDF)</span>
            </a>

          </div>

          {/* Right Message Box */}
          <div className="lg:col-span-7">
            <div className="clay-card p-6 sm:p-8 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-display text-2xl font-extrabold text-[#221E1B]">
                    Direct Dispatch
                  </h3>
                  <span className="text-[11px] font-mono font-bold text-[#2EC4B6] bg-[#2EC4B6]/10 px-2.5 py-1 rounded-full border border-[#2EC4B6]/20">
                    Instant Delivery
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#6E655E] mb-6 font-sans">
                  Send a direct message regarding engineering roles, research opportunities, or technical inquiries.
                </p>

                {isSent ? (
                  <div className="p-6 sm:p-8 rounded-3xl bg-white border-2 border-[#2EC4B6]/40 text-center space-y-4 shadow-sm animate-scale-up">
                    <div className="w-14 h-14 rounded-full bg-[#2EC4B6]/15 text-[#2EC4B6] flex items-center justify-center mx-auto shadow-inner">
                      <CheckCircle2 size={32} />
                    </div>
                    <div>
                      <h4 className="font-display font-black text-xl text-[#221E1B]">
                        {formspreeId ? "Message Delivered to Rhea's Inbox!" : "Inquiry Prepared & Opened!"}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#6E655E] max-w-md mx-auto mt-1 font-sans">
                        {formspreeId ? (
                          <>Your message was transmitted directly to <strong className="text-[#221E1B] font-mono">{recipientEmail}</strong> via Formspree. Rhea will reply promptly.</>
                        ) : (
                          <>Your message has been pre-addressed to <strong className="text-[#221E1B] font-mono">{recipientEmail}</strong>. Simply click "Send" in your mail composer window.</>
                        )}
                      </p>
                    </div>

                    {/* Formatted Preview Box */}
                    <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#EFE8DE] text-left text-xs font-mono text-[#221E1B] max-h-36 overflow-y-auto space-y-1">
                      <p className="text-[#6E655E] text-[10px] uppercase font-bold">Delivered Message Summary:</p>
                      <p className="whitespace-pre-line text-[#221E1B] font-sans text-xs">{formData.message}</p>
                      <p className="text-[11px] text-[#6E655E] border-t border-[#EFE8DE] pt-1 mt-1">
                        From: {formData.name} ({formData.email})
                      </p>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setIsSent(false);
                          setFormData({ name: '', email: '', message: '' });
                        }}
                        className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#FF6B6B] to-[#FFA07A] text-white text-xs font-mono font-bold shadow-sm hover:scale-105 transition-all"
                      >
                        Send Another Note
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopy(`${formData.message}\n\n---\nFrom: ${formData.name} (${formData.email})`, 'message-draft')}
                        className="px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#EFE8DE] hover:border-[#9D4EDD] text-xs font-mono font-bold text-[#221E1B] flex items-center gap-1.5 transition-all shadow-sm"
                      >
                        {copiedField === 'message-draft' ? (
                          <>
                            <CheckCircle2 size={13} className="text-[#2EC4B6]" />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy size={13} />
                            <span>Copy Text</span>
                          </>
                        )}
                      </button>
                      <a
                        href={gmailComposeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#EFE8DE] hover:border-[#FF6B6B] text-xs font-mono font-bold text-[#221E1B] flex items-center gap-1.5 transition-all shadow-sm"
                      >
                        <Mail size={13} className="text-[#FF6B6B]" />
                        <span>Also Send via Gmail</span>
                        <ExternalLink size={11} className="text-[#6E655E]" />
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={formspreeId ? handleFormspreeSubmit : (e) => e.preventDefault()} className="space-y-4">
                    
                    {validationError && (
                      <div className="p-3 rounded-2xl bg-red-50 border border-red-200 text-red-600 text-xs font-mono flex items-center gap-2">
                        <AlertCircle size={14} className="shrink-0" />
                        <span>{validationError}</span>
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-mono text-[#6E655E] mb-1.5 uppercase font-medium">Your Name</label>
                      <input
                        type="text"
                        required
                        disabled={isSubmitting}
                        placeholder="Dr. Alex Vance / Recruiter"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (validationError) setValidationError('');
                        }}
                        className="w-full px-4 py-3 rounded-2xl bg-[#FAF7F2] border border-[#EFE8DE] text-sm text-[#221E1B] placeholder-[#6E655E]/50 focus:outline-none focus:border-[#FF6B6B] transition-all font-sans disabled:opacity-60"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-[#6E655E] mb-1.5 uppercase font-medium">Your Email</label>
                      <input
                        type="email"
                        required
                        disabled={isSubmitting}
                        placeholder="alex@institution.org"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (validationError) setValidationError('');
                        }}
                        className="w-full px-4 py-3 rounded-2xl bg-[#FAF7F2] border border-[#EFE8DE] text-sm text-[#221E1B] placeholder-[#6E655E]/50 focus:outline-none focus:border-[#FF6B6B] transition-all font-sans disabled:opacity-60"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-[#6E655E] mb-1.5 uppercase font-medium">Message / Opportunity</label>
                      <textarea
                        required
                        rows={4}
                        disabled={isSubmitting}
                        placeholder="Details about the engineering role, team, research initiative, or technical project..."
                        value={formData.message}
                        onChange={(e) => {
                          setFormData({ ...formData, message: e.target.value });
                          if (validationError) setValidationError('');
                        }}
                        className="w-full px-4 py-3 rounded-2xl bg-[#FAF7F2] border border-[#EFE8DE] text-sm text-[#221E1B] placeholder-[#6E655E]/50 focus:outline-none focus:border-[#FF6B6B] transition-all font-sans resize-none disabled:opacity-60"
                      />
                    </div>

                    {formspreeId ? (
                      /* Formspree in-page submission button */
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#FF6B6B] to-[#FFA07A] hover:opacity-95 text-white font-display font-extrabold text-sm shadow-glow-coral hover:scale-105 transition-all flex items-center justify-center gap-2"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 size={16} className="animate-spin" />
                            <span>Transmitting directly to Rhea's Inbox...</span>
                          </>
                        ) : (
                          <>
                            <Send size={15} />
                            <span>Transmit Message to Rhea</span>
                          </>
                        )}
                      </button>
                    ) : (
                      /* Dual instant direct-dispatch buttons */
                      <div className="space-y-2.5 pt-1">
                        <button
                          type="button"
                          onClick={handleSendViaGmail}
                          className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-[#FF6B6B] to-[#FFA07A] hover:opacity-95 text-white font-display font-extrabold text-sm shadow-glow-coral hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                        >
                          <Mail size={16} />
                          <span>Send via Gmail (Instant Direct Draft)</span>
                          <ExternalLink size={13} className="opacity-80" />
                        </button>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={handleSendViaMailto}
                            className="py-3 px-3 rounded-2xl bg-[#FAF7F2] border border-[#EFE8DE] hover:border-[#2EC4B6] hover:bg-white text-[#221E1B] font-display font-bold text-xs hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 shadow-sm"
                          >
                            <Send size={13} className="text-[#2EC4B6]" />
                            <span>Default Mail App</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              if (!validateForm()) return;
                              handleCopy(`${formData.message}\n\n---\nFrom: ${formData.name} (${formData.email})`, 'copy-button');
                            }}
                            className="py-3 px-3 rounded-2xl bg-[#FAF7F2] border border-[#EFE8DE] hover:border-[#9D4EDD] hover:bg-white text-[#221E1B] font-display font-bold text-xs hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 shadow-sm"
                          >
                            {copiedField === 'copy-button' ? (
                              <>
                                <CheckCircle2 size={13} className="text-[#2EC4B6]" />
                                <span>Note Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy size={13} className="text-[#9D4EDD]" />
                                <span>Copy Message Text</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    )}

                    <p className="text-[11px] font-mono text-[#6E655E] text-center pt-1">
                      Recipient: <span className="font-bold text-[#221E1B]">{recipientEmail}</span> • Zero third-party relay risk
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="pt-8 border-t border-[#EFE8DE] flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#6E655E] gap-3">
          <p>© {new Date().getFullYear()} Rhea Patel • Bengaluru, India</p>
          <div className="flex items-center gap-2 text-[#2EC4B6] font-bold">
            <span className="w-2 h-2 rounded-full bg-[#2EC4B6] animate-pulse" />
            <span>Open to AI/ML & Engineering Opportunities</span>
          </div>
        </div>

      </div>
    </section>
  );
};


