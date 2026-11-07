import React, { useState, useEffect, useRef } from 'react';
import { ClaySpatialScene } from './three/ClaySpatialScene';

import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ResearchSection } from './components/ResearchSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';

export default function App() {
  const containerRef = useRef(null);
  const [activeSection, setActiveSection] = useState('hero');

  // Smooth cursor tracking for organic background parallax drift
  const [cursorPos, setCursorPos] = useState({ x: 600, y: 400 });

  useEffect(() => {
    let animationFrameId;
    let target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let current = { x: target.x, y: target.y };

    const handleMouseMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
    };

    const handleTouch = (e) => {
      if (e.touches && e.touches.length > 0) {
        target.x = e.touches[0].clientX;
        target.y = e.touches[0].clientY;
      }
    };

    const loop = () => {
      // Snappy and fluid spring interpolation
      current.x += (target.x - current.x) * 0.14;
      current.y += (target.y - current.y) * 0.14;
      setCursorPos({ x: current.x, y: current.y });
      animationFrameId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouch, { passive: true });
    window.addEventListener('touchstart', handleTouch, { passive: true });
    animationFrameId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouch);
      window.removeEventListener('touchstart', handleTouch);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Initialize the full-viewport 3D spatial scene in the background
  useEffect(() => {
    if (!containerRef.current) return;
    const scene = new ClaySpatialScene(containerRef.current);

    return () => {
      scene.destroy();
    };
  }, []);

  // Section observer for active navbar indicator
  useEffect(() => {
    const sectionIds = ['hero', 'about', 'projects', 'research', 'skills', 'experience', 'contact'];
    const observers = [];

    sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { threshold: 0.25 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach(obs => obs.disconnect());
    };
  }, []);

  const handleNavigate = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  // Normalized cursor coordinates across the full viewport
  const winW = typeof window !== 'undefined' ? window.innerWidth || 1200 : 1200;
  const winH = typeof window !== 'undefined' ? window.innerHeight || 800 : 800;
  const relX = Math.min(1, Math.max(0, cursorPos.x / winW));
  const relY = Math.min(1, Math.max(0, cursorPos.y / winH));
  const angle = Math.round(110 + (relX - 0.5) * 60 + (relY - 0.5) * 40);
  const normX = relX * 2 - 1;
  const normY = relY * 2 - 1;

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-[#FFF5F0] via-[#F4FDF9] to-[#F9F5FF] text-[#221E1B] font-sans antialiased overflow-x-hidden">
      
      {/* Full-Viewport Interactive 3D Canvas Fixed in Background */}
      <div 
        ref={containerRef} 
        className="fixed inset-0 w-full h-full pointer-events-none z-0" 
      />

      {/* Directional Background Hue & Gradient Shadows:
          Spans the entire viewport edge-to-edge. Darkens naturally in the direction of the cursor 
          without ANY circular shape or cloud blob. */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 transition-all duration-300 ease-out"
        style={{
          mixBlendMode: 'multiply',
          background: `linear-gradient(${angle}deg, 
            rgba(225, 29, 72, ${0.08 + (1 - relX) * (1 - relY) * 0.16}) 0%, 
            rgba(217, 119, 6, ${0.06 + relX * (1 - relY) * 0.14}) 33%, 
            rgba(13, 148, 136, ${0.06 + (1 - relX) * relY * 0.14}) 66%, 
            rgba(67, 56, 202, ${0.08 + relX * relY * 0.18}) 100%
          )`
        }}
      />

      {/* Rich Multi-Colored Background Gradient Shadows & Atmosphere */}
      {/* 1. Top-Right Vivid Coral Sunset Glow */}
      <div 
        className="fixed top-[-10vw] right-[-5vw] w-[58vw] h-[58vw] rounded-full bg-gradient-to-br from-[#FF6B6B]/20 via-[#FFA07A]/18 to-[#FFD166]/14 blur-[130px] pointer-events-none -z-10 will-change-transform"
        style={{
          transform: `translate3d(${normX * 60}px, ${normY * 45}px, 0)`,
          transition: 'transform 0.15s cubic-bezier(0.2, 0, 0, 1)'
        }}
      />

      {/* 2. Mid-Left Mint Cyan & Teal Atmosphere */}
      <div 
        className="fixed top-[35vh] left-[-12vw] w-[55vw] h-[55vw] rounded-full bg-gradient-to-tr from-[#2EC4B6]/20 via-[#00B4D8]/16 to-[#20B2AA]/14 blur-[130px] pointer-events-none -z-10 will-change-transform"
        style={{
          transform: `translate3d(${-normX * 55}px, ${-normY * 40}px, 0)`,
          transition: 'transform 0.15s cubic-bezier(0.2, 0, 0, 1)'
        }}
      />

      {/* 3. Mid-Right Royal Violet & Lavender Depth */}
      <div 
        className="fixed top-[65vh] right-[-10vw] w-[52vw] h-[52vw] rounded-full bg-gradient-to-bl from-[#9D4EDD]/18 via-[#7B2CBF]/15 to-[#FF6B6B]/14 blur-[130px] pointer-events-none -z-10 will-change-transform"
        style={{
          transform: `translate3d(${normX * 50}px, ${-normY * 50}px, 0)`,
          transition: 'transform 0.15s cubic-bezier(0.2, 0, 0, 1)'
        }}
      />

      {/* 4. Bottom Sunset Amber & Rose Horizon */}
      <div 
        className="fixed bottom-[-10vw] left-[10vw] w-[60vw] h-[60vw] rounded-full bg-gradient-to-t from-[#FFA07A]/18 via-[#FFD166]/15 to-[#2EC4B6]/12 blur-[130px] pointer-events-none -z-10 will-change-transform"
        style={{
          transform: `translate3d(${-normX * 45}px, ${normY * 45}px, 0)`,
          transition: 'transform 0.15s cubic-bezier(0.2, 0, 0, 1)'
        }}
      />

      {/* Top Navbar */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {/* Main Content Layout */}
      <main className="relative z-10">
        <HeroSection
          onExploreProjects={() => handleNavigate('projects')}
          onExploreResearch={() => handleNavigate('research')}
        />

        <AboutSection />

        <ProjectsSection />

        <ResearchSection />

        <SkillsSection />

        <ExperienceSection />

        <ContactSection />
      </main>

    </div>
  );
}
