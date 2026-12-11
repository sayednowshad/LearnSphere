import React from 'react';
import { CategoryVaultView } from '../../components/CategoryVaultView';
import { ResourceItem } from '../../data/resourcesData';

const BOOK_RESOURCES: ResourceItem[] = [
  // --- SELF-IMPROVEMENT & MINDSET ---
  {
    id: 'b1',
    categoryId: 'books',
    title: 'Naval Almanack',
    description:
      'Free full book on wealth & happiness. Benefit: Master leverage, clear judgment, and long-term decision making.',
    url: 'https://www.navalmanack.com',
    domain: 'navalmanack.com',
    tag: 'Self-Improvement',
  },
  {
    id: 'b2',
    categoryId: 'books',
    title: 'Atomic Habits Guide',
    description:
      'Official chapter notes & 4 Laws cheatsheet. Benefit: Build 1% daily systems that stick without relying on willpower.',
    url: 'https://jamesclear.com/atomic-habits',
    domain: 'jamesclear.com',
    tag: 'Self-Improvement',
  },
  {
    id: 'b3',
    categoryId: 'books',
    title: 'Deep Work Essays',
    description:
      'Cal Newport’s focus & study blueprints. Benefit: Double your study output in half the time by eliminating digital distractions.',
    url: 'https://calnewport.com/writing',
    domain: 'calnewport.com',
    tag: 'Self-Improvement',
  },
  {
    id: 'b4',
    categoryId: 'books',
    title: 'Paul Graham Essays',
    description:
      'Iconic essays on startups & ambition. Benefit: Rewire how you spot career opportunities and build standout projects.',
    url: 'https://paulgraham.com/articles.html',
    domain: 'paulgraham.com',
    tag: 'Self-Improvement',
  },
  {
    id: 'b5',
    categoryId: 'books',
    title: 'Meditations (Stoic)',
    description:
      'Marcus Aurelius’s personal journal (free edition). Benefit: Stay calm under exam, interview, and deadline pressure.',
    url: 'https://www.gutenberg.org/ebooks/2680',
    domain: 'gutenberg.org',
    tag: 'Self-Improvement',
  },
  {
    id: 'b6',
    categoryId: 'books',
    title: 'The Art of War',
    description:
      'Classic strategy treatise (free translation). Benefit: Learn tactical positioning, preparation, and smart problem-solving.',
    url: 'https://www.gutenberg.org/ebooks/132',
    domain: 'gutenberg.org',
    tag: 'Self-Improvement',
  },

  // --- BOOK SUMMARIES & NOTES ---
  {
    id: 'b7',
    categoryId: 'books',
    title: 'Derek Sivers Notes',
    description:
      '400+ ranked non-fiction book breakdowns. Benefit: Absorb the highest-value insights of top books in 5 minutes flat.',
    url: 'https://sive.rs/book',
    domain: 'sive.rs',
    tag: 'Book Summaries',
  },
  {
    id: 'b8',
    categoryId: 'books',
    title: 'Four Minute Books',
    description:
      '1,300+ crisp 3-lesson book summaries. Benefit: Quickly review bestseller takeaways right before interviews or presentations.',
    url: 'https://fourminutebooks.com',
    domain: 'fourminutebooks.com',
    tag: 'Book Summaries',
  },
  {
    id: 'b9',
    categoryId: 'books',
    title: 'Farnam Street Models',
    description:
      'Mental models & deep reading guides. Benefit: Upgrade your critical thinking and avoid common cognitive traps.',
    url: 'https://fs.blog/best-books/',
    domain: 'fs.blog',
    tag: 'Book Summaries',
  },
  {
    id: 'b10',
    categoryId: 'books',
    title: 'Nat Eliason Notes',
    description:
      'Searchable notes on psychology & finance. Benefit: Get curated quotes and actionable frameworks without reading fluff.',
    url: 'https://www.nateliason.com/notes',
    domain: 'nateliason.com',
    tag: 'Book Summaries',
  },

  // --- CS & CODING BOOKS ---
  {
    id: 'b11',
    categoryId: 'books',
    title: 'Free Coding Books',
    description:
      'GitHub’s mega-index of free tech books. Benefit: Instant access to thousands of guides across Java, Python, DSA & AI.',
    url: 'https://github.com/EbookFoundation/free-programming-books',
    domain: 'github.com',
    tag: 'CS & Coding',
  },
  {
    id: 'b12',
    categoryId: 'books',
    title: 'Automate With Python',
    description:
      'Free online practical Python book. Benefit: Write real scripts to automate spreadsheets, PDFs, and repetitive tasks.',
    url: 'https://automatetheboringstuff.com',
    domain: 'automatetheboringstuff.com',
    tag: 'CS & Coding',
  },
  {
    id: 'b13',
    categoryId: 'books',
    title: 'Eloquent JavaScript',
    description:
      'Interactive modern JS & Node.js book. Benefit: Run live code inside every chapter and master async & DOM internals.',
    url: 'https://eloquentjavascript.net',
    domain: 'eloquentjavascript.net',
    tag: 'CS & Coding',
  },
  {
    id: 'b14',
    categoryId: 'books',
    title: 'You Don’t Know JS',
    description:
      'Open-source deep-dive JS book series. Benefit: Ace tough frontend interviews on closures, prototypes, and scopes.',
    url: 'https://github.com/getify/You-Dont-Know-JS',
    domain: 'github.com',
    tag: 'CS & Coding',
  },
  {
    id: 'b15',
    categoryId: 'books',
    title: 'OSTEP (OS Textbook)',
    description:
      'Free university Operating Systems book. Benefit: Master threads, concurrency, and memory for core CS placements.',
    url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/',
    domain: 'cs.wisc.edu',
    tag: 'CS & Coding',
  },
  {
    id: 'b16',
    categoryId: 'books',
    title: 'Pro Git (Official)',
    description:
      'Complete free Git & GitHub handbook. Benefit: Confidently handle rebasing, merge conflicts, and team workflows.',
    url: 'https://git-scm.com/book/en/v2',
    domain: 'git-scm.com',
    tag: 'CS & Coding',
  },
  {
    id: 'b17',
    categoryId: 'books',
    title: 'Dive Into Deep Learning',
    description:
      'Interactive AI book with PyTorch code. Benefit: Learn neural networks, transformers, and LLMs by running real notebooks.',
    url: 'https://d2l.ai',
    domain: 'd2l.ai',
    tag: 'CS & Coding',
  },

  // --- UNIVERSITY TEXTBOOKS & FREE LIBRARIES ---
  {
    id: 'b18',
    categoryId: 'books',
    title: 'OpenStax Textbooks',
    description:
      'Peer-reviewed free college textbooks. Benefit: Download crisp PDFs for Calculus, Stats, Physics & CS with zero cost.',
    url: 'https://openstax.org/subjects',
    domain: 'openstax.org',
    tag: 'Textbooks',
  },
  {
    id: 'b19',
    categoryId: 'books',
    title: 'LibreTexts STEM',
    description:
      'Open-access engineering & math library. Benefit: Quick topic-by-topic explanations for semester exam prep.',
    url: 'https://libretexts.org',
    domain: 'libretexts.org',
    tag: 'Textbooks',
  },
  {
    id: 'b20',
    categoryId: 'books',
    title: 'Open Textbook Library',
    description:
      '1,400+ complete university PDF textbooks. Benefit: Faculty-reviewed study material across tech, business & economics.',
    url: 'https://open.umn.edu/opentextbooks',
    domain: 'open.umn.edu',
    tag: 'Textbooks',
  },
  {
    id: 'b21',
    categoryId: 'books',
    title: 'Open Library',
    description:
      'Internet Archive’s digital lending shelf. Benefit: Borrow millions of biographies, tech manuals, and rare books free.',
    url: 'https://openlibrary.org',
    domain: 'openlibrary.org',
    tag: 'Free Libraries',
  },
  {
    id: 'b22',
    categoryId: 'books',
    title: 'Project Gutenberg',
    description:
      '75,000+ free classic eBooks & EPUBs. Benefit: Instant offline downloads with zero sign-up or ads.',
    url: 'https://www.gutenberg.org',
    domain: 'gutenberg.org',
    tag: 'Free Libraries',
  },
  {
    id: 'b23',
    categoryId: 'books',
    title: 'Standard Ebooks',
    description:
      'Cleanly formatted literary classics. Benefit: Enjoy distraction-free mobile reading with modern typography.',
    url: 'https://standardebooks.org',
    domain: 'standardebooks.org',
    tag: 'Free Libraries',
  },
  {
    id: 'b24',
    categoryId: 'books',
    title: 'DOAB Open Books',
    description:
      '80,000+ peer-reviewed academic books. Benefit: Cite verified research chapters for papers, projects, and seminars.',
    url: 'https://www.doabooks.org',
    domain: 'doabooks.org',
    tag: 'Free Libraries',
  },
];

export default function BooksCategoryScreen() {
  return (
    <CategoryVaultView
      title="Books & Reading Vault"
      subtitle="Short, high-impact guides, free official editions, CS books, and open libraries."
      icon="book-outline"
      accentColor="#D97706"
      accentBg="#FFFBEB"
      accentBorder="#FDE68A"
      resources={BOOK_RESOURCES}
    />
  );
}