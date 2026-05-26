/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, TimelineItem, SkillItem, ResearchInsight, ProcessStep, InterestItem } from './types';

export const BG_WORDS = [
  { w: 'Design', size: 4.8, weight: 700, opacity: 0.08 },
  { w: 'Craft', size: 3.2, weight: 300, opacity: 0.06 },
  { w: 'Empathy', size: 2.6, weight: 400, opacity: 0.07 },
  { w: 'Iterate', size: 2.0, weight: 300, opacity: 0.05 },
  { w: 'Research', size: 3.8, weight: 600, opacity: 0.07 },
  { w: 'Flow', size: 5.5, weight: 700, opacity: 0.06 },
  { w: 'Purpose', size: 2.8, weight: 400, opacity: 0.06 },
  { w: 'Clarity', size: 3.5, weight: 300, opacity: 0.05 },
  { w: 'Systems', size: 2.2, weight: 300, opacity: 0.05 },
  { w: 'Story', size: 4.2, weight: 700, opacity: 0.06 },
  { w: 'Insight', size: 2.1, weight: 300, opacity: 0.05 },
  { w: 'Impact', size: 3.4, weight: 600, opacity: 0.07 },
  { w: 'Prototype', size: 1.8, weight: 300, opacity: 0.05 },
  { w: 'User', size: 6.2, weight: 700, opacity: 0.06 },
  { w: 'Delight', size: 2.6, weight: 400, opacity: 0.06 },
  { w: 'Explore', size: 1.6, weight: 300, opacity: 0.05 },
  { w: 'Meaning', size: 2.0, weight: 300, opacity: 0.05 },
  { w: 'Identity', size: 3.0, weight: 600, opacity: 0.06 },
  { w: 'Branding', size: 2.4, weight: 400, opacity: 0.05 },
  { w: 'UX', size: 5.0, weight: 700, opacity: 0.05 },
  { w: 'Typography', size: 1.7, weight: 300, opacity: 0.05 },
  { w: 'Color', size: 2.2, weight: 400, opacity: 0.05 },
  { w: 'Grid', size: 3.6, weight: 600, opacity: 0.06 },
  { w: 'Motion', size: 2.5, weight: 300, opacity: 0.05 },
  { w: 'Visual', size: 4.0, weight: 500, opacity: 0.06 },
  { w: 'Feedback', size: 1.8, weight: 300, opacity: 0.05 },
];

export const HERO_WORDS = [
  'Empathy', 'Flow', 'Experiment', 'Identity', 'User', 'Research', 
  'Impact', 'Explore', 'Purpose', 'Systems', 'Iterate', 'Craft', 
  'Clarity', 'Prototype', 'Story', 'Insight', 'Delight', 'Meaning',
  'Accessibility', 'Context', 'Visuals', 'Balance', 'Humility', 'Honesty'
];

export const PROJECTS: Project[] = [
  {
    id: 'portcall',
    title: 'SeaCall',
    subtitle: 'Low-bandwidth VoIP and messaging for seafarers at sea',
    description: 'A highly optimized calling app designed to minimize data consumption and keep seafarers reliably connected to their loved ones during long marine transits under severe satellite limitations.',
    category: 'ui',
    tags: ['UI/UX', 'Product Design', 'VoIP Client', 'Offline Research'],
    role: 'Lead UI/UX Designer',
    duration: '8 Weeks · 2025',
    platform: 'Mobile (Android & iOS)',
    tools: ['Figma', 'WebRTC Protocol', 'Miro', 'React Mobile'],
    mainColor: 'rgba(32,145,145,0.7)'
  },
  {
    id: 'bloom',
    title: 'Canifera',
    subtitle: 'Customized canine food & medicine customization system',
    description: 'A bespoke dog food customization app that empowers pet owners to design healthy, custom-measured food recipes from scratch, seamlessly embedding medicines and targeted vitamins.',
    category: 'branding',
    tags: ['Product Design', 'Branding', 'Canine Health', 'Interactive UX'],
    role: 'Principal Experience Designer',
    duration: '6 Weeks · 2025',
    platform: 'Tablet & Web App',
    tools: ['Figma', 'Adobe Illustrator', 'Dimension 3D', 'React'],
    mainColor: 'rgba(197,90,63,0.7)'
  },
  {
    id: 'flux',
    title: 'Livestock Migration',
    subtitle: 'Google Maps environmental awareness layers',
    description: 'An interactive geo-spatial map overlay system for Google Maps displaying the annual seasonal migrations of livestock and local wildlife to foster land safety and driver awareness.',
    category: 'visual',
    tags: ['Map Layers', 'GIS Interface', 'Google Maps API', 'Data Visualization'],
    role: 'GIS & Interactive Designer',
    duration: '5 Weeks · 2024',
    platform: 'Web & Mobile Maps',
    tools: ['Google Maps SDK', 'Figma', 'D3.js Visualization', 'Mapbox API'],
    mainColor: 'rgba(80,100,240,0.7)'
  },
  {
    id: 'grid-studies',
    title: 'EquipScan',
    subtitle: 'High-speed industrial storage inventory tracking app',
    description: 'An enterprise hardware and equipment storage tracking system that utilizes high-performance offline scans, structured grids, and instant audio feedback keys.',
    category: 'ui',
    tags: ['Industrial UX', 'Inventory Systems', 'Mobile Scanner', 'Offline Design'],
    role: 'Systems & Interface Designer',
    duration: 'May 2026 · Protothon 2026 Submission',
    platform: 'Web & Rugged Scanning Terminals',
    tools: ['Figma', 'Kotlin Android', 'Acapela Speech TTS', 'Tailwind Grid'],
    mainColor: 'rgba(230,90,70,0.7)'
  },
  {
    id: 'maruti',
    title: 'MarutiSuzuki',
    subtitle: 'DesignXathon Project',
    description: 'A collaborative design project for MarutiSuzuki to enhance user experience in their vehicle interfaces.',
    category: 'ui',
    tags: ['UI/UX', 'Product Design', 'Vehicle Interfaces', 'Collaborative Design'],
    role: 'Systems & Automobile Designer',
    duration: 'June 2026',
    platform: 'Web & Rugged Scanning Terminals',
    tools: ['Figma', 'Kotlin Android', 'Acapela Speech TTS', 'Tailwind Grid'],
    mainColor: 'rgba(230,90,70,0.7)'
  },
  {
    id: 'samsung',
    title: 'Samsung',
    subtitle: 'DesignXathon Project',
    description: 'A collaborative design project for Samsung to enhance user experience in their vehicle interfaces.',
    category: 'ui',
    tags: ['UI/UX', 'Product Design', 'Vehicle Interfaces', 'Collaborative Design'],
    role: 'Systems & Automobile Designer',
    duration: 'June 2026',
    platform: 'Web & Rugged Scanning Terminals',
    tools: ['Figma', 'Kotlin Android', 'Acapela Speech TTS', 'Tailwind Grid'],
    mainColor: 'rgba(230,90,70,0.7)'
  }
];

export const SKILLS: SkillItem[] = [
  {
    num: '01',
    name: 'UI / UX Design',
    description: 'Creating high-fidelity wireframes, responsive prototypes, and interactive experiences in Figma.'
  },
  {
    num: '02',
    name: 'Research & Strategy',
    description: 'Conducting ethnography, thematic syntheses, empathy mapping, and setting qualitative goals.'
  },
  {
    num: '03',
    name: 'Visual Design',
    description: 'Establishing strong grid discipline, editorial pairing, typographical rhythm, and layout.'
  },
  {
    num: '04',
    name: 'Branding & Identity',
    description: 'Synthesizing core values into clean logomarks, color tokens, visual standards, and styles.'
  }
];

export const INSIGHTS: ResearchInsight[] = [
  {
    stat: '70%',
    text: 'Mental Isolation',
    description: '70% of seafarers report intense isolation within the first month due to disconnect from family.'
  },
  {
    stat: '1-5 Mbps',
    text: 'Severe Constraints',
    description: 'Average satellite bandwidth of 1-5 Mbps shared across 20+ crew, making standard apps completely drop connection.'
  },
  {
    stat: 'Text Priority',
    text: 'Form factor shift',
    description: 'Crew prioritize text-based check-ins over calling due to high cost and high drop rates of streaming packages.'
  },
  {
    stat: '6-12 Hrs',
    text: 'Shore Windows',
    description: 'Shore leave provides a short 6-12 hour window where high-volume data sync can realistically be offloaded.'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 'Step 01',
    title: 'Discovery & Mapping',
    description: 'Mapping user context, schedules, and connectivity bottlenecks.',
    iconName: 'Search'
  },
  {
    step: 'Step 02',
    title: 'Concept & Sketching',
    description: 'Rapid ideation with paper and pencil to explore structure without pixel noise.',
    iconName: 'PenTool'
  },
  {
    step: 'Step 03',
    title: 'Wireframes & IA',
    description: 'Structuring clear hierarchies, low-threshold flows, and navigation states.',
    iconName: 'Layout'
  },
  {
    step: 'Step 04',
    title: 'Visual Design System',
    description: 'Passing WCAG checks for low-light cabins, color styling, and micro-hierarchy.',
    iconName: 'Palette'
  },
  {
    step: 'Step 05',
    title: 'Interact & Iterate',
    description: 'Interactive usability trials with users to stress test offline state triggers.',
    iconName: 'CheckCircle'
  }
];

export const TIMELINE: TimelineItem[] = [
  {
    year: '2025 – Present',
    title: 'Bachelor of Design (B.Des)',
    institution: 'National Institute of Design',
    description: 'Immersive training in design process, human-computer interaction, grid structure, and visual semantics. Active contributor in student design committee.'
  },
  {
    year: '2023',
    title: 'Self-Directed UX Study & Freelance Projects',
    institution: 'Online & Local Clients',
    description: 'Mastered typography pairing, responsive design principles, and collaborative tools. Redesigned a food-sharing concept and a local community center schedule system.'
  },
  {
    year: '2022',
    title: 'Visual Foundations & Storytelling',
    institution: 'Photography Studio & Workshops',
    description: 'Developed an eye for light, spatial composition, and micro-framing using manual 35mm film cameras. This became the design foundation for my graphical systems.'
  }
];

export const INTERESTS: InterestItem[] = [
  {
    icon: '',
    title: 'Film Photography',
    description: 'Shooting 35mm formats. The budget limitation of 24 or 36 exposures teaches deep patience and intentional framing.'
  },
  {
    icon: '',
    title: 'Design Writing',
    description: 'Reading design-criticism collections, Swiss catalog designs, and documenting micro-interactions.'
  },
  {
    icon: '',
    title: 'Accessible Computing',
    description: 'Fascinated by lightweight web architecture, offline-first apps, and technology that serves high-need conditions.'
  }
];
