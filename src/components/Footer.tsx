/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Mail, Phone, MapPin, Instagram, Linkedin, Facebook, Coffee, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onOpenBooking: () => void;
}

export default function Footer({ onOpenBooking }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-neutral-400 border-t border-neutral-800 relative z-10 pt-16">
      
      {/* 1. Dynamic CTA Banner: "Have questions brewing like our coffee?" */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-16">
        <div className="relative rounded-3xl overflow-hidden border border-neutral-800 bg-neutral-900/50 p-8 md:p-12 shadow-2xl">
          
          {/* Subtle Ambient light behind CTA */}
          <div className="absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-blue-500/5 blur-[80px]" />

          <div className="md:flex md:items-center md:justify-between relative z-10 gap-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-950 border border-neutral-800 px-3 py-1 text-xs font-semibold text-neutral-400 font-mono text-[10px] uppercase mb-4">
                <Coffee className="h-3.5 w-3.5 text-neutral-400" /> Let's grab coffee
              </span>
              <h3 className="text-2xl font-black text-white sm:text-3xl leading-tight tracking-tighter">
                Have questions brewing like our coffee? <br className="hidden sm:inline" />
                We love to find solutions <span className="text-neutral-400">(with extra cream)!</span>
              </h3>
            </div>
            <div className="mt-6 md:mt-0 shrink-0">
              <button
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2 rounded-full bg-white text-black font-bold uppercase tracking-widest px-8 py-4 text-xs transition-all hover:bg-neutral-200 cursor-pointer group"
              >
                Book Your Call Now!
                <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Footer Directory Links */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-neutral-800 pb-10">
          
          {/* Brand/Inquiry Card */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white p-[1.5px] shadow-lg">
                <div className="flex h-full w-full items-center justify-center rounded-[6px] bg-black text-[13px] font-black text-white font-sans">
                  BX
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-black tracking-wider text-white uppercase">
                  Bloom<span className="text-neutral-400">X</span>
                </span>
                <span className="text-[7px] tracking-widest text-neutral-500 uppercase font-mono font-bold">
                  Business Solutions LLP
                </span>
              </div>
            </div>
            
            <p className="text-xs text-neutral-400 leading-relaxed font-sans max-w-xs">
              We are a performance-driven 360° digital marketing agency combining creative brilliance with technological wizardry to unlock monumental scaling.
            </p>
          </div>

          {/* Directory Links columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 lg:col-span-8">
            {/* Column 1: Company */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold tracking-widest text-white uppercase">Company</h4>
              <ul className="space-y-2 text-xs">
                <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="#blog" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#careers" className="hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>

            {/* Column 2: Careers & Socials */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold tracking-widest text-white uppercase font-mono">Careers & Socials</h4>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <a href="#careers" className="flex items-center gap-1.5 hover:text-white transition-colors">
                    <span>Open roles</span>
                    <span className="inline-block bg-neutral-900 border border-neutral-850 text-neutral-400 text-[8px] font-bold tracking-wider px-1.5 py-0.5 rounded uppercase">Hiring</span>
                  </a>
                </li>
                <li>
                  <a href="#" className="flex items-center gap-1.5 hover:text-white transition-colors">
                    <Instagram className="h-3 w-3 text-neutral-400" /> Instagram
                  </a>
                </li>
                <li>
                  <a href="#" className="flex items-center gap-1.5 hover:text-white transition-colors">
                    <Linkedin className="h-3 w-3 text-neutral-400" /> LinkedIn
                  </a>
                </li>
                <li>
                  <a href="#" className="flex items-center gap-1.5 hover:text-white transition-colors">
                    <Facebook className="h-3 w-3 text-neutral-400" /> Facebook
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Contact */}
            <div className="space-y-4 col-span-2 sm:col-span-1">
              <h4 className="text-xs font-bold tracking-widest text-white uppercase">For Business</h4>
              <ul className="space-y-3.5 text-xs font-mono">
                <li className="flex items-start gap-2 text-neutral-400">
                  <Phone className="h-4 w-4 text-neutral-400 shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-0.5 text-[11px]">
                    <span>+91 7000190457</span>
                    <span>+91 7898375124</span>
                  </div>
                </li>
                <li className="flex items-center gap-2 text-neutral-400 text-[11px] hover:text-white transition-colors">
                  <Mail className="h-4 w-4 text-neutral-400 shrink-0" />
                  <a href="mailto:info@bloomxsolutions.com">info@bloomxsolutions.com</a>
                </li>
              </ul>
            </div>
          </div>

        </div>

        {/* 3. Bottom Row: Branch Locations & Legal credits */}
        <div className="pt-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 text-[10px] font-mono tracking-wider text-neutral-500 uppercase">
          
          {/* Branch States */}
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-neutral-400 font-bold flex items-center gap-1">
              <MapPin className="h-3 w-3 text-neutral-400" /> We Are Here:
            </span>
            <span className="hover:text-white transition-colors">Mumbai branch</span>
            <span className="text-neutral-500">•</span>
            <span className="hover:text-white transition-colors">Chhindwara branch</span>
          </div>

          {/* Legal and brand credit */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 font-sans">
            <div className="flex flex-wrap gap-4 text-neutral-550 font-mono">
              <a href="#" className="hover:text-white transition-colors">Terms Conditions</a>
              <span>/</span>
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <span>/</span>
              <a href="#" className="hover:text-white transition-colors">Refund policy</a>
            </div>
            
            <div className="lg:ml-6 mt-2 sm:mt-0 text-white font-bold tracking-widest text-[9px] font-sans">
              DESIGNED BY <span className="text-neutral-400">BLOOMX</span>
            </div>
          </div>

        </div>

        {/* Dynamic Copyright block */}
        <div className="mt-8 text-center text-[9px] text-gray-600 font-mono">
          © {currentYear} BloomX Business Solutions LLP. All rights reserved globally.
        </div>

      </div>
    </footer>
  );
}
