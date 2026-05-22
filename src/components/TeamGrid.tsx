/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TEAM_MEMBERS } from '../data';
import { Sparkles, Linkedin, Award, Compass, HeartHandshake } from 'lucide-react';

export default function TeamGrid() {
  const [activeTab, setActiveTab] = useState<'All' | 'Leadership' | 'Creative' | 'Marketing' | 'Tech'>('All');
  const [activeMedia, setActiveMedia] = useState<'creative' | 'methods' | 'results'>('creative');

  const filteredMembers = TEAM_MEMBERS.filter(
    (member) => activeTab === 'All' || member.department === activeTab
  );

  const mediaContent = {
    creative: {
      title: 'Our Creative Madness',
      tag: 'Madness',
      description: 'We don’t do boring campaigns. From viral hooks to scroll-stopping visual design, we ensure your brand gets unforgettable recall.',
      points: ['Distinctive Visual Assets', 'Memorable Microcopy', 'Emotional Engagement Models'],
      color: 'from-blue-500 to-indigo-500',
    },
    methods: {
      title: 'Scientific Marketing Methods',
      tag: 'Methods',
      description: 'Data drives our decisions. We dissect target behaviors, construct predictive funnels, and optimize conversion routes scientifically.',
      points: ['Frictionless UX Auditing', 'Cohort Behavior Tracking', 'Rigorous A/B Experiments'],
      color: 'from-zinc-500 to-neutral-400',
    },
    results: {
      title: 'Uncapped Growth & Conversions',
      tag: 'Marketing',
      description: 'The bottom line is scaling your revenue. We curate, manage, and scale high-ROAS campaign budgets with razor-sharp media buyers.',
      points: ['Maximized Return on Ad Spend', 'Omnichannel Inbound Pipelines', 'Sustained Organic Authority'],
      color: 'from-neutral-500 to-neutral-400',
    }
  };

  return (
    <section className="relative bg-black py-24 overflow-hidden border-t border-neutral-800">
      {/* Background Decorative Mesh Orbs */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[15%] right-[5%] h-[500px] w-[500px] rounded-full bg-blue-500/5 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Topic Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-900 border border-neutral-800 px-3 py-1 text-xs font-semibold text-neutral-400 font-mono text-[10px] uppercase">
            ✦ Core Philosophy
          </span>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tighter text-white sm:text-5xl">
            Madness. Methods. Marketing.
          </h2>
          <p className="mt-4 text-neutral-400 text-sm sm:text-base font-mono">
            Our 70+ Bloomers are experts in all!
          </p>
        </div>

        {/* Interactive Showcase / Graphic Deck */}
        <div className="mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                       {/* Play Selection Menu */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                 {(['creative', 'methods', 'results'] as const).map((key) => {
                   const item = mediaContent[key];
                   const isActive = activeMedia === key;
                   return (
                     <button
                       id={`media-tab-${key}`}
                       key={key}
                       onClick={() => setActiveMedia(key)}
                       className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                         isActive
                           ? 'bg-neutral-900 border-neutral-700 shadow-xl'
                           : 'bg-transparent border-transparent hover:bg-neutral-900/50'
                       }`}
                     >
                       <span className="text-xs font-mono text-neutral-500 block uppercase tracking-widest mb-1">
                         0{key === 'creative' ? 1 : key === 'methods' ? 2 : 3} // {item.tag}
                       </span>
                       <span className={`text-base font-bold ${isActive ? 'text-white' : 'text-neutral-400'}`}>
                         {item.title}
                       </span>
                     </button>
                   );
                 })}
              </div>

              <div className="rounded-2xl border border-dashed border-neutral-800 p-5 mt-6 lg:mt-0 flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-neutral-900 text-neutral-400 flex items-center justify-center shrink-0">
                  <HeartHandshake className="h-4 w-4" />
                </div>
                <p className="text-[11px] text-neutral-400 leading-relaxed font-mono">
                  Everything we craft balances raw creative madness with metric-driven, enterprise-grade engineering.
                </p>
              </div>
            </div>

            {/* Showcase Visual Board */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMedia}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="relative h-full min-h-[380px] rounded-3xl border border-neutral-800 bg-neutral-900/50 overflow-hidden p-8 flex flex-col justify-between"
                >
                  {/* Decorative glow inside card */}
                  <div className={`absolute top-0 right-0 h-40 w-40 rounded-full bg-gradient-to-r ${mediaContent[activeMedia].color} opacity-10 blur-3xl`} />

                  <div>
                    <span className="text-[10px] font-bold tracking-widest uppercase bg-neutral-900 border border-neutral-800 px-3 py-1 rounded-full text-neutral-400">
                      Showcase // {mediaContent[activeMedia].tag}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-extrabold text-white mt-6">
                      {mediaContent[activeMedia].title}
                    </h3>
                    <p className="mt-4 text-sm text-neutral-300 leading-relaxed max-w-xl">
                      {mediaContent[activeMedia].description}
                    </p>
                  </div>

                  <div className="border-t border-neutral-800 pt-6 mt-6">
                    <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-3">Key Solutions Included:</p>
                    <div className="flex flex-wrap gap-2.5">
                      {mediaContent[activeMedia].points.map((point, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-900 border border-neutral-800 px-3.5 py-1.5 text-xs text-neutral-300 font-mono"
                        >
                          <span className="h-1 w-1 rounded-full bg-neutral-400" />
                          {point}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </div>

        {/* Team Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-10 gap-4">
          <div>
            <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Meet the Dream Team
            </h3>
            <p className="mt-1 text-sm text-neutral-400">
              The architects of growth and creative transformation.
            </p>
          </div>

          {/* Department Filter Pills */}
          <div className="flex flex-wrap gap-1 bg-neutral-900 p-1 rounded-xl border border-neutral-800 self-start md:self-auto">
            {(['All', 'Leadership', 'Creative', 'Marketing', 'Tech'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  activeTab === tab
                    ? 'bg-neutral-800 text-white shadow-md'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Team Grid representation - 6 Columns on Desktop mimicking the screenshot perfectly! */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredMembers.map((member, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={member.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/40 p-3 text-center transition-all duration-300 hover:border-neutral-700 hover:shadow-lg hover:-translate-y-1 cursor-pointer"
              >
                {/* Photo container / grayscale filter on default matching screenshot */}
                <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-neutral-900 mb-3">
                  <img
                    src={member.photoUrl}
                    alt={member.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 group-hover:filter-none"
                    style={{ filter: 'grayscale(0.4)' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-2">
                    <span className="inline-flex gap-1.5 text-black bg-white px-2 py-1 rounded text-[10px] font-bold">
                      <Linkedin className="h-3 w-3" /> Connect
                    </span>
                  </div>
                </div>

                {/* Team Info */}
                <div className="px-1 py-1">
                  <h4 className="text-xs font-bold text-white tracking-tight truncate group-hover:text-neutral-300 transition-colors">
                    {member.name}
                  </h4>
                  <p className="text-[10px] text-neutral-400 font-mono mt-0.5 truncate">
                    {member.role}
                  </p>
                  <span className="inline-block mt-1.5 text-[8px] font-bold tracking-widest text-[#a1a1aa] bg-neutral-950 px-2 py-0.5 rounded border border-neutral-800 uppercase">
                    {member.department}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
