/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  category: 'ui' | 'branding' | 'visual' | 'logo' | 'all';
  tags: string[];
  role?: string;
  duration?: string;
  platform?: string;
  tools?: string[];
  mainColor?: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  institution: string;
  description: string;
}

export interface SkillItem {
  num: string;
  name: string;
  description: string;
}

export interface ResearchInsight {
  stat?: string;
  text: string;
  description?: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  iconName: string;
}

export interface InterestItem {
  icon: string;
  title: string;
  description: string;
}
