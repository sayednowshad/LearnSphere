import React from 'react';
import { CategoryVaultView } from '../../components/CategoryVaultView';
import { ResourceItem } from '../../data/resourcesData';

const GITHUB_REPOS_RESOURCES: ResourceItem[] = [
  {
    id: 'g1',
    categoryId: 'github-repos',
    title: 'build-your-own-x',
    description:
      'Step-by-step tutorials for recreating Docker, Git, databases, neural networks, and OS kernels from scratch.',
    url: 'https://github.com/codecrafters-io/build-your-own-x',
    domain: 'github.com',
    tag: 'Deep Dive',
  },
  {
    id: 'g2',
    categoryId: 'github-repos',
    title: 'system-design-primer',
    description:
      'Comprehensive guide to designing large-scale distributed systems with Anki flashcards and interview solutions.',
    url: 'https://github.com/donnemartin/system-design-primer',
    domain: 'github.com',
    tag: 'System Design',
  },
  {
    id: 'g3',
    categoryId: 'github-repos',
    title: 'free-programming-books',
    description:
      'Massive community-maintained index of free computer science textbooks, cheat sheets, and interactive courses.',
    url: 'https://github.com/EbookFoundation/free-programming-books',
    domain: 'github.com',
    tag: 'Free Books',
  },
  {
    id: 'g4',
    categoryId: 'github-repos',
    title: 'coding-interview-university',
    description:
      'Complete multi-month computer science study plan covering data structures, algorithms, and complexity.',
    url: 'https://github.com/jwasham/coding-interview-university',
    domain: 'github.com',
    tag: 'Interview Prep',
  },
  {
    id: 'g5',
    categoryId: 'github-repos',
    title: 'public-apis',
    description:
      'Collective list of free public APIs across finance, weather, AI, sports, and open data for student projects.',
    url: 'https://github.com/public-apis/public-apis',
    domain: 'github.com',
    tag: 'APIs',
  },
  {
    id: 'g6',
    categoryId: 'github-repos',
    title: 'awesome-selfhosted',
    description:
      'Curated catalog of free software network services and web applications you can host on your own server.',
    url: 'https://github.com/awesome-selfhosted/awesome-selfhosted',
    domain: 'github.com',
    tag: 'Awesome List',
  },
];

export default function GithubReposCategoryScreen() {
  return (
    <CategoryVaultView
      title="GitHub Repos"
      subtitle="High-signal open-source repositories for building from scratch, system design, and interview prep."
      icon="logo-github"
      accentColor="#7C3AED"
      accentBg="#F5F3FF"
      accentBorder="#DDD6FE"
      resources={GITHUB_REPOS_RESOURCES}
    />
  );
}