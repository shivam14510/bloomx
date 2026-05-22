/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  onOpenBooking: () => void;
}

export default function Header({ onOpenBooking }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-800 bg-black/60 backdrop-blur-md">
      <div id="header-container" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo Section */}
        <div id="bloomx-logo-container" className="flex items-center gap-2">
          {/* Custom geometric logo representing a blooming X leaf structure */}
          <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-white p-[1.5px] shadow-lg">
            <div className="flex h-full w-full items-center justify-center rounded-[6px] bg-black text-[15px] font-black tracking-tight text-white select-none">
              B<span className="text-neutral-400 leading-none">X</span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-black tracking-wider text-white uppercase">
              Bloom<span className="text-neutral-400">X</span>
            </span>
            <span className="text-[8px] tracking-widest text-[#a1a1aa] uppercase font-mono font-bold">
              Business Solutions LLP
            </span>
          </div>
        </div>

        {/* Desktop Navbar Links */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-neutral-400 uppercase tracking-widest">
          <a href="#" className="hover:text-white transition-colors">Home</a>
          <a href="#about" className="text-white relative py-1">
            About Us
            <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-white rounded-full" />
          </a>
          <a href="#services" className="hover:text-white transition-colors">Services</a>
          <a href="#blog" className="hover:text-white transition-colors">Blog</a>
          <a href="#careers" className="hover:text-white transition-colors">Careers</a>
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <button
            onClick={onOpenBooking}
            className="group relative inline-flex items-center gap-1 overflow-hidden rounded-full border border-neutral-700 bg-transparent px-5 py-2 text-xs font-bold text-white uppercase tracking-widest transition-all hover:bg-white hover:text-black hover:border-white cursor-pointer"
          >
            Get a quote
            <ArrowUpRight className="h-3 w-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-neutral-900 hover:text-white focus:outline-none"
            aria-expanded="false"
          >
            <span className="sr-only">Open main menu</span>
            {isOpen ? <X className="block h-5 w-5" /> : <Menu className="block h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-b border-neutral-800 bg-black/95">
          <div className="space-y-1 px-2 pt-2 pb-4 text-center font-semibold text-xs uppercase tracking-widest text-gray-300">
            <a
              href="#"
              onClick={() => setIsOpen(false)}
              className="block rounded-md px-3 py-2 hover:bg-neutral-800 hover:text-white transition-colors"
            >
              Home
            </a>
            <a
              href="#about"
              onClick={() => setIsOpen(false)}
              className="block rounded-md px-3 py-2 bg-neutral-900 text-white font-bold"
            >
              About Us
            </a>
            <a
              href="#services"
              onClick={() => setIsOpen(false)}
              className="block rounded-md px-3 py-2 hover:bg-neutral-800 hover:text-white transition-colors"
            >
              Services
            </a>
            <a
              href="#blog"
              onClick={() => setIsOpen(false)}
              className="block rounded-md px-3 py-2 hover:bg-neutral-800 hover:text-white transition-colors"
            >
              Blog
            </a>
            <a
              href="#careers"
              onClick={() => setIsOpen(false)}
              className="block rounded-md px-3 py-2 hover:bg-neutral-800 hover:text-white transition-colors"
            >
              Careers
            </a>
            <div className="pt-4 px-3">
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenBooking();
                }}
                className="w-full rounded-full bg-white text-black py-2.5 text-xs font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors cursor-pointer"
              >
                Get a quote
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
