import React from 'react';
import { CategoryVaultView } from '../../components/CategoryVaultView';
import { ResourceItem } from '../../data/resourcesData';

const ROADMAPS_RESOURCES: ResourceItem[] = [
  {
    id: 'r1',
    categoryId: 'roadmaps',
    title: 'roadmap.sh — Developer Roadmaps',
    description:
      'Interactive visual learning paths for Frontend, Backend, Full-Stack, DevOps, AI Engineer, and System Design.',
    url: 'https://roadmap.sh',
    domain: 'roadmap.sh',
    tag: 'Visual Paths',
  },
  {
    id: 'r2',
    categoryId: 'roadmaps',
    title: 'Striver’s A2Z DSA Sheet (takeUforward)',
    description:
      'Structured 450+ problem roadmap progressing step by step from programming basics to graphs and dynamic programming.',
    url: 'https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet',
    domain: 'takeuforward.org',
    tag: 'DSA Sheet',
  },
  {
    id: 'r3',
    categoryId: 'roadmaps',
    title: 'NeetCode 150 & Blind 75 Roadmap',
    description:
      'Dependency-ordered algorithm pattern tree with curated LeetCode problems and video walkthroughs.',
    url: 'https://neetcode.io/roadmap',
    domain: 'neetcode.io',
    tag: 'Coding Prep',
  },
  {
    id: 'r4',
    categoryId: 'roadmaps',
    title: 'Teach Yourself Computer Science',
    description:
      'Self-paced 9-subject CS curriculum covering architecture, operating systems, networking, and databases.',
    url: 'https://teachyourselfcs.com',
    domain: 'teachyourselfcs.com',
    tag: 'CS Fundamentals',
  },
  {
    id: 'r5',
    categoryId: 'roadmaps',
    title: 'OSSU — Open Source Society University',
    description:
      'Complete free undergraduate-level Computer Science degree path curated from top university courses.',
    url: 'https://github.com/ossu/computer-science',
    domain: 'github.com',
    tag: 'Full Degree',
  },
  {
    id: 'r6',
    categoryId: 'roadmaps',
    title: 'Hugging Face Learn — AI & LLM Tracks',
    description:
      'Hands-on engineering roadmaps for NLP, Transformers, Diffusion models, and AI agents.',
    url: 'https://huggingface.co/learn',
    domain: 'huggingface.co',
    tag: 'AI / LLMs',
  },
];

export default function RoadmapsCategoryScreen() {
  return (
    <CategoryVaultView
      title="Student Roadmaps"
      subtitle="Step-by-step visual developer tracks, DSA problem sheets, and structured CS curricula."
      icon="map-outline"
      accentColor="#2563EB"
      accentBg="#EFF6FF"
      accentBorder="#BFDBFE"
      resources={ROADMAPS_RESOURCES}
    />
  );
}