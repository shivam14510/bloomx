/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import Mission from './components/Mission';
import TeamGrid from './components/TeamGrid';
import CoreValues from './components/CoreValues';
import Spearheads from './components/Spearheads';
import Accolades from './components/Accolades';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const openBooking = () => {
    setIsBookingOpen(true);
  };

  const closeBooking = () => {
    setIsBookingOpen(false);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-300 antialiased overflow-x-hidden">
      {/* Navigation Header */}
      <Header onOpenBooking={openBooking} />

      {/* Main Structural Layout Content */}
      <main className="flex-grow">
        {/* Hero Segment */}
        <Hero onOpenBooking={openBooking} />

        {/* Dynamic Partner Marquee strip */}
        <Ticker />

        {/* Manifesto segment */}
        <Mission />

        {/* core values 'Tweaking the rule' */}
        <CoreValues />

        {/* Interactive team grid & Madness. Methods. Marketing. */}
        <TeamGrid />

        {/* Spearheads Founders list */}
        <Spearheads />

        {/* Accolades checklist & metrics */}
        <Accolades />
      </main>

      {/* Action footer & Brewing questions block */}
      <Footer onOpenBooking={openBooking} />

      {/* Persistent strategy call booking modal overlay */}
      <BookingModal isOpen={isBookingOpen} onClose={closeBooking} />
    </div>
  );
}
