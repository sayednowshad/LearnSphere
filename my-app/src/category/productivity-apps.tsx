import React from 'react';
import { CategoryVaultView } from '../../components/CategoryVaultView';
import { ResourceItem } from '../../data/resourcesData';

const PRODUCTIVITY_APPS_RESOURCES: ResourceItem[] = [
  {
    id: 'p1',
    categoryId: 'productivity-apps',
    title: 'Notion — Notes & Study OS',
    description:
      'All-in-one workspace for class notes, assignment trackers, wikis, and semester dashboards (free Education plan).',
    url: 'https://www.notion.com/product/notion-for-education',
    domain: 'notion.com',
    tag: 'Workspace',
  },
  {
    id: 'p2',
    categoryId: 'productivity-apps',
    title: 'Anki — Spaced Repetition Flashcards',
    description:
      'Active-recall flashcard app engineered for long-term retention of formulas, DSA patterns, and exam theory.',
    url: 'https://apps.ankiweb.net',
    domain: 'ankiweb.net',
    tag: 'Memory',
  },
  {
    id: 'p3',
    categoryId: 'productivity-apps',
    title: 'Forest — Gamified Focus Timer',
    description:
      'Pomodoro focus timer that grows virtual trees while you stay off distracting apps during deep study blocks.',
    url: 'https://www.forestapp.cc',
    domain: 'forestapp.cc',
    tag: 'Focus',
  },
  {
    id: 'p4',
    categoryId: 'productivity-apps',
    title: 'Obsidian — Local Markdown Knowledge Vault',
    description:
      'Fast, offline-first note-taking app that links your study notes into an interactive knowledge graph.',
    url: 'https://obsidian.md',
    domain: 'obsidian.md',
    tag: 'Second Brain',
  },
  {
    id: 'p5',
    categoryId: 'productivity-apps',
    title: 'TickTick — Tasks, Habits & Pomodoro',
    description:
      'Cross-platform task manager combining calendar blocking, habit streaks, and a built-in focus timer.',
    url: 'https://ticktick.com',
    domain: 'ticktick.com',
    tag: 'Task Manager',
  },
  {
    id: 'p6',
    categoryId: 'productivity-apps',
    title: 'Google Keep — Quick Capture & Voice Notes',
    description:
      'Lightweight mobile capture tool for instant checklists, lecture whiteboard OCR, and synced reminders.',
    url: 'https://keep.google.com',
    domain: 'keep.google.com',
    tag: 'Quick Notes',
  },
];

export default function ProductivityAppsCategoryScreen() {
  return (
    <CategoryVaultView
      title="Productivity Apps"
      subtitle="Mobile & cross-platform tools for deep focus, spaced repetition, and organized semester workflows."
      icon="timer-outline"
      accentColor="#E11D48"
      accentBg="#FFF1F2"
      accentBorder="#FECDD3"
      resources={PRODUCTIVITY_APPS_RESOURCES}
    />
  );
}