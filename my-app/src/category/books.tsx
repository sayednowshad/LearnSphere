import React from 'react';
import { CategoryVaultView } from '../../components/CategoryVaultView';
import { ResourceItem } from '../../data/resourcesData';

const BOOKS_RESOURCES: ResourceItem[] = [
  {
    id: 'b1',
    categoryId: 'books',
    title: 'Atomic Habits — James Clear',
    description:
      'Official chapter summaries, habit-stacking templates, and the 1% daily improvement framework.',
    url: 'https://jamesclear.com/atomic-habits',
    domain: 'jamesclear.com',
    tag: 'Habits',
  },
  {
    id: 'b2',
    categoryId: 'books',
    title: 'The Almanack of Naval Ravikant',
    description:
      'Free official digital edition covering wealth creation, leverage, judgment, and clear thinking.',
    url: 'https://www.navalmanack.com',
    domain: 'navalmanack.com',
    tag: 'Free Book',
  },
  {
    id: 'b3',
    categoryId: 'books',
    title: 'Four Minute Books Summaries',
    description:
      'Over 1,300 crisp three-sentence takeaways from top psychology, mindset, and productivity books.',
    url: 'https://fourminutebooks.com',
    domain: 'fourminutebooks.com',
    tag: 'Summaries',
  },
  {
    id: 'b4',
    categoryId: 'books',
    title: 'Derek Sivers Book Notes',
    description:
      'Detailed, actionable reading notes and key lessons from 400+ high-impact non-fiction books.',
    url: 'https://sive.rs/book',
    domain: 'sive.rs',
    tag: 'Book Notes',
  },
  {
    id: 'b5',
    categoryId: 'books',
    title: 'Deep Work — Cal Newport Insights',
    description:
      'Rules and essays on distraction-free focus, cognitive endurance, and high-value student study blocks.',
    url: 'https://calnewport.com/writing',
    domain: 'calnewport.com',
    tag: 'Focus',
  },
  {
    id: 'b6',
    categoryId: 'books',
    title: 'Open Library — Free Student Borrowing',
    description:
      'Official Internet Archive digital library to borrow self-development, psychology, and classic titles free.',
    url: 'https://openlibrary.org',
    domain: 'openlibrary.org',
    tag: 'Free Library',
  },
];

export default function BooksCategoryScreen() {
  return (
    <CategoryVaultView
      title="Self-Improvement Books"
      subtitle="Actionable book summaries, free digital editions, and high-signal reading notes."
      icon="book-outline"
      accentColor="#D97706"
      accentBg="#FFFBEB"
      accentBorder="#FDE68A"
      resources={BOOKS_RESOURCES}
    />
  );
}