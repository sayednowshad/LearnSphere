import React from 'react';
import { CategoryVaultView } from '../../components/CategoryVaultView';
import { ResourceItem } from '../../data/resourcesData';

export const GITHUB_REPOS_RESOURCES: ResourceItem[] = [
  // ==========================================
  // 1. OPEN SOURCE CONTRIBUTION STARTERS (6 Repos)
  // ==========================================
  {
    id: 'g1',
    categoryId: 'github-repos',
    title: 'first-contributions',
    description:
      'Hands-on 5-minute walkthrough to make your very first GitHub Pull Request. Benefit: Overcome PR fear and learn fork, branch, and merge workflows safely.',
    url: 'https://github.com/firstcontributions/first-contributions',
    domain: 'github.com',
    tag: 'Open Source',
  },
  {
    id: 'g2',
    categoryId: 'github-repos',
    title: 'awesome-for-beginners',
    description:
      'Curated directory of beginner-friendly open-source repos tagged by language. Benefit: Find active maintainers welcoming first-time student contributors.',
    url: 'https://github.com/MunGell/awesome-for-beginners',
    domain: 'github.com',
    tag: 'Open Source',
  },
  {
    id: 'g3',
    categoryId: 'github-repos',
    title: 'good-first-issue',
    description:
      'Live index of bite-sized open-source issues across popular dev tools. Benefit: Land real merged PRs on your GitHub contribution graph fast.',
    url: 'https://github.com/deepsourcelabs/good-first-issue',
    domain: 'github.com',
    tag: 'Open Source',
  },
  {
    id: 'g4',
    categoryId: 'github-repos',
    title: 'how-to-contribute-to-open-source',
    description:
      'Complete playbook on reading large codebases, writing issues, and PR etiquette. Benefit: Communicate like a senior engineer with open-source maintainers.',
    url: 'https://github.com/freeCodeCamp/how-to-contribute-to-open-source',
    domain: 'github.com',
    tag: 'Open Source',
  },
  {
    id: 'g5',
    categoryId: 'github-repos',
    title: 'open-source-cs (OSSU)',
    description:
      'Full community-maintained Computer Science degree curriculum on GitHub. Benefit: Fill any core CS gaps in OS, networks, and compilers for free.',
    url: 'https://github.com/ossu/computer-science',
    domain: 'github.com',
    tag: 'Open Source',
  },
  {
    id: 'g6',
    categoryId: 'github-repos',
    title: 'git-flight-rules',
    description:
      'Step-by-step recovery guide for every Git mistake and merge conflict. Benefit: Fix detached HEADs, bad commits, and rebases without losing code.',
    url: 'https://github.com/k88hudson/git-flight-rules',
    domain: 'github.com',
    tag: 'Open Source',
  },

  // ==========================================
  // 2. JOB HUNTING, RESUMES & HIRING (5 Repos)
  // ==========================================
  {
    id: 'g7',
    categoryId: 'github-repos',
    title: 'tech-interview-handbook',
    description:
      'Curated algorithms, resume templates, and behavioral interview prep by Yangshun. Benefit: Focus on the highest-ROI interview patterns instead of random grinding.',
    url: 'https://github.com/yangshun/tech-interview-handbook',
    domain: 'github.com',
    tag: 'Job & Hiring',
  },
  {
    id: 'g8',
    categoryId: 'github-repos',
    title: 'awesome-interview-questions',
    description:
      'Massive Q&A bank organized by Java, Python, React, SQL, and Docker. Benefit: Revise language-specific trivia right before technical rounds.',
    url: 'https://github.com/DopplerHQ/awesome-interview-questions',
    domain: 'github.com',
    tag: 'Job & Hiring',
  },
  {
    id: 'g9',
    categoryId: 'github-repos',
    title: 'awesome-github-profile-readme',
    description:
      'Creative developer GitHub profile templates, stats cards, and badges. Benefit: Turn your GitHub homepage into a recruiter magnet in 15 minutes.',
    url: 'https://github.com/abhisheknaiidu/awesome-github-profile-readme',
    domain: 'github.com',
    tag: 'Job & Hiring',
  },
  {
    id: 'g10',
    categoryId: 'github-repos',
    title: 'remote-jobs (Awesome List)',
    description:
      'Verified directory of remote-friendly software companies & job boards. Benefit: Discover global startups hiring remote engineers directly.',
    url: 'https://github.com/lukasz-madon/awesome-remote-job',
    domain: 'github.com',
    tag: 'Job & Hiring',
  },
  {
    id: 'g11',
    categoryId: 'github-repos',
    title: 'engineer-manager & Career Ladders',
    description:
      'Engineering growth frameworks, salary negotiation, and career guides. Benefit: Understand what hiring managers look for in junior-to-mid engineers.',
    url: 'https://github.com/ryanburgess/engineer-manager',
    domain: 'github.com',
    tag: 'Job & Hiring',
  },

  // ==========================================
  // 3. SYSTEM DESIGN & ARCHITECTURE (5 Repos)
  // ==========================================
  {
    id: 'g12',
    categoryId: 'github-repos',
    title: 'system-design-primer',
    description:
      'Visual guide to load balancers, caching, sharding, and distributed systems. Benefit: Ace SDE-1/SDE-2 system design rounds with real architecture diagrams.',
    url: 'https://github.com/donnemartin/system-design-primer',
    domain: 'github.com',
    tag: 'System Design',
  },
  {
    id: 'g13',
    categoryId: 'github-repos',
    title: 'awesome-scalability',
    description:
      'Real-world case studies on how Netflix, Uber, and Stripe scale backends. Benefit: Cite production-grade architecture trade-offs in interviews.',
    url: 'https://github.com/binhnguyennus/awesome-scalability',
    domain: 'github.com',
    tag: 'System Design',
  },
  {
    id: 'g14',
    categoryId: 'github-repos',
    title: 'awesome-low-level-design',
    description:
      'Object-oriented LLD solutions for Parking Lot, Splitwise, and Elevator systems. Benefit: Master SOLID principles, design patterns, and clean class diagrams.',
    url: 'https://github.com/ashishps1/awesome-low-level-design',
    domain: 'github.com',
    tag: 'System Design',
  },
  {
    id: 'g15',
    categoryId: 'github-repos',
    title: 'Clean-Code-Developer-Guides',
    description:
      'Practical refactoring rules and naming conventions across Java, TS & Python. Benefit: Write maintainable production code that stands out in take-home tests.',
    url: 'https://github.com/ryanmcdermott/clean-code-javascript',
    domain: 'github.com',
    tag: 'System Design',
  },
  {
    id: 'g16',
    categoryId: 'github-repos',
    title: 'microservices-demo (Google)',
    description:
      'Cloud-native 11-service e-commerce app built with gRPC, Kubernetes & Go/Java. Benefit: Study how real microservices communicate, trace, and deploy.',
    url: 'https://github.com/GoogleCloudPlatform/microservices-demo',
    domain: 'github.com',
    tag: 'System Design',
  },

  // ==========================================
  // 4. CODING INTERVIEW & DSA MASTERY (5 Repos)
  // ==========================================
  {
    id: 'g17',
    categoryId: 'github-repos',
    title: 'coding-interview-university',
    description:
      'Complete multi-month CS study plan covering trees, graphs, DP, and Big-O. Benefit: Follow a proven day-by-day checklist from basics to FAANG readiness.',
    url: 'https://github.com/jwasham/coding-interview-university',
    domain: 'github.com',
    tag: 'Interview Prep',
  },
  {
    id: 'g18',
    categoryId: 'github-repos',
    title: 'TheAlgorithms (All Languages)',
    description:
      'Clean open-source implementations of every data structure & algorithm. Benefit: Compare optimal solutions in Java, Python, C++, and JavaScript.',
    url: 'https://github.com/TheAlgorithms',
    domain: 'github.com',
    tag: 'Interview Prep',
  },
  {
    id: 'g19',
    categoryId: 'github-repos',
    title: 'awesome-leetcode-resources',
    description:
      'Pattern-wise DSA cheatsheets for Sliding Window, Two Pointers & Graphs. Benefit: Recognize problem templates in 30 seconds during online assessments.',
    url: 'https://github.com/ashishps1/awesome-leetcode-resources',
    domain: 'github.com',
    tag: 'Interview Prep',
  },
  {
    id: 'g20',
    categoryId: 'github-repos',
    title: 'Java-Design-Patterns',
    description:
      '200+ real-world Java design patterns with UML diagrams and runnable tests. Benefit: Deepen Spring Boot & enterprise Java mastery for backend roles.',
    url: 'https://github.com/iluwatar/java-design-patterns',
    domain: 'github.com',
    tag: 'Interview Prep',
  },
  {
    id: 'g21',
    categoryId: 'github-repos',
    title: 'free-programming-books',
    description:
      'Massive open index of free CS textbooks, cheat sheets, and interactive labs. Benefit: Instant zero-cost reference library for every language and framework.',
    url: 'https://github.com/EbookFoundation/free-programming-books',
    domain: 'github.com',
    tag: 'Interview Prep',
  },

  // ==========================================
  // 5. AI, RAG & LLM ENGINEERING (5 Repos)
  // ==========================================
  {
    id: 'g22',
    categoryId: 'github-repos',
    title: 'awesome-llm-apps',
    description:
      'Production-ready RAG, AI agent, and multi-agent starter projects with code. Benefit: Build and demo high-demand AI engineering projects on your resume.',
    url: 'https://github.com/Shubhamsaboo/awesome-llm-apps',
    domain: 'github.com',
    tag: 'AI & Agents',
  },
  {
    id: 'g23',
    categoryId: 'github-repos',
    title: 'GenAI-Agents Tutorials',
    description:
      'Step-by-step implementations of LangGraph, tool-calling, and memory agents. Benefit: Master practical AI orchestration workflows sought by AI startups.',
    url: 'https://github.com/NirDiamant/GenAI_Agents',
    domain: 'github.com',
    tag: 'AI & Agents',
  },
  {
    id: 'g24',
    categoryId: 'github-repos',
    title: 'RAG-Techniques',
    description:
      'Advanced Retrieval-Augmented Generation methods including reranking & HyDE. Benefit: Upgrade basic vector-search demos into accurate production RAG pipelines.',
    url: 'https://github.com/NirDiamant/RAG_Techniques',
    domain: 'github.com',
    tag: 'AI & Agents',
  },
  {
    id: 'g25',
    categoryId: 'github-repos',
    title: 'ML-For-Beginners (Microsoft)',
    description:
      '12-week, 26-lesson hands-on Machine Learning curriculum with quizzes. Benefit: Build solid classical ML foundations alongside modern LLM skills.',
    url: 'https://github.com/microsoft/ML-For-Beginners',
    domain: 'github.com',
    tag: 'AI & Agents',
  },
  {
    id: 'g26',
    categoryId: 'github-repos',
    title: 'ollama — Local LLMs',
    description:
      'Run Llama, DeepSeek, Gemma, and Qwen models locally with one command. Benefit: Prototype AI apps for hackathons with zero API key costs.',
    url: 'https://github.com/ollama/ollama',
    domain: 'github.com',
    tag: 'AI & Agents',
  },

  // ==========================================
  // 6. BUILD PROJECTS & APIS (6 Repos)
  // ==========================================
  {
    id: 'g27',
    categoryId: 'github-repos',
    title: 'build-your-own-x',
    description:
      'Tutorials for recreating Docker, Git, Redis, neural networks & OS from scratch. Benefit: Build deep engineering intuition that impresses any interviewer.',
    url: 'https://github.com/codecrafters-io/build-your-own-x',
    domain: 'github.com',
    tag: 'Build Projects',
  },
  {
    id: 'g28',
    categoryId: 'github-repos',
    title: 'project-based-learning',
    description:
      'Curated tutorials for building full-stack apps across React, Python, Java & Go. Benefit: Escape tutorial hell by shipping complete end-to-end projects.',
    url: 'https://github.com/practical-tutorials/project-based-learning',
    domain: 'github.com',
    tag: 'Build Projects',
  },
  {
    id: 'g29',
    categoryId: 'github-repos',
    title: 'app-ideas (Tiered Specs)',
    description:
      'Beginner-to-advanced app specifications with user stories and bonus goals. Benefit: Never run out of structured ideas for hackathons or portfolios.',
    url: 'https://github.com/florinpop17/app-ideas',
    domain: 'github.com',
    tag: 'Build Projects',
  },
  {
    id: 'g30',
    categoryId: 'github-repos',
    title: 'public-apis',
    description:
      'Massive index of free REST APIs for finance, weather, movies, and open data. Benefit: Power your frontend and mobile apps with live real-world data.',
    url: 'https://github.com/public-apis/public-apis',
    domain: 'github.com',
    tag: 'APIs & Tools',
  },
  {
    id: 'g31',
    categoryId: 'github-repos',
    title: 'developer-roadmap (roadmap.sh)',
    description:
      'Open-source interactive career roadmaps and skill guides for developers. Benefit: Track your progress across backend, DevOps, and AI engineering.',
    url: 'https://github.com/kamranahmedse/developer-roadmap',
    domain: 'github.com',
    tag: 'APIs & Tools',
  },
  {
    id: 'g32',
    categoryId: 'github-repos',
    title: 'awesome-selfhosted',
    description:
      'Catalog of free open-source web apps you can deploy on your own cloud VM. Benefit: Practice real Linux, Docker, and AWS deployment skills.',
    url: 'https://github.com/awesome-selfhosted/awesome-selfhosted',
    domain: 'github.com',
    tag: 'APIs & Tools',
  },
];

export default function GithubReposCategoryScreen() {
  return (
    <CategoryVaultView
      title="GitHub Repos"
      subtitle="32 verified repositories for open-source contributions, job prep, system design, and AI projects."
      icon="logo-github"
      accentColor="#7C3AED"
      accentBg="#F5F3FF"
      accentBorder="#DDD6FE"
      resources={GITHUB_REPOS_RESOURCES}
    />
  );
}