import React from 'react';
import { CategoryVaultView } from '../../components/CategoryVaultView';
import { ResourceItem } from '../../data/resourcesData';

const COMMUNICATION_RESOURCES: ResourceItem[] = [
  {
    id: 'cm1',
    categoryId: 'communication',
    title: 'Toastmasters International — Find a Club',
    description:
      'Join local or online student speaking clubs to practice impromptu speaking, presentations, and peer feedback.',
    url: 'https://www.toastmasters.org/find-a-club',
    domain: 'toastmasters.org',
    tag: 'Public Speaking',
  },
  {
    id: 'cm2',
    categoryId: 'communication',
    title: 'YouGlish — Real-World Pronunciation',
    description:
      'Search any English word or phrase to hear how native speakers pronounce it in thousands of real talks.',
    url: 'https://youglish.com',
    domain: 'youglish.com',
    tag: 'Pronunciation',
  },
  {
    id: 'cm3',
    categoryId: 'communication',
    title: 'BBC Learning English — 6 Minute English',
    description:
      'Bite-sized topical audio discussions with vocabulary breakdowns and transcripts for daily fluency practice.',
    url: 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english',
    domain: 'bbc.co.uk',
    tag: 'Fluency',
  },
  {
    id: 'cm4',
    categoryId: 'communication',
    title: 'TED Talks — Ideas & Storytelling',
    description:
      'Watch world-class speakers with interactive transcripts to study pacing, structure, and stage presence.',
    url: 'https://www.ted.com/talks',
    domain: 'ted.com',
    tag: 'Storytelling',
  },
  {
    id: 'cm5',
    categoryId: 'communication',
    title: 'Pramp — Peer Mock Interviews',
    description:
      'Practice live 1-on-1 technical and behavioral communication with peers in timed mock interview sessions.',
    url: 'https://www.pramp.com',
    domain: 'pramp.com',
    tag: 'Interviews',
  },
  {
    id: 'cm6',
    categoryId: 'communication',
    title: 'Hemingway Editor — Clear Writing Practice',
    description:
      'Paste essays, emails, or project pitches to spot complex sentences and sharpen concise communication.',
    url: 'https://hemingwayapp.com',
    domain: 'hemingwayapp.com',
    tag: 'Writing Clarity',
  },
];

export default function CommunicationCategoryScreen() {
  return (
    <CategoryVaultView
      title="Communication Prep"
      subtitle="Speaking clubs, pronunciation tools, mock interviews, and storytelling resources for daily fluency."
      icon="mic-outline"
      accentColor="#EA580C"
      accentBg="#FFF7ED"
      accentBorder="#FED7AA"
      resources={COMMUNICATION_RESOURCES}
    />
  );
}