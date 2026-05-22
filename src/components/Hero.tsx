/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Flame, Play } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  const scrollToNextSection = () => {
    const nextElem = document.getElementById('partners-ticker');
    if (nextElem) {
      nextElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden bg-black py-24 md:py-36">
      {/* Dynamic Ambient Background Lights */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Soft violet/blue glow on top-left */}
        <div className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full bg-blue-600/10 blur-[130px]" />
        {/* Rich sky blue glow on middle-right */}
        <div className="absolute top-[20%] right-[-100px] h-[550px] w-[550px] rounded-full bg-sky-500/10 blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        
        {/* Small Tagline */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-1.5 rounded-full border border-neutral-800 bg-neutral-900/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#a1a1aa]"
        >
          <Flame className="h-3 w-3 text-amber-400" />
          Neither BlueMax, Nor BlewMEX.
        </motion.div>

        {/* Huge Headline */}
        <div className="mt-8">
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-5xl font-black tracking-tighter text-white sm:text-7xl md:text-8xl leading-none"
          >
            We’re <br />
            <span className="text-[#a1a1aa] block text-4xl sm:text-6xl md:text-7xl mt-2 font-extrabold tracking-tight">
              BloooooooomX!
            </span>
          </motion.h1>
        </div>

        {/* Agency Summary */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-8 max-w-3xl text-base font-normal leading-relaxed text-neutral-400 sm:text-lg md:text-xl"
        >
          We’re a{' '}
          <span className="text-white font-semibold underline decoration-neutral-700 underline-offset-4">
            performance-driven 360° digital marketing agency
          </span>
          , offering tailored solutions to all your marketing problems.
        </motion.p>

        {/* Creative Pitch */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto mt-4 max-w-2xl text-xs sm:text-sm text-[#71717a] leading-relaxed font-mono"
        >
          We blend marketing and madness <span className="text-white font-bold">perrrrfectly</span> to create impactful strategies and extraordinary results.
        </motion.p>

        {/* Dual Actions Group */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          {/* View Our Work Button */}
          <button
            onClick={scrollToNextSection}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-neutral-800 bg-neutral-900/50 hover:bg-neutral-800 px-8 py-3.5 text-xs font-bold text-white uppercase tracking-widest transition-all cursor-pointer group"
          >
            <Play className="h-3 w-3 text-sky-400 fill-sky-400" />
            View Our Work
          </button>

          {/* Or Separator */}
          <span className="text-xs font-bold text-neutral-600 uppercase tracking-widest px-2 select-none">
            or
          </span>

          {/* Talk To Us Button */}
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-neutral-800 p-[1px] hover:bg-white/10 transition-all cursor-pointer group"
          >
            <div className="flex w-full items-center justify-center rounded-full bg-white text-black hover:bg-neutral-200 px-8 py-3.5 text-xs font-bold uppercase tracking-widest transition-all">
              Talk To Us
            </div>
          </button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-16 flex justify-center"
        >
          <button
            onClick={scrollToNextSection}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-800 bg-neutral-900/30 text-neutral-500 hover:text-white hover:border-neutral-700 transition-all animate-bounce cursor-pointer"
          >
            <ArrowDown className="h-4 w-4" />
          </button>
        </motion.div>

      </div>
    </section>
  );
}
