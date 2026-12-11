import React from 'react';
import { CategoryVaultView } from '../../components/CategoryVaultView';
import { ResourceItem } from '../../data/resourcesData';

export const RESUME_KITS_RESOURCES: ResourceItem[] = [
  // ==========================================
  // 1. LATEX & OVERLEAF TEMPLATES (5 Links)
  // ==========================================
  {
    id: 'rs1',
    categoryId: 'resume-kits',
    title: 'Jake’s Resume (Overleaf)',
    description:
      'Gold-standard single-page LaTeX engineering template. Benefit: Clean typography and section spacing that passes automated ATS parsers reliably.',
    url: 'https://www.overleaf.com/latex/templates/jakes-resume/syzfjbzwjncs',
    domain: 'overleaf.com',
    tag: 'LaTeX Templates',
  },
  {
    id: 'rs2',
    categoryId: 'resume-kits',
    title: 'Deedy Resume Reversed',
    description:
      'Popular two-column CS & research LaTeX template on Overleaf. Benefit: Fit internships, hackathons, coursework, and skills onto one tight page.',
    url: 'https://www.overleaf.com/latex/templates/deedy-resume-reversed/hqnwfghgctdd',
    domain: 'overleaf.com',
    tag: 'LaTeX Templates',
  },
  {
    id: 'rs3',
    categoryId: 'resume-kits',
    title: 'Awesome-CV (GitHub LaTeX)',
    description:
      'Open-source LaTeX template for resumes, CVs, and cover letters. Benefit: Build a matching resume and cover letter set with version-controlled code.',
    url: 'https://github.com/posquit0/Awesome-CV',
    domain: 'github.com',
    tag: 'LaTeX Templates',
  },
  {
    id: 'rs4',
    categoryId: 'resume-kits',
    title: 'RenderCV — YAML to PDF',
    description:
      'Open-source Typst/LaTeX resume generator driven by a single YAML file. Benefit: Update your data once and render pixel-perfect PDFs in seconds.',
    url: 'https://github.com/rendercv/rendercv',
    domain: 'github.com',
    tag: 'LaTeX Templates',
  },
  {
    id: 'rs5',
    categoryId: 'resume-kits',
    title: 'Overleaf CV Gallery',
    description:
      'Official searchable directory of hundreds of free LaTeX resume templates. Benefit: Compile in the browser with zero local TeX installation needed.',
    url: 'https://www.overleaf.com/latex/templates/tagged/cv',
    domain: 'overleaf.com',
    tag: 'LaTeX Templates',
  },

  // ==========================================
  // 2. FREE RESUME BUILDERS (5 Links)
  // ==========================================
  {
    id: 'rs6',
    categoryId: 'resume-kits',
    title: 'Reactive Resume',
    description:
      'Free open-source resume builder with zero watermarks or paywalls. Benefit: Create unlimited tailored versions for SWE, AI, and internship roles.',
    url: 'https://rxresu.me',
    domain: 'rxresu.me',
    tag: 'Resume Builders',
  },
  {
    id: 'rs7',
    categoryId: 'resume-kits',
    title: 'FlowCV Free Builder',
    description:
      'Modern drag-and-drop resume designer with free PDF export. Benefit: Customize spacing, fonts, and sections with live side-by-side preview.',
    url: 'https://flowcv.com',
    domain: 'flowcv.com',
    tag: 'Resume Builders',
  },
  {
    id: 'rs8',
    categoryId: 'resume-kits',
    title: 'JSON Resume Standard',
    description:
      'Open-source JSON schema and CLI theme ecosystem for developer resumes. Benefit: Store your career data as clean JSON and export to multiple themes.',
    url: 'https://jsonresume.org',
    domain: 'jsonresume.org',
    tag: 'Resume Builders',
  },
  {
    id: 'rs9',
    categoryId: 'resume-kits',
    title: 'OpenResume (Parser & Builder)',
    description:
      'Free open-source resume builder with a built-in ATS readability tester. Benefit: See exactly how applicant tracking software extracts your text.',
    url: 'https://www.open-resume.com',
    domain: 'open-resume.com',
    tag: 'Resume Builders',
  },
  {
    id: 'rs10',
    categoryId: 'resume-kits',
    title: 'Standard Resume',
    description:
      'Minimalist builder that converts LinkedIn profiles into clean resumes. Benefit: Generate a recruiter-ready PDF and shareable web link quickly.',
    url: 'https://standardresume.co',
    domain: 'standardresume.co',
    tag: 'Resume Builders',
  },

  // ==========================================
  // 3. ATS CHECKERS & WRITING GUIDES (5 Links)
  // ==========================================
  {
    id: 'rs11',
    categoryId: 'resume-kits',
    title: 'Harvard Bullet-Point Guide',
    description:
      'Official action-verb lists and impact formulas from Harvard Career Services. Benefit: Turn weak "worked on" lines into measurable engineering achievements.',
    url: 'https://careerservices.fas.harvard.edu/resources/bullet-point-writing-guide',
    domain: 'harvard.edu',
    tag: 'ATS & Writing',
  },
  {
    id: 'rs12',
    categoryId: 'resume-kits',
    title: 'Tech Interview Handbook Resume',
    description:
      'Software engineer resume checklist, structure rules, and common mistakes. Benefit: Learn what big-tech recruiters look for during a 6-second skim.',
    url: 'https://www.techinterviewhandbook.org/resume/',
    domain: 'techinterviewhandbook.org',
    tag: 'ATS & Writing',
  },
  {
    id: 'rs13',
    categoryId: 'resume-kits',
    title: 'Resume Worded — AI Feedback',
    description:
      'Instant scoring on bullet impact, action verbs, and keyword alignment. Benefit: Catch vague descriptions and missing role keywords before applying.',
    url: 'https://resumeworded.com',
    domain: 'resumeworded.com',
    tag: 'ATS & Writing',
  },
  {
    id: 'rs14',
    categoryId: 'resume-kits',
    title: 'Jobscan ATS Keyword Matcher',
    description:
      'Compare your resume PDF side-by-side against any job description. Benefit: Boost your ATS keyword match rate for specific internship postings.',
    url: 'https://www.jobscan.co',
    domain: 'jobscan.co',
    tag: 'ATS & Writing',
  },
  {
    id: 'rs15',
    categoryId: 'resume-kits',
    title: 'Hemingway Clarity Editor',
    description:
      'Free readability checker that flags passive voice and wordy sentences. Benefit: Keep your cover letters, cold emails, and summaries sharp.',
    url: 'https://hemingwayapp.com',
    domain: 'hemingwayapp.com',
    tag: 'ATS & Writing',
  },

  // ==========================================
  // 4. GITHUB PROFILE README TOOLS (5 Links)
  // ==========================================
  {
    id: 'rs16',
    categoryId: 'resume-kits',
    title: 'GitHub README Generator',
    description:
      'Interactive form to generate a clean GitHub profile README in minutes. Benefit: Add tech stack badges, social links, and stats without writing Markdown.',
    url: 'https://rahuldkjain.github.io/gh-profile-readme-generator',
    domain: 'github.io',
    tag: 'GitHub Profile',
  },
  {
    id: 'rs17',
    categoryId: 'resume-kits',
    title: 'Skill Icons (SVG Stack)',
    description:
      'Crisp, uniform SVG icons for Java, Spring, Python, React, Docker & AWS. Benefit: Showcase your full-stack toolkit neatly on GitHub and portfolios.',
    url: 'https://skillicons.dev',
    domain: 'skillicons.dev',
    tag: 'GitHub Profile',
  },
  {
    id: 'rs18',
    categoryId: 'resume-kits',
    title: 'Shields.io Custom Badges',
    description:
      'Dynamic status, version, build, and tech badges for repo READMEs. Benefit: Make your pinned GitHub repositories look polished and production-ready.',
    url: 'https://shields.io',
    domain: 'shields.io',
    tag: 'GitHub Profile',
  },
  {
    id: 'rs19',
    categoryId: 'resume-kits',
    title: 'GitHub Readme Stats Cards',
    description:
      'Dynamically generated commit, PR, star, and top-language SVG cards. Benefit: Display live coding activity right at the top of your GitHub profile.',
    url: 'https://github.com/anuraghazra/github-readme-stats',
    domain: 'github.com',
    tag: 'GitHub Profile',
  },
  {
    id: 'rs20',
    categoryId: 'resume-kits',
    title: 'Awesome Profile READMEs',
    description:
      'Curated gallery of standout developer GitHub profiles with source code. Benefit: Copy proven layouts and creative ideas for your own profile repo.',
    url: 'https://github.com/abhisheknaiidu/awesome-github-profile-readme',
    domain: 'github.com',
    tag: 'GitHub Profile',
  },

  // ==========================================
  // 5. DEVELOPER PORTFOLIOS & HOSTING (5 Links)
  // ==========================================
  {
    id: 'rs21',
    categoryId: 'resume-kits',
    title: 'Peerlist — Dev Work Profile',
    description:
      'Verified developer network & portfolio syncing GitHub, LeetCode & projects. Benefit: Get discovered directly by tech recruiters with verified proof of work.',
    url: 'https://peerlist.io',
    domain: 'peerlist.io',
    tag: 'Portfolios',
  },
  {
    id: 'rs22',
    categoryId: 'resume-kits',
    title: 'GitHub Pages Free Hosting',
    description:
      'Free static website hosting straight from any GitHub repository. Benefit: Deploy your personal portfolio live on a custom or github.io domain.',
    url: 'https://pages.github.com',
    domain: 'pages.github.com',
    tag: 'Portfolios',
  },
  {
    id: 'rs23',
    categoryId: 'resume-kits',
    title: 'Vercel Frontend Deploy',
    description:
      'Zero-config cloud deployment for Next.js, React, and Astro portfolios. Benefit: Instant global CDN hosting with automatic preview URLs on every push.',
    url: 'https://vercel.com',
    domain: 'vercel.com',
    tag: 'Portfolios',
  },
  {
    id: 'rs24',
    categoryId: 'resume-kits',
    title: 'Developer Portfolio Ideas',
    description:
      'Massive GitHub collection of live developer portfolios and open-source repos. Benefit: Inspect real codebases and UI inspirations before building yours.',
    url: 'https://github.com/Evavic44/portfolio-ideas',
    domain: 'github.com',
    tag: 'Portfolios',
  },
  {
    id: 'rs25',
    categoryId: 'resume-kits',
    title: 'Clickfolio — PDF to Live Site',
    description:
      'Convert your resume PDF into a clean hosted web profile in seconds. Benefit: Share one mobile-friendly link across LinkedIn, X, and job forms.',
    url: 'https://clickfolio.me',
    domain: 'clickfolio.me',
    tag: 'Portfolios',
  },

  // ==========================================
  // 6. TECH BLOGS & PROOF OF WORK (4 Links)
  // ==========================================
  {
    id: 'rs26',
    categoryId: 'resume-kits',
    title: 'Hashnode Developer Blog',
    description:
      'Free custom-domain engineering blog with Markdown and GitHub backup. Benefit: Document your system designs and hackathon builds to prove depth.',
    url: 'https://hashnode.com',
    domain: 'hashnode.com',
    tag: 'Tech Blogs',
  },
  {
    id: 'rs27',
    categoryId: 'resume-kits',
    title: 'DEV Community (dev.to)',
    description:
      'Global developer publishing platform with built-in tech readership. Benefit: Build public credibility by sharing tutorials and post-mortems.',
    url: 'https://dev.to',
    domain: 'dev.to',
    tag: 'Tech Blogs',
  },
  {
    id: 'rs28',
    categoryId: 'resume-kits',
    title: 'Carbon — Code Screenshots',
    description:
      'Create clean, syntax-highlighted images of your best code snippets. Benefit: Make your LinkedIn posts, blogs, and project READMEs look crisp.',
    url: 'https://carbon.now.sh',
    domain: 'carbon.now.sh',
    tag: 'Tech Blogs',
  },
  {
    id: 'rs29',
    categoryId: 'resume-kits',
    title: 'Shots.so — App Mockup Studio',
    description:
      'Frame your web and mobile app screenshots inside sleek device mockups. Benefit: Upgrade project thumbnails on your portfolio and resume links.',
    url: 'https://shots.so',
    domain: 'shots.so',
    tag: 'Tech Blogs',
  },

  // ==========================================
  // 7. JOB TRACKERS & APPLICATION KITS (3 Links)
  // ==========================================
  {
    id: 'rs30',
    categoryId: 'resume-kits',
    title: 'Teal — Job & Resume Tracker',
    description:
      'All-in-one job application tracker and resume keyword analyzer. Benefit: Organize every internship application, referral, and follow-up in one board.',
    url: 'https://www.tealhq.com',
    domain: 'tealhq.com',
    tag: 'Job Trackers',
  },
  {
    id: 'rs31',
    categoryId: 'resume-kits',
    title: 'Simplify Copilot Autofill',
    description:
      'Browser extension that autofills Workday, Greenhouse & Lever forms. Benefit: Cut repetitive job application form-filling time by 80%.',
    url: 'https://simplify.jobs',
    domain: 'simplify.jobs',
    tag: 'Job Trackers',
  },
  {
    id: 'rs32',
    categoryId: 'resume-kits',
    title: 'Levels.fyi — Tech Comp Data',
    description:
      'Verified software engineering salary bands, levels, and internship pay. Benefit: Benchmark compensation packages accurately before negotiating offers.',
    url: 'https://www.levels.fyi',
    domain: 'levels.fyi',
    tag: 'Job Trackers',
  },
];

export default function ResumeKitsCategoryScreen() {
  return (
    <CategoryVaultView
      title="Resume & Portfolio"
      subtitle="32 verified tools for ATS resumes, LaTeX templates, GitHub profiles, and developer portfolios."
      icon="document-text-outline"
      accentColor="#9333EA"
      accentBg="#FAF5FF"
      accentBorder="#E9D5FF"
      resources={RESUME_KITS_RESOURCES}
    />
  );
}