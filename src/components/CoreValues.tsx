/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { CORE_VALUES } from '../data';
import { TrendingUp, HelpCircle, Star, Sparkles, ChevronRight } from 'lucide-react';

export default function CoreValues() {
  const icons = [
    <HelpCircle className="h-5 w-5 text-neutral-400" />,
    <TrendingUp className="h-5 w-5 text-neutral-400" />,
    <Sparkles className="h-5 w-5 text-neutral-400" />,
    <Star className="h-5 w-5 text-neutral-400" />,
  ];

  return (
    <section className="relative bg-black py-24 overflow-hidden border-t border-neutral-800">
      {/* Glow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-blue-500/5 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-900 border border-neutral-800 px-3 py-1 text-xs font-semibold text-neutral-400 font-mono text-[10px] uppercase">
            ✦ Core Approach
          </span>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tighter text-white sm:text-5xl">
            Tweaking The Rule Is <br />
            Our New Marketing Cool
          </h2>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CORE_VALUES.map((val, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              key={val.id}
              className="group relative flex flex-col justify-between rounded-3xl border border-neutral-800 bg-neutral-900/50 p-6 hover:border-neutral-700 hover:bg-neutral-900 shadow-xl transition-all duration-300"
            >
              {/* Card top details */}
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-800 group-hover:bg-neutral-700 transition-colors">
                  {icons[idx] || <Sparkles className="h-5 w-5 text-neutral-400" />}
                </div>

                <h3 className="mt-6 text-sm font-bold text-white uppercase tracking-wider group-hover:text-neutral-300 transition-colors">
                  {val.title}
                </h3>

                <p className="mt-3 text-xs text-neutral-400 leading-relaxed font-sans">
                  {val.description}
                </p>
              </div>

              {/* Little bullet footer indicator */}
              <div className="mt-6 flex items-center gap-1.5 text-xs font-bold text-neutral-500 group-hover:text-white transition-colors uppercase font-mono">
                <span>Rule 0{idx + 1}</span>
                <ChevronRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
