import { COMMUNICATION_RESOURCES } from '../app/category/communication';
import { FREE_COURSES_RESOURCES } from '../app/category/free-courses';
import { GITHUB_REPOS_RESOURCES } from '../app/category/github-repos';
import { RESUME_KITS_RESOURCES } from '../app/category/resume-kits';
import { PODCAST_RESOURCES } from './podcastsData';

export interface ResourceItem {
  id: string;
  categoryId: string;
  title: string;
  description: string;
  url: string;
  domain: string;
  tag: string;
}

export interface CategoryItem {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  accentColor: string;
  accentBg: string;
  accentBorder: string;
  resources: ResourceItem[];
}

export const FEATURED_SPOTLIGHT = {
  badge: 'FEATURED VAULT',
  title: 'roadmap.sh — Developer Tracks',
  subtitle: 'Interactive visual roadmaps for DSA, AI & Full-Stack engineering.',
  domain: 'roadmap.sh',
  meta: '42 Guides • Free',
  url: 'https://roadmap.sh',
};

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'podcasts',
    title: 'Gen Z Podcasts',
    subtitle: 'Money, Love, Health, Goals & Mindset YT hubs.',
    icon: 'headset-outline',
    accentColor: '#E11D48',
    accentBg: '#FFF1F2',
    accentBorder: '#FECDD3',
    resources: PODCAST_RESOURCES,
  },
  {
    id: 'books',
    title: 'Self-Improvement Books',
    subtitle: 'Free official editions, CS books & summaries',
    icon: 'book-outline',
    accentColor: '#D97706',
    accentBg: '#FFFBEB',
    accentBorder: '#FDE68A',
    resources: [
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
    ],
  },
  {
    id: 'github-repos',
    title: 'GitHub Repos',
    subtitle: 'Open source, job prep & AI builds',
    icon: 'logo-github',
    accentColor: '#7C3AED',
    accentBg: '#F5F3FF',
    accentBorder: '#DDD6FE',
    resources: GITHUB_REPOS_RESOURCES,
  },
  {
    id: 'free-courses',
    title: 'Free Courses',
    subtitle: 'CS50, NPTEL, MIT & AI tracks',
    icon: 'school-outline',
    accentColor: '#059669',
    accentBg: '#ECFDF5',
    accentBorder: '#A7F3D0',
    resources: FREE_COURSES_RESOURCES,
  },
  {
    id: 'communication',
    title: 'Communication Prep',
    subtitle: 'Vocab, confidence, TED & pitching',
    icon: 'mic-outline',
    accentColor: '#EA580C',
    accentBg: '#FFF7ED',
    accentBorder: '#FED7AA',
    resources: COMMUNICATION_RESOURCES,
  },
  {
    id: 'resume-kits',
    title: 'Resume & Portfolio',
    subtitle: 'Overleaf, ATS, GitHub & portfolios',
    icon: 'document-text-outline',
    accentColor: '#9333EA',
    accentBg: '#FAF5FF',
    accentBorder: '#E9D5FF',
    resources: RESUME_KITS_RESOURCES,
  },
  {
    id: 'hackathons',
    title: 'Hackathons',
    subtitle: 'Devfolio, Unstop, MLH',
    icon: 'trophy-outline',
    accentColor: '#0284C7',
    accentBg: '#F0F9FF',
    accentBorder: '#BAE6FD',
    resources: [
      {
        id: 'h1',
        categoryId: 'hackathons',
        title: 'Devfolio Hackathons',
        description:
          'Discover top student & builder hackathons across India & globally.',
        url: 'https://devfolio.co/hackathons',
        domain: 'devfolio.co',
        tag: 'India & Global',
      },
      {
        id: 'h2',
        categoryId: 'hackathons',
        title: 'Unstop Competitions',
        description:
          'National coding sprints, corporate hackathons & case challenges.',
        url: 'https://unstop.com/hackathons',
        domain: 'unstop.com',
        tag: 'National',
      },
      {
        id: 'h3',
        categoryId: 'hackathons',
        title: 'Major League Hacking (MLH)',
        description:
          'Official global student hackathon season schedule & fellowships.',
        url: 'https://mlh.io/seasons/2026/events',
        domain: 'mlh.io',
        tag: 'Global',
      },
      {
        id: 'h4',
        categoryId: 'hackathons',
        title: 'Devpost Online Buildathons',
        description:
          'Virtual AI, Web3, and cloud buildathons with cash prizes.',
        url: 'https://devpost.com/hackathons',
        domain: 'devpost.com',
        tag: 'Online',
      },
      {
        id: 'h5',
        categoryId: 'hackathons',
        title: 'ETHGlobal Hackathons',
        description:
          'Weekend developer sprints with travel grants and live mentorship.',
        url: 'https://ethglobal.com/events',
        domain: 'ethglobal.com',
        tag: 'Bounties',
      },
      {
        id: 'h6',
        categoryId: 'hackathons',
        title: 'Kaggle AI & Data Competitions',
        description:
          'Competitive machine learning challenges and real-world datasets.',
        url: 'https://www.kaggle.com/competitions',
        domain: 'kaggle.com',
        tag: 'AI / ML',
      },
    ],
  },
  {
    id: 'productivity-apps',
    title: 'Productivity Apps',
    subtitle: 'Notion, Forest, Anki',
    icon: 'timer-outline',
    accentColor: '#E11D48',
    accentBg: '#FFF1F2',
    accentBorder: '#FECDD3',
    resources: [
      {
        id: 'p1',
        categoryId: 'productivity-apps',
        title: 'Notion for Students',
        description:
          'All-in-one workspace for class notes, project trackers & wikis.',
        url: 'https://www.notion.com/product/notion-for-education',
        domain: 'notion.com',
        tag: 'Workspace',
      },
      {
        id: 'p2',
        categoryId: 'productivity-apps',
        title: 'Anki Spaced Repetition',
        description:
          'Science-backed flashcard app for retaining DSA & exam concepts.',
        url: 'https://apps.ankiweb.net',
        domain: 'ankiweb.net',
        tag: 'Memory',
      },
      {
        id: 'p3',
        categoryId: 'productivity-apps',
        title: 'Forest Focus Timer',
        description:
          'Gamified Pomodoro timer to stay off your phone while studying.',
        url: 'https://www.forestapp.cc',
        domain: 'forestapp.cc',
        tag: 'Focus',
      },
      {
        id: 'p4',
        categoryId: 'productivity-apps',
        title: 'Obsidian Knowledge Vault',
        description:
          'Offline-first markdown note app that links ideas into a graph.',
        url: 'https://obsidian.md',
        domain: 'obsidian.md',
        tag: 'Second Brain',
      },
      {
        id: 'p5',
        categoryId: 'productivity-apps',
        title: 'TickTick Tasks & Habits',
        description:
          'Cross-platform task manager with calendar blocking and Pomodoro.',
        url: 'https://ticktick.com',
        domain: 'ticktick.com',
        tag: 'Task Manager',
      },
      {
        id: 'p6',
        categoryId: 'productivity-apps',
        title: 'Google Keep',
        description:
          'Lightweight mobile capture tool for instant checklists & OCR.',
        url: 'https://keep.google.com',
        domain: 'keep.google.com',
        tag: 'Quick Notes',
      },
    ],
  },
  {
    id: 'roadmaps',
    title: 'Student Roadmaps',
    subtitle: 'DSA, Web & AI tracks',
    icon: 'map-outline',
    accentColor: '#2563EB',
    accentBg: '#EFF6FF',
    accentBorder: '#BFDBFE',
    resources: [
      {
        id: 'r1',
        categoryId: 'roadmaps',
        title: 'roadmap.sh Role & Skill Paths',
        description:
          'Step-by-step interactive charts for Frontend, Backend, DevOps & AI.',
        url: 'https://roadmap.sh',
        domain: 'roadmap.sh',
        tag: 'Visual Paths',
      },
      {
        id: 'r2',
        categoryId: 'roadmaps',
        title: 'Striver’s A2Z DSA Sheet',
        description:
          'Structured 450+ problem roadmap from basics to dynamic programming.',
        url: 'https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet',
        domain: 'takeuforward.org',
        tag: 'DSA Sheet',
      },
      {
        id: 'r3',
        categoryId: 'roadmaps',
        title: 'NeetCode 150 Roadmap',
        description:
          'Curated LeetCode pattern tree with video explanations.',
        url: 'https://neetcode.io/roadmap',
        domain: 'neetcode.io',
        tag: 'Coding Prep',
      },
      {
        id: 'r4',
        categoryId: 'roadmaps',
        title: 'Teach Yourself Computer Science',
        description:
          'Self-paced 9-subject CS curriculum covering systems & databases.',
        url: 'https://teachyourselfcs.com',
        domain: 'teachyourselfcs.com',
        tag: 'CS Fundamentals',
      },
      {
        id: 'r5',
        categoryId: 'roadmaps',
        title: 'OSSU Computer Science',
        description:
          'Complete free undergraduate-level CS curriculum on GitHub.',
        url: 'https://github.com/ossu/computer-science',
        domain: 'github.com',
        tag: 'Full Degree',
      },
      {
        id: 'r6',
        categoryId: 'roadmaps',
        title: 'Hugging Face Learn',
        description:
          'Hands-on engineering roadmaps for NLP, Transformers & AI agents.',
        url: 'https://huggingface.co/learn',
        domain: 'huggingface.co',
        tag: 'AI / LLMs',
      },
    ],
  },
  {
    id: 'ai-tools',
    title: 'AI Study & Dev Tools',
    subtitle: 'NotebookLM, Perplexity',
    icon: 'sparkles-outline',
    accentColor: '#4F46E5',
    accentBg: '#EEF2FF',
    accentBorder: '#C7D2FE',
    resources: [
      {
        id: 'ai1',
        categoryId: 'ai-tools',
        title: 'Google NotebookLM',
        description:
          'Turn lecture PDFs & notes into interactive study guides & audio.',
        url: 'https://notebooklm.google.com',
        domain: 'notebooklm.google.com',
        tag: 'Study AI',
      },
      {
        id: 'ai2',
        categoryId: 'ai-tools',
        title: 'Perplexity AI Research',
        description:
          'Citation-backed search engine for fast technical research.',
        url: 'https://www.perplexity.ai',
        domain: 'perplexity.ai',
        tag: 'Research',
      },
      {
        id: 'ai3',
        categoryId: 'ai-tools',
        title: 'Excalidraw System Diagrams',
        description:
          'Hand-drawn style whiteboard for architecture & project diagrams.',
        url: 'https://excalidraw.com',
        domain: 'excalidraw.com',
        tag: 'Diagrams',
      },
      {
        id: 'ai4',
        categoryId: 'ai-tools',
        title: 'Gamma Presentations',
        description:
          'Turn outlines into clean hackathon pitch decks in seconds.',
        url: 'https://gamma.app',
        domain: 'gamma.app',
        tag: 'Pitch Decks',
      },
      {
        id: 'ai5',
        categoryId: 'ai-tools',
        title: 'v0 by Vercel',
        description:
          'Generate clean frontend UI prototypes from text prompts.',
        url: 'https://v0.dev',
        domain: 'v0.dev',
        tag: 'UI Builder',
      },
      {
        id: 'ai6',
        categoryId: 'ai-tools',
        title: 'Consensus Academic Search',
        description:
          'Extract findings directly from peer-reviewed research papers.',
        url: 'https://consensus.app',
        domain: 'consensus.app',
        tag: 'Papers',
      },
    ],
  },
  {
    id: 'internships',
    title: 'Internships & Roles',
    subtitle: 'Wellfound, YC, GSoC',
    icon: 'briefcase-outline',
    accentColor: '#0D9488',
    accentBg: '#F0FDFA',
    accentBorder: '#99F6E4',
    resources: [
      {
        id: 'in1',
        categoryId: 'internships',
        title: 'Wellfound Startup Jobs',
        description:
          'Apply directly to founders at high-growth tech startups.',
        url: 'https://wellfound.com/jobs',
        domain: 'wellfound.com',
        tag: 'Startups',
      },
      {
        id: 'in2',
        categoryId: 'internships',
        title: 'Google Summer of Code (GSoC)',
        description:
          'Paid global open-source mentorship program for university students.',
        url: 'https://summerofcode.withgoogle.com',
        domain: 'summerofcode.withgoogle.com',
        tag: 'Open Source',
      },
      {
        id: 'in3',
        categoryId: 'internships',
        title: 'YC Work at a Startup',
        description:
          'Engineering internships & grad roles at Y Combinator companies.',
        url: 'https://www.workatastartup.com',
        domain: 'workatastartup.com',
        tag: 'YC Startups',
      },
      {
        id: 'in4',
        categoryId: 'internships',
        title: 'Outreachy Internships',
        description:
          'Paid remote open-source & open-science internships.',
        url: 'https://www.outreachy.org',
        domain: 'outreachy.org',
        tag: 'Remote',
      },
      {
        id: 'in5',
        categoryId: 'internships',
        title: 'Linux Foundation Mentorship',
        description:
          'Work with maintainers on cloud-native and kernel projects.',
        url: 'https://mentorship.lfx.linuxfoundation.org',
        domain: 'linuxfoundation.org',
        tag: 'Cloud & Systems',
      },
      {
        id: 'in6',
        categoryId: 'internships',
        title: 'Internshala Student Roles',
        description:
          'Verified remote and in-office student internships.',
        url: 'https://internshala.com/internships',
        domain: 'internshala.com',
        tag: 'College Roles',
      },
    ],
  },
  {
    id: 'student-perks',
    title: 'Free Student Perks',
    subtitle: 'GitHub Pack, JetBrains',
    icon: 'gift-outline',
    accentColor: '#DB2777',
    accentBg: '#FDF2F8',
    accentBorder: '#FBCFE8',
    resources: [
      {
        id: 'sp1',
        categoryId: 'student-perks',
        title: 'GitHub Student Developer Pack',
        description:
          'Free Copilot, domains, cloud credits & pro dev tools with college ID.',
        url: 'https://education.github.com/pack',
        domain: 'education.github.com',
        tag: 'Must Have',
      },
      {
        id: 'sp2',
        categoryId: 'student-perks',
        title: 'JetBrains Free Educational License',
        description:
          'Free IntelliJ IDEA, PyCharm & WebStorm for students.',
        url: 'https://www.jetbrains.com/community/education/#students',
        domain: 'jetbrains.com',
        tag: 'IDEs',
      },
      {
        id: 'sp3',
        categoryId: 'student-perks',
        title: 'Figma for Education',
        description:
          'Free Professional plan for UI/UX design & prototyping.',
        url: 'https://www.figma.com/education',
        domain: 'figma.com',
        tag: 'Design',
      },
      {
        id: 'sp4',
        categoryId: 'student-perks',
        title: 'Microsoft Azure for Students',
        description:
          'Free cloud starter credits without needing a credit card.',
        url: 'https://azure.microsoft.com/en-us/free/students',
        domain: 'azure.microsoft.com',
        tag: 'Cloud Credits',
      },
      {
        id: 'sp5',
        categoryId: 'student-perks',
        title: 'Notion Plus for Education',
        description:
          'Free Plus plan upgrades for students and campus clubs.',
        url: 'https://www.notion.com/product/notion-for-education',
        domain: 'notion.com',
        tag: 'Productivity',
      },
    ],
  },
];

export const ALL_RESOURCES: ResourceItem[] = CATEGORIES.flatMap(
  (category) => category.resources
);