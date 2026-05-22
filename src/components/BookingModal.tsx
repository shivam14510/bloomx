/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, Sparkles, CheckCircle2, ChevronRight } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    website: '',
    budget: '$2,000 - $5,000',
    helpNeeded: 'Performance Marketing',
  });
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const timeSlots = [
    '10:00 AM', '11:30 AM', '1:00 PM', '2:30 PM', '4:00 PM', '5:30 PM'
  ];

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.company) {
      setStep(2);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedDate && selectedTime) {
      setIsSubmitted(true);
    }
  };

  const handleReset = () => {
    setStep(1);
    setIsSubmitted(false);
    setFormData({
      name: '',
      email: '',
      company: '',
      website: '',
      budget: '$2,000 - $5,000',
      helpNeeded: 'Performance Marketing',
    });
    setSelectedDate('');
    setSelectedTime('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div id="booking-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop glass */}
        <motion.div
          id="booking-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Panel */}
        <motion.div
          id="booking-panel"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-900 p-6 shadow-2xl md:p-8"
        >
          {/* Top Decorative bar */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-neutral-800" />

          {/* Close Button */}
          <button
            id="close-booking-btn"
            onClick={onClose}
            className="absolute top-4 right-4 rounded-full p-2 text-neutral-400 hover:bg-neutral-800 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>

          {!isSubmitted ? (
            <div>
              {/* Header */}
              <div className="mb-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-950 border border-neutral-800 px-3 py-1 text-xs font-semibold text-neutral-400 font-mono text-[10px] uppercase">
                  <Sparkles className="h-3 w-3 text-neutral-400" /> Consulting Call
                </span>
                <h3 className="mt-3 text-2xl font-bold tracking-tight text-white md:text-3xl tracking-tighter">
                  Let’s Blooooooom Your Business!
                </h3>
                <p className="mt-1 text-xs font-mono text-neutral-400 select-none">
                  Step {step} of 2: {step === 1 ? 'Tell us about your brand' : 'Choose a timeslot'}
                </p>
              </div>

              {step === 1 ? (
                <form id="booking-step-1" onSubmit={handleNext} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="input-name" className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1.5 font-mono">Your Name *</label>
                      <input
                        type="text"
                        id="input-name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-2.5 text-sm text-white placeholder-neutral-600 outline-none focus:border-neutral-700 transition-all font-sans"
                        placeholder="Anuj Patni"
                      />
                    </div>
                    <div>
                      <label htmlFor="input-email" className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1.5 font-mono">Business Email *</label>
                      <input
                        type="email"
                        id="input-email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-2.5 text-sm text-white placeholder-neutral-600 outline-none focus:border-neutral-700 transition-all font-sans"
                        placeholder="you@bloomxsolutions.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="input-company" className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1.5 font-mono">Company Name *</label>
                      <input
                        type="text"
                        id="input-company"
                        required
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-2.5 text-sm text-white placeholder-neutral-600 outline-none focus:border-neutral-700 transition-all font-sans"
                        placeholder="BloomX LLP"
                      />
                    </div>
                    <div>
                      <label htmlFor="input-website" className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1.5 font-mono">Website URL</label>
                      <input
                        type="url"
                        id="input-website"
                        value={formData.website}
                        onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                        className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-2.5 text-sm text-white placeholder-neutral-600 outline-none focus:border-neutral-700 transition-all font-sans"
                        placeholder="https://mysite.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="input-help" className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1.5 font-mono">How can we help? *</label>
                    <select
                      id="input-help"
                      value={formData.helpNeeded}
                      onChange={(e) => setFormData({ ...formData, helpNeeded: e.target.value })}
                      className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-2.5 text-sm text-white outline-none focus:border-neutral-700 transition-all font-sans"
                    >
                      <option className="bg-[#171717] text-white">Performance Marketing (Google, Meta, etc.)</option>
                      <option className="bg-[#171717] text-white">360° Digital Strategy & Branding</option>
                      <option className="bg-[#171717] text-white">Growth Hacking & Technology Scaling</option>
                      <option className="bg-[#171717] text-white">UX/UI & Creative Services</option>
                      <option className="bg-[#171717] text-white">Full SEO Audits & Inbound Pipelines</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="input-budget" className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1.5 font-mono">Expected Monthly Budget *</label>
                    <select
                      id="input-budget"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-2.5 text-sm text-white outline-none focus:border-neutral-700 transition-all font-sans"
                    >
                      <option className="bg-[#171717] text-white">$1,000 - $2,000</option>
                      <option className="bg-[#171717] text-white">$2,000 - $5,000</option>
                      <option className="bg-[#171717] text-white">$5,000 - $10,000</option>
                      <option className="bg-[#171717] text-white">$10,000+ per month</option>
                    </select>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      id="submit-step-1"
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-white text-black font-bold uppercase tracking-widest px-5 py-3 text-xs hover:bg-neutral-200 transition-colors cursor-pointer group"
                    >
                      Next: Choose Date & Time
                      <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </form>
              ) : (
                <form id="booking-step-2" onSubmit={handleSubmit} className="space-y-6">
                  {/* Date Input */}
                  <div>
                    <label htmlFor="input-date" className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-2 flex items-center gap-1.5 font-mono">
                      <Calendar className="h-4 w-4 text-neutral-400" /> Select Date *
                    </label>
                    <input
                      type="date"
                      id="input-date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-2.5 text-sm text-white outline-none focus:border-neutral-700 transition-all font-mono"
                    />
                  </div>

                  {/* Time Slots */}
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-3 flex items-center gap-1.5 font-mono">
                      <Clock className="h-4 w-4 text-neutral-400" /> Select Time Slot (UTC)*
                    </label>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {timeSlots.map((time) => {
                        const isSelected = selectedTime === time;
                        return (
                          <button
                            type="button"
                            key={time}
                            onClick={() => setSelectedTime(time)}
                            className={`rounded-xl py-2.5 text-xs font-semibold border text-center transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-white border-white text-black shadow-lg shadow-white/5'
                                : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700 hover:text-white'
                            }`}
                          >
                            {time}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Navigation Buttons */}
                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="flex-1 rounded-xl border border-neutral-800 bg-neutral-950 hover:bg-neutral-900 py-3 text-xs font-bold uppercase tracking-widest text-neutral-400 transition-colors cursor-pointer font-mono"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={!selectedDate || !selectedTime}
                      className="flex-[2] rounded-xl bg-white text-black font-bold uppercase tracking-widest py-3 text-xs hover:bg-neutral-200 disabled:bg-neutral-800 disabled:text-neutral-600 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    >
                      Confirm Booking
                    </button>
                  </div>
                </form>
              )}
            </div>
          ) : (
            /* Success State */
            <motion.div
              id="booking-success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-10 text-center"
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-neutral-950 border border-neutral-800 text-[#a1a1aa]">
                <CheckCircle2 className="h-10 w-10 animate-pulse text-white" />
              </div>
              <h3 className="text-2xl font-black tracking-tight text-white tracking-tighter">We are Brewing Solutions!</h3>
              <p className="mx-auto mt-2 max-w-sm text-xs text-neutral-400 leading-relaxed font-sans">
                Hi <strong className="text-white">{formData.name}</strong>, your strategic consulting session for <strong className="text-white">{formData.company}</strong> has been slated for:
              </p>
              
              <div className="mx-auto mt-6 max-w-xs rounded-2xl bg-neutral-950 border border-neutral-850 p-4 text-left font-mono">
                <div className="flex items-center gap-2 text-xs text-neutral-400 mb-2">
                  <Calendar className="h-4 w-4 text-neutral-400" />
                  <span>Date: <strong className="text-white">{selectedDate}</strong></span>
                </div>
                <div className="flex items-center gap-2 text-xs text-neutral-400">
                  <Clock className="h-4 w-4 text-neutral-400" />
                  <span>Time: <strong className="text-white">{selectedTime} UTC</strong></span>
                </div>
              </div>

              <p className="mt-6 text-[10px] text-neutral-500 font-sans max-w-xs mx-auto">
                A calendar invitation with meeting links has been dispatched to {formData.email}. Let's do this!
              </p>

              <button
                id="success-dismiss-btn"
                onClick={handleReset}
                className="mt-8 rounded-xl bg-white text-black font-bold uppercase tracking-widest px-6 py-3 text-xs transition-colors cursor-pointer hover:bg-neutral-200"
              >
                Close & Return
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
