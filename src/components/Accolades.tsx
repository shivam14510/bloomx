/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ACCOLADES } from '../data';
import { Award, Compass, Star, TrendingUp, Users } from 'lucide-react';

export default function Accolades() {
  const accoladeIcons = [
    <Users className="h-5 w-5 text-neutral-400" />,
    <TrendingUp className="h-5 w-5 text-neutral-400" />,
    <Star className="h-5 w-5 text-neutral-400" />,
    <Compass className="h-5 w-5 text-neutral-400" />,
    <Award className="h-5 w-5 text-neutral-400" />,
  ];

  return (
    <section className="relative bg-black py-24 overflow-hidden border-t border-neutral-800">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-900 border border-neutral-800 px-3 py-1 text-xs font-semibold text-neutral-400 font-mono text-[10px] uppercase">
            ✦ Achievements
          </span>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tighter text-white sm:text-5xl leading-none">
            Your Success Is Our Biggest Accolade
          </h2>
          <p className="mt-4 text-neutral-400 text-sm font-mono">
            But here are some smaller ones!
          </p>
        </div>

        {/* Accolades Boxes Grid - Matches the 5-column or responsive block list in the screenshot */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {ACCOLADES.map((item, idx) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              key={item.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-900/50 p-6 hover:border-neutral-700 hover:bg-neutral-900 transition-all duration-300"
            >
              {/* Backlit glow on hover */}
              <div className="absolute top-0 right-0 h-24 w-24 rounded-full bg-neutral-400/5 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity pointer-events-none" />

              <div>
                {/* Metric/Value representation with huge typography */}
                <h3 className="text-3xl font-black tracking-tight text-white group-hover:text-neutral-300 transition-colors font-mono">
                  {item.metric}
                </h3>
                
                <h4 className="mt-3 text-xs font-bold text-neutral-300 uppercase tracking-wider block font-sans">
                  {item.label}
                </h4>
              </div>

              <div className="mt-6 border-t border-neutral-850 pt-4 flex items-center justify-between">
                <span className="text-[10px] text-neutral-400 leading-normal max-w-[80%] font-mono">
                  {item.sublabel}
                </span>
                
                <div className="h-7 w-7 rounded-lg bg-neutral-800 flex items-center justify-center shrink-0">
                  {accoladeIcons[idx] || <Award className="h-4 w-4 text-neutral-400" />}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
