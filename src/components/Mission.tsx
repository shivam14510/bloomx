/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Trophy, Lightbulb } from 'lucide-react';

export default function Mission() {
  return (
    <section id="about" className="relative bg-black py-20 overflow-hidden border-t border-neutral-800">
      {/* Background Decorative Glow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute bottom-[10%] left-[5%] h-[400px] w-[400px] rounded-full bg-blue-500/5 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
          
          {/* Left Column: Core Message with typography hierarchy */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-900 border border-neutral-800 px-3 py-1 text-xs font-semibold text-neutral-400 font-mono text-[10px] uppercase">
                ✦ Origin Story
              </span>

              <h2 className="mt-4 text-4xl font-extrabold tracking-tighter text-white sm:text-5xl leading-none">
                Your Transformation Is <br />
                <span className="text-neutral-400">
                  Our Mission
                </span>
              </h2>

              <p className="mt-6 text-sm text-neutral-300 leading-relaxed font-sans">
                Our <span className="text-white font-bold font-mono">“zara hatke”</span> brand began its journey in 2020, when Anuj, Akshay, and Karan came together. Now, we’re a rock-solid team of 70+ quirky creators, insightful marketers, visionary strategists, and eccentric consultants who relentlessly strive to help your brand <strong className="text-white">bloooooooommmmmm!</strong>
              </p>

              <p className="mt-4 text-xs text-neutral-400 leading-relaxed font-sans">
                We specialize in holistic digital marketing, growth hacking, and technology solutions. But our USP lies in designing customer-centric strategies, riding dynamic market trends, and delivering outstanding outcomes.
              </p>
            </motion.div>
          </div>

          {/* Right Column: Key Pillars / Stats list - Styled as gorgeous Bento boxes */}
          <div className="mt-12 lg:mt-0 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              {/* Pillar 1 */}
              <div className="flex items-start gap-4 rounded-3xl border border-neutral-800 bg-neutral-900/50 p-6 hover:border-neutral-700 hover:bg-neutral-900 transition-all duration-300">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-neutral-800 text-[#a1a1aa]">
                  <Trophy className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">Customer-Centric Focus</h4>
                  <p className="mt-1.5 text-xs text-neutral-400 leading-relaxed">
                    Every strategy is customized around your actual customers, rather than relying on standard agency boilerplate templates.
                  </p>
                </div>
              </div>

              {/* Pillar 2 */}
              <div className="flex items-start gap-4 rounded-3xl border border-neutral-800 bg-neutral-900/50 p-6 hover:border-neutral-700 hover:bg-neutral-900 transition-all duration-300">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-neutral-800 text-[#a1a1aa]">
                  <Lightbulb className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">Holistic Growth Hacking</h4>
                  <p className="mt-1.5 text-xs text-neutral-400 leading-relaxed">
                    By blending core brand marketing with technical expertise, we create digital flywheels that amplify your traffic and pipelines.
                  </p>
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
