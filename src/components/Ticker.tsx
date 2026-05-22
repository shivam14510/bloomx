/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PARTNER_BRANDS } from '../data';

export default function Ticker() {
  return (
    <section id="partners-ticker" className="border-y border-neutral-800 bg-neutral-900/10 py-8 overflow-hidden relative">
      <div className="mx-auto max-w-7xl px-4 text-center mb-6">
        <p className="text-xs font-bold tracking-widest text-neutral-500 uppercase">
          We Believe: Best Partnerships = Big Results
        </p>
      </div>

      {/* Slide Container */}
      <div className="relative w-full overflow-hidden flex items-center">
        {/* Shadow Overlays to mask edges for high-end look */}
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

        {/* Rolling Marquee track */}
        <div className="flex gap-16 whitespace-nowrap animate-marquee">
          {/* Double up the array for continuous scrolling loop */}
          {[...PARTNER_BRANDS, ...PARTNER_BRANDS, ...PARTNER_BRANDS].map((brand, idx) => (
            <div
              key={`${brand.id}-${idx}`}
              className="inline-flex items-center justify-center font-mono text-sm md:text-base font-black tracking-widest text-neutral-500 hover:text-white transition-colors cursor-default"
            >
              <span className="text-sky-400 mr-2">✦</span>
              {brand.name}
            </div>
          ))}
        </div>
      </div>

      {/* CSS For Infinite Marquee Loop */}
      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          display: flex;
          animation: marquee 20s linear infinite;
          width: max-content;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
