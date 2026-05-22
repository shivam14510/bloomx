/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TeamMember, PartnerBrand, CoreValue, Accolade, Spearhead } from './types';

export const PARTNER_BRANDS: PartnerBrand[] = [
  { id: '1', name: 'SMB', logoText: 'SMB' },
  { id: '2', name: 'AGKIYA', logoText: 'AGKIYA' },
  { id: '3', name: 'AJANTA INNOVATIVE SOLUTIONS', logoText: 'AJANTA' },
  { id: '4', name: 'COUNSKILLS', logoText: 'COUNSKILLS' },
  { id: '5', name: 'QUEENSTYLE', logoText: 'QUEENSTYLE' },
  { id: '6', name: 'The Panjab Rasoi', logoText: 'PANJAB RASOI' },
  { id: '7', name: 'BONNTONN', logoText: 'BONNTONN' },
];

export const CORE_VALUES: CoreValue[] = [
  {
    id: 'value-1',
    title: 'We’re your extended marketing team',
    description: 'Forever curious about the changing market needs, we seamlessly integrate into your business as true partners.',
  },
  {
    id: 'value-2',
    title: 'We stay relevant & adapt quickly',
    description: 'We help you stay ahead of both time and competition by leveraging fast-paced, high-quality industry shifts.',
  },
  {
    id: 'value-3',
    title: 'Personalized, cutting-edge solutions',
    description: 'Our tailormade tech and creative solutions help your brand sell extraordinary human experiences, not just products.',
  },
  {
    id: 'value-4',
    title: 'Maestros in relationships',
    description: 'We excel at building deep customer relationships so they transition from buyers to active fans and advocates.',
  },
];

export const SPEARHEADS: Spearhead[] = [
  {
    id: 'sh-1',
    name: 'Anuj Patni',
    role: 'Co-founder',
    description: 'Lorem ipsum dolor sit amet consectetur. Blandit in ornare vestibulum ultrices.',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'sh-2',
    name: 'Karan Batra',
    role: 'Co-founder',
    description: 'Lorem ipsum dolor sit amet consectetur. Blandit in ornare vestibulum ultrices.',
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'sh-3',
    name: 'Akshay Jain',
    role: 'Co-founder',
    description: 'Lorem ipsum dolor sit amet consectetur. Blandit in ornare vestibulum ultrices.',
    photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=600&auto=format&fit=crop',
  },
];

export const ACCOLADES: Accolade[] = [
  { id: 'acc-1', metric: '70+', label: 'Bloomers', sublabel: 'Quirky in-house experts' },
  { id: 'acc-2', metric: '150+', label: 'Brands Scaled', sublabel: 'Across multiple industries' },
  { id: 'acc-3', metric: '4.8★', label: 'Client Rating', sublabel: 'Undefeated customer trust' },
  { id: 'acc-4', metric: '360°', label: 'Digital Coverage', sublabel: 'Performance-focused growth' },
  { id: 'acc-5', metric: '2020', label: 'Established', sublabel: 'Born in madness & methods' },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 't-1',
    name: 'Anuj Patni',
    role: 'Co-founder',
    department: 'Leadership',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 't-2',
    name: 'Abhishek Roy',
    role: 'Head of Creative',
    department: 'Creative',
    photoUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 't-3',
    name: 'Meera Sen',
    role: 'Lead Copywriter',
    department: 'Creative',
    photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 't-4',
    name: 'Rohan Sharma',
    role: 'Sr. SEO Specialist',
    department: 'Marketing',
    photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 't-5',
    name: 'Aditi Joshi',
    role: 'Media Buyer',
    department: 'Marketing',
    photoUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 't-6',
    name: 'Vikram Singh',
    role: 'Full Stack Engineer',
    department: 'Tech',
    photoUrl: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?q=80&w=300&auto=format&fit=crop',
  },
  // Row 2
  {
    id: 't-7',
    name: 'Pooja Hegde',
    role: 'UX Designer',
    department: 'Creative',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 't-8',
    name: 'Karan Batra',
    role: 'Co-founder',
    department: 'Leadership',
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 't-9',
    name: 'Tanya Verma',
    role: 'Social Media Lead',
    department: 'Marketing',
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 't-a',
    name: 'Nikhil Saxena',
    role: 'Growth Hacker',
    department: 'Marketing',
    photoUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 't-b',
    name: 'Divya Nair',
    role: 'Analytics Guru',
    department: 'Marketing',
    photoUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 't-c',
    name: 'Siddharth Iyer',
    role: 'Backend Wizard',
    department: 'Tech',
    photoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=300&auto=format&fit=crop',
  },
  // Row 3 (Completing the 18 Grid items as requested)
  {
    id: 't-d',
    name: 'Akshay Jain',
    role: 'Co-founder',
    department: 'Leadership',
    photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 't-e',
    name: 'Nisha Gupta',
    role: 'Motion Graphics Artist',
    department: 'Creative',
    photoUrl: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 't-f',
    name: 'Ritvik Sen',
    role: 'Sound Designer',
    department: 'Creative',
    photoUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 't-g',
    name: 'Anjali Verma',
    role: 'Performance Analyst',
    department: 'Marketing',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 't-h',
    name: 'Kabir Mehta',
    role: 'DevOps Architect',
    department: 'Tech',
    photoUrl: 'https://images.unsplash.com/photo-1489980508314-941910ded1f4?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 't-i',
    name: 'Sanjana Roy',
    role: 'Content Coordinator',
    department: 'Creative',
    photoUrl: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?q=80&w=300&auto=format&fit=crop',
  },
];
