'use client';

import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { EASE_CINEMA } from '@/lib/motion';

export default function HeroBio() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.35]);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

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

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-dark relative min-h-[100svh] min-h-[100dvh] h-screen flex flex-col justify-center overflow-hidden w-full max-w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-20 select-none"
    >
      {/* Ambient background video with subtle cinematic gradient - 100% full bleed */}
      <motion.div
        style={prefersReduced ? undefined : { y: videoY }}
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-25"
      >
        <video
          ref={videoRef}
          autoPlay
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
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/75 to-[#0A0A0A]/50" />
      </motion.div>

      {/* Subtle luxury ambient glow orb behind typography */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C84B2F]/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Ultra-Clean Iconic Hero — Kiki Gede, Rachmat Proporsional & Rapi */}
      <motion.div
        style={prefersReduced ? undefined : { y: titleY, opacity: titleOpacity }}
        className="relative z-10 max-w-6xl mx-auto w-full"
      >
        <div className="max-w-5xl flex flex-col">
          {/* 1. KIKI (Bigger, Bold & Confident) */}
          <h1
            className="text-white font-display font-black uppercase tracking-tighter leading-[0.84] block overflow-hidden"
            style={{
              fontFamily: 'var(--font-syne)',
              fontSize: 'clamp(4.2rem, 17vw, 12.5rem)',
              wordBreak: 'keep-all',
              overflowWrap: 'normal',
            }}
          >
            <motion.span
              initial={prefersReduced ? { opacity: 1 } : { y: '105%', opacity: 0.001 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.06, ease: EASE_CINEMA }}
              className="block"
            >
              Kiki
            </motion.span>
          </h1>

          {/* 2. RACHMAT (Smaller & Perfectly Proportionate to Fit Any Screen) */}
          <span
            className="font-display font-black uppercase tracking-tight sm:tracking-tighter leading-[0.9] block mt-1 sm:mt-2 overflow-hidden"
            style={{
              fontFamily: 'var(--font-syne)',
              fontSize: 'clamp(2.1rem, 8.8vw, 6.8rem)',
              wordBreak: 'keep-all',
              overflowWrap: 'normal',
            }}
          >
            <motion.span
              initial={prefersReduced ? { opacity: 1 } : { y: '105%', opacity: 0.001 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.16, ease: EASE_CINEMA }}
              className="block text-transparent bg-clip-text bg-gradient-to-r from-gray-100 via-gray-300 to-gray-500"
            >
              Rachmat.
            </motion.span>
          </span>
        </div>
      </motion.div>
    </section>
  );
}
