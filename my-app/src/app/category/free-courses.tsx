import React from 'react';
import { CategoryVaultView } from '../../components/CategoryVaultView';
import { ResourceItem } from '../../data/resourcesData';

export const FREE_COURSES_RESOURCES: ResourceItem[] = [
  // ==========================================
  // 1. CS CORE & UNIVERSITY (5 Links)
  // ==========================================
  {
    id: 'c1',
    categoryId: 'free-courses',
    title: 'Harvard CS50x — CS Intro',
    description:
      'Harvard’s flagship self-paced CS course on C, Python, SQL & web. Benefit: Build rock-solid algorithmic thinking with real problem sets.',
    url: 'https://cs50.harvard.edu/x/',
    domain: 'cs50.harvard.edu',
    tag: 'CS Core',
  },
  {
    id: 'c2',
    categoryId: 'free-courses',
    title: 'MIT OpenCourseWare (OCW)',
    description:
      'Free MIT lecture videos, assignments & exams across engineering. Benefit: Learn Algorithms (6.006) and Linear Algebra from MIT faculty.',
    url: 'https://ocw.mit.edu',
    domain: 'ocw.mit.edu',
    tag: 'CS Core',
  },
  {
    id: 'c3',
    categoryId: 'free-courses',
    title: 'Missing Semester of CS (MIT)',
    description:
      'Hands-on MIT course on Shell, Vim, Git, debugging & CLI tools. Benefit: Master everyday developer workflows that college syllabi skip.',
    url: 'https://missing.csail.mit.edu',
    domain: 'missing.csail.mit.edu',
    tag: 'CS Core',
  },
  {
    id: 'c4',
    categoryId: 'free-courses',
    title: 'Nand2Tetris — Build a Computer',
    description:
      'Project-based course building hardware logic gates up to an OS. Benefit: Understand exactly how code executes on physical silicon.',
    url: 'https://www.nand2tetris.org',
    domain: 'nand2tetris.org',
    tag: 'CS Core',
  },
  {
    id: 'c5',
    categoryId: 'free-courses',
    title: 'Stanford Engineering Everywhere',
    description:
      'Free Stanford CS & AI video lectures with full syllabi & handouts. Benefit: Study foundational CS106A/B programming abstractions free.',
    url: 'https://see.stanford.edu',
    domain: 'see.stanford.edu',
    tag: 'CS Core',
  },

  // ==========================================
  // 2. IIT & INDIAN PLATFORMS (5 Links)
  // ==========================================
  {
    id: 'c6',
    categoryId: 'free-courses',
    title: 'SWAYAM NPTEL Lectures',
    description:
      'Free IIT & IISc video courses across CS, DBMS, OS & management. Benefit: Ace university exams and earn optional IIT proctored certificates.',
    url: 'https://nptel.ac.in',
    domain: 'nptel.ac.in',
    tag: 'IIT & University',
  },
  {
    id: 'c7',
    categoryId: 'free-courses',
    title: 'IIT Madras BS Open Content',
    description:
      'Public lecture playlists on Python, Data Science & computational thinking. Benefit: Structured Indian academic pacing with clear examples.',
    url: 'https://study.iitm.ac.in/ds/',
    domain: 'study.iitm.ac.in',
    tag: 'IIT & University',
  },
  {
    id: 'c8',
    categoryId: 'free-courses',
    title: 'Infosys Springboard',
    description:
      'Free industry-aligned courses in Java, Agile, Cloud & soft skills. Benefit: Earn recognized digital badges for campus placement resumes.',
    url: 'https://infyspringboard.onwingspan.com',
    domain: 'infyspringboard.onwingspan.com',
    tag: 'IIT & University',
  },
  {
    id: 'c9',
    categoryId: 'free-courses',
    title: 'Great Learning Academy',
    description:
      'Bite-sized free courses on DSA, SQL, Python & interview basics. Benefit: Quick weekend refreshers with free completion certificates.',
    url: 'https://www.mygreatlearning.com/academy',
    domain: 'mygreatlearning.com',
    tag: 'IIT & University',
  },
  {
    id: 'c10',
    categoryId: 'free-courses',
    title: 'Microsoft Learn Student Hub',
    description:
      'Interactive sandboxes and modules on Azure, GitHub, C# & AI. Benefit: Practice in real cloud sandboxes without needing a credit card.',
    url: 'https://learn.microsoft.com/en-us/training/',
    domain: 'learn.microsoft.com',
    tag: 'IIT & University',
  },

  // ==========================================
  // 3. FULL-STACK WEB & MOBILE (5 Links)
  // ==========================================
  {
    id: 'c11',
    categoryId: 'free-courses',
    title: 'freeCodeCamp Certifications',
    description:
      'Interactive browser coding tracks for Web, JS, React & Python. Benefit: Build 5 verified capstone projects per certification track.',
    url: 'https://www.freecodecamp.org/learn',
    domain: 'freecodecamp.org',
    tag: 'Full Stack',
  },
  {
    id: 'c12',
    categoryId: 'free-courses',
    title: 'The Odin Project',
    description:
      'Project-first open-source Full-Stack JavaScript & Node curriculum. Benefit: Escape tutorial hell by building real Git-tracked web apps.',
    url: 'https://www.theodinproject.com',
    domain: 'theodinproject.com',
    tag: 'Full Stack',
  },
  {
    id: 'c13',
    categoryId: 'free-courses',
    title: 'Full Stack Open (Helsinki)',
    description:
      'Modern React, Redux, Node.js, GraphQL, TypeScript & Docker course. Benefit: Learn production full-stack engineering from a top European university.',
    url: 'https://fullstackopen.com/en/',
    domain: 'fullstackopen.com',
    tag: 'Full Stack',
  },
  {
    id: 'c14',
    categoryId: 'free-courses',
    title: 'Scrimba Interactive Front-End',
    description:
      'Pause-and-edit interactive video scrims for HTML, CSS, JS & React. Benefit: Edit the instructor’s code directly inside the video player.',
    url: 'https://scrimba.com/allcourses?price=free',
    domain: 'scrimba.com',
    tag: 'Full Stack',
  },
  {
    id: 'c15',
    categoryId: 'free-courses',
    title: 'React Native & Expo Docs Learn',
    description:
      'Official step-by-step tutorial to build cross-platform mobile apps. Benefit: Ship Android & iOS apps using React and TypeScript quickly.',
    url: 'https://docs.expo.dev/tutorial/introduction/',
    domain: 'docs.expo.dev',
    tag: 'Full Stack',
  },

  // ==========================================
  // 4. JAVA, BACKEND & DATABASES (5 Links)
  // ==========================================
  {
    id: 'c16',
    categoryId: 'free-courses',
    title: 'Java Programming MOOC (Helsinki)',
    description:
      'Hands-on Java OOP & problem-solving course with automated grading. Benefit: Master core Java syntax, collections, and object-oriented design.',
    url: 'https://java-programming.mooc.fi',
    domain: 'java-programming.mooc.fi',
    tag: 'Java & Backend',
  },
  {
    id: 'c17',
    categoryId: 'free-courses',
    title: 'Spring Academy — Official Guides',
    description:
      'Free Spring Boot, REST API, and Spring Security learning paths. Benefit: Build enterprise-ready Java microservices with official best practices.',
    url: 'https://spring.academy/courses',
    domain: 'spring.academy',
    tag: 'Java & Backend',
  },
  {
    id: 'c18',
    categoryId: 'free-courses',
    title: 'CMU Intro to Database Systems',
    description:
      'Andy Pavlo’s famous database internals & SQL optimization lectures. Benefit: Understand indexing, transactions, and query planners deeply.',
    url: 'https://15445.courses.cs.cmu.edu',
    domain: 'cs.cmu.edu',
    tag: 'Java & Backend',
  },
  {
    id: 'c19',
    categoryId: 'free-courses',
    title: 'SQLBolt Interactive SQL',
    description:
      'Browser-based interactive SQL lessons with instant query exercises. Benefit: Master JOINs, aggregations, and subqueries in one afternoon.',
    url: 'https://sqlbolt.com',
    domain: 'sqlbolt.com',
    tag: 'Java & Backend',
  },
  {
    id: 'c20',
    categoryId: 'free-courses',
    title: 'Postman API Student Fundamentals',
    description:
      'Official hands-on training for REST APIs, testing & JSON payloads. Benefit: Earn the Postman Student Expert badge for your LinkedIn profile.',
    url: 'https://academy.postman.com',
    domain: 'academy.postman.com',
    tag: 'Java & Backend',
  },

  // ==========================================
  // 5. AI, MACHINE LEARNING & LLMS (5 Links)
  // ==========================================
  {
    id: 'c21',
    categoryId: 'free-courses',
    title: 'Fast.ai Practical Deep Learning',
    description:
      'Top-down PyTorch course for computer vision, NLP & neural nets. Benefit: Train and deploy working AI models from Lesson 1.',
    url: 'https://course.fast.ai',
    domain: 'course.fast.ai',
    tag: 'AI & Data',
  },
  {
    id: 'c22',
    categoryId: 'free-courses',
    title: 'DeepLearning.AI Short Courses',
    description:
      'Free hands-on courses on RAG, LangChain, AI Agents & prompt engineering. Benefit: Learn directly from Andrew Ng and OpenAI/Anthropic engineers.',
    url: 'https://www.deeplearning.ai/short-courses/',
    domain: 'deeplearning.ai',
    tag: 'AI & Data',
  },
  {
    id: 'c23',
    categoryId: 'free-courses',
    title: 'Hugging Face NLP & Agents Course',
    description:
      'Free open-source courses on Transformers, fine-tuning & AI agents. Benefit: Build and host live AI demos on Hugging Face Spaces.',
    url: 'https://huggingface.co/learn',
    domain: 'huggingface.co',
    tag: 'AI & Data',
  },
  {
    id: 'c24',
    categoryId: 'free-courses',
    title: 'Kaggle Learn Micro-Courses',
    description:
      'Bite-sized Python, Pandas, Machine Learning & SQL coding notebooks. Benefit: Practice on real datasets with zero local environment setup.',
    url: 'https://www.kaggle.com/learn',
    domain: 'kaggle.com',
    tag: 'AI & Data',
  },
  {
    id: 'c25',
    categoryId: 'free-courses',
    title: 'Google Machine Learning Crash Course',
    description:
      'Interactive ML visualizations, TensorFlow labs & real-world case studies. Benefit: Grasp gradient descent, embeddings, and overfitting visually.',
    url: 'https://developers.google.com/machine-learning/crash-course',
    domain: 'developers.google.com',
    tag: 'AI & Data',
  },

  // ==========================================
  // 6. CLOUD, LINUX & DEVOPS (5 Links)
  // ==========================================
  {
    id: 'c26',
    categoryId: 'free-courses',
    title: 'AWS Skill Builder Free Tier',
    description:
      '600+ free cloud computing, EC2, S3, Lambda & architecture courses. Benefit: Prepare for AWS Cloud Practitioner and deploy backend apps.',
    url: 'https://skillbuilder.aws',
    domain: 'skillbuilder.aws',
    tag: 'Cloud & DevOps',
  },
  {
    id: 'c27',
    categoryId: 'free-courses',
    title: 'Google Cloud Skills Boost',
    description:
      'Hands-on cloud, Kubernetes, BigQuery & Vertex AI learning paths. Benefit: Earn shareable Google Cloud skill badges for your portfolio.',
    url: 'https://www.cloudskillsboost.google',
    domain: 'cloudskillsboost.google',
    tag: 'Cloud & DevOps',
  },
  {
    id: 'c28',
    categoryId: 'free-courses',
    title: 'Linux Foundation Free Courses',
    description:
      'Official Intro to Linux, Kubernetes, Git & Open Source training. Benefit: Build core system administration and container skills.',
    url: 'https://training.linuxfoundation.org/resources/?_sft_content_type=free-course',
    domain: 'linuxfoundation.org',
    tag: 'Cloud & DevOps',
  },
  {
    id: 'c29',
    categoryId: 'free-courses',
    title: 'Docker Official Getting Started',
    description:
      'Interactive container, Dockerfile & Docker Compose hands-on guide. Benefit: Package any Java, Python, or Node app cleanly for deployment.',
    url: 'https://docs.docker.com/get-started/',
    domain: 'docs.docker.com',
    tag: 'Cloud & DevOps',
  },
  {
    id: 'c30',
    categoryId: 'free-courses',
    title: 'KodeKloud Free DevOps Labs',
    description:
      'Browser-based Linux, Docker & Kubernetes interactive practice labs. Benefit: Practice real terminal commands safely without breaking your OS.',
    url: 'https://kodekloud.com/free-courses',
    domain: 'kodekloud.com',
    tag: 'Cloud & DevOps',
  },
];

export default function FreeCoursesCategoryScreen() {
  return (
    <CategoryVaultView
      title="Free Online Courses"
      subtitle="30 zero-cost university lectures, IIT courses, coding tracks, and AI & cloud programs."
      icon="school-outline"
      accentColor="#059669"
      accentBg="#ECFDF5"
      accentBorder="#A7F3D0"
      resources={FREE_COURSES_RESOURCES}
    />
  );
}