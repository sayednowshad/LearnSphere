import React from 'react';
import { CategoryVaultView } from '../../components/CategoryVaultView';
import { ResourceItem } from '../../data/resourcesData';

const AI_TOOLS_RESOURCES: ResourceItem[] = [
  {
    id: 'ai1',
    categoryId: 'ai-tools',
    title: 'Google NotebookLM',
    description:
      'Upload lecture PDFs, syllabus notes, or slides to generate grounded study guides, FAQs, and audio overviews.',
    url: 'https://notebooklm.google.com',
    domain: 'notebooklm.google.com',
    tag: 'Study AI',
  },
  {
    id: 'ai2',
    categoryId: 'ai-tools',
    title: 'Perplexity AI — Cited Research Search',
    description:
      'Real-time answer engine with direct academic and web citations for fast technical research and fact-checking.',
    url: 'https://www.perplexity.ai',
    domain: 'perplexity.ai',
    tag: 'Research',
  },
  {
    id: 'ai3',
    categoryId: 'ai-tools',
    title: 'Excalidraw — Architecture & System Diagrams',
    description:
      'Collaborative hand-drawn whiteboard for sketching system architectures, flowcharts, and hackathon ideas.',
    url: 'https://excalidraw.com',
    domain: 'excalidraw.com',
    tag: 'Diagrams',
  },
  {
    id: 'ai4',
    categoryId: 'ai-tools',
    title: 'Gamma — AI Presentations & Decks',
    description:
      'Turn project outlines into clean, responsive hackathon pitch decks and seminar slides in seconds.',
    url: 'https://gamma.app',
    domain: 'gamma.app',
    tag: 'Pitch Decks',
  },
  {
    id: 'ai5',
    categoryId: 'ai-tools',
    title: 'v0 by Vercel — UI Component Generator',
    description:
      'Generate clean frontend interface prototypes from text prompts for rapid hackathon MVP building.',
    url: 'https://v0.dev',
    domain: 'v0.dev',
    tag: 'UI Builder',
  },
  {
    id: 'ai6',
    categoryId: 'ai-tools',
    title: 'Consensus — Academic Paper Search',
    description:
      'AI-powered search engine that extracts findings directly from peer-reviewed scientific research papers.',
    url: 'https://consensus.app',
    domain: 'consensus.app',
    tag: 'Papers',
  },
];

export default function AiToolsCategoryScreen() {
  return (
    <CategoryVaultView
      title="AI Study & Dev Tools"
      subtitle="High-leverage AI workspaces for lecture synthesis, cited research, system diagrams, and pitch decks."
      icon="sparkles-outline"
      accentColor="#4F46E5"
      accentBg="#EEF2FF"
      accentBorder="#C7D2FE"
      resources={AI_TOOLS_RESOURCES}
    />
  );
}