/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { SPEARHEADS } from '../data';
import { Linkedin, Mail, Twitter } from 'lucide-react';

export default function Spearheads() {
  return (
    <section className="relative bg-black py-24 overflow-hidden border-t border-neutral-800">
      {/* Background radial glow */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[30%] left-[10%] h-[400px] w-[400px] rounded-full bg-blue-500/5 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-900 border border-neutral-800 px-3 py-1 text-xs font-semibold text-neutral-400 font-mono text-[10px] uppercase">
            ✦ Leadership
          </span>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tighter text-white sm:text-5xl">
            Presenting Our Sensational Spearheads
          </h2>
          <p className="mt-4 text-neutral-400 text-xs sm:text-sm max-w-md mx-auto">
            Our founding members who guide the creative chaos into targeted performance pipelines.
          </p>
        </div>

        {/* Co-founders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {SPEARHEADS.map((spear, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              key={spear.id}
              className="group relative rounded-3xl border border-neutral-800 bg-neutral-900/50 p-6 hover:border-neutral-700 hover:bg-neutral-900 transition-all duration-300 shadow-xl"
            >
              {/* Photo Box */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-neutral-950">
                <img
                  src={spear.photoUrl}
                  alt={spear.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0 filter grayscale"
                />
                
                {/* Social hover link panel */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-6">
                  <div className="flex gap-4">
                    <a href="#" className="h-9 w-9 rounded-full bg-neutral-900 border border-neutral-800 hover:bg-white hover:text-black flex items-center justify-center text-white transition-colors">
                      <Linkedin className="h-4 w-4" />
                    </a>
                    <a href="#" className="h-9 w-9 rounded-full bg-neutral-900 border border-neutral-800 hover:bg-white hover:text-black flex items-center justify-center text-white transition-colors">
                      <Twitter className="h-4 w-4" />
                    </a>
                    <a href="#" className="h-9 w-9 rounded-full bg-neutral-900 border border-neutral-800 hover:bg-white hover:text-black flex items-center justify-center text-white transition-colors">
                      <Mail className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Bio & Details */}
              <div className="mt-6 text-center md:text-left">
                <h3 className="text-lg font-extrabold text-white group-hover:text-neutral-300 transition-colors">
                  {spear.name}
                </h3>
                <span className="text-xs font-bold font-mono tracking-widest text-[#a1a1aa] uppercase mt-1 block">
                  {spear.role}
                </span>
                
                <p className="mt-3.5 text-xs text-neutral-400 leading-relaxed font-sans">
                  {spear.description}
                </p>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
