'use client';

import React, { useEffect, useRef } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_CINEMA, VIEWPORT_ONCE } from '@/lib/motion';

export default function ContactSection() {
  const { data } = usePortfolio();
  const { profile } = data;
  const footerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const footer = footerRef.current;
    const video = videoRef.current;
    if (!footer || !video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="w-full relative bg-[#0A0A0A] text-[#F0ECE5] overflow-hidden"
      id="contact"
    >
      {/* Cinematic ambient video horizon */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-20">
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="metadata"
          poster="/assets/projects/puma-x-mclaren-aman-studio/Built_for_the_grid_Styled.jpg"
          className="w-full h-full object-cover filter contrast-125 scale-105"
          src="/assets/projects/puma-x-mclaren-aman-studio/preview_15s.mp4"
          onTimeUpdate={(event) => {
            if (event.currentTarget.currentTime >= 15) event.currentTarget.currentTime = 0;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/85 to-[#0A0A0A]/60" />
      </div>

      {/* Ambient glowing radial orb in the footer */}
      <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-[#C84B2F]/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Main Footer Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 md:pt-32 pb-12 sm:pb-16 w-full">
        <div className="pb-12 sm:pb-16 border-b border-white/10">
          <div className="flex flex-col mb-8 sm:mb-12 select-none">
            <h2
              className="text-white font-display font-black uppercase tracking-tighter leading-[0.84] block overflow-hidden"
              style={{
                fontFamily: 'var(--font-syne)',
                fontSize: 'clamp(3.8rem, 13vw, 10rem)',
                wordBreak: 'keep-all',
                overflowWrap: 'normal',
              }}
            >
              <motion.span
                initial={prefersReduced ? { opacity: 1 } : { y: '105%', opacity: 0.001 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.85, delay: 0.05, ease: EASE_CINEMA }}
                className="block"
              >
                Kiki
              </motion.span>
            </h2>
            <span
              className="font-display font-black uppercase tracking-tight sm:tracking-tighter leading-[0.9] block mt-1 sm:mt-2 overflow-hidden"
              style={{
                fontFamily: 'var(--font-syne)',
                fontSize: 'clamp(2rem, 7vw, 5.5rem)',
                wordBreak: 'keep-all',
                overflowWrap: 'normal',
              }}
            >
              <motion.span
                initial={prefersReduced ? { opacity: 1 } : { y: '105%', opacity: 0.001 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.85, delay: 0.14, ease: EASE_CINEMA }}
                className="block text-transparent bg-clip-text bg-gradient-to-r from-gray-100 via-gray-300 to-gray-500"
              >
                Rachmat.
              </motion.span>
            </span>
          </div>

          {/* Understated, Clean Text Links (Email and Instagram) */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.6, delay: 0.18, ease: EASE_CINEMA }}
            className="flex flex-wrap items-center gap-6 sm:gap-10 font-mono text-xs sm:text-sm text-gray-400"
          >
            <div className="flex items-center gap-2">
              <span className="text-gray-600 uppercase tracking-widest text-[10px]">Email</span>
              <a
                href={`mailto:${profile.contact.email}`}
                className="text-gray-200 hover:text-white transition-colors underline-offset-4 hover:underline"
              >
                {profile.contact.email}
              </a>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-gray-600 uppercase tracking-widest text-[10px]">Instagram</span>
              <a
                href={profile.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-200 hover:text-white transition-colors underline-offset-4 hover:underline"
              >
                @kikiirch
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Minimal Copyright & Location */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="pt-6 sm:pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11px] sm:text-xs font-mono text-gray-500"
        >
          <div>
            © {new Date().getFullYear()} Kiki Rachmat. All Rights Reserved.
          </div>
          <div>
            Jakarta, Indonesia
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
