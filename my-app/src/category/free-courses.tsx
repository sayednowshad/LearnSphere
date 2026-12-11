import React from 'react';
import { CategoryVaultView } from '../../components/CategoryVaultView';
import { ResourceItem } from '../../data/resourcesData';

const FREE_COURSES_RESOURCES: ResourceItem[] = [
  {
    id: 'c1',
    categoryId: 'free-courses',
    title: 'Harvard CS50x — Intro to Computer Science',
    description:
      'Harvard’s flagship self-paced CS course covering C, Python, SQL, HTML/CSS, JavaScript, and algorithmic thinking.',
    url: 'https://cs50.harvard.edu/x/',
    domain: 'cs50.harvard.edu',
    tag: 'CS Core',
  },
  {
    id: 'c2',
    categoryId: 'free-courses',
    title: 'freeCodeCamp Developer Curriculum',
    description:
      'Interactive browser-based certifications in Responsive Web Design, JavaScript, React, Python, and ML.',
    url: 'https://www.freecodecamp.org/learn',
    domain: 'freecodecamp.org',
    tag: 'Web & Python',
  },
  {
    id: 'c3',
    categoryId: 'free-courses',
    title: 'SWAYAM NPTEL Video Lectures',
    description:
      'Free engineering, computer science, and management courses taught by IIT and IISc professors.',
    url: 'https://nptel.ac.in',
    domain: 'nptel.ac.in',
    tag: 'IIT / IISc',
  },
  {
    id: 'c4',
    categoryId: 'free-courses',
    title: 'MIT OpenCourseWare (OCW)',
    description:
      'Free lecture notes, exams, and video lectures from thousands of undergraduate and graduate MIT courses.',
    url: 'https://ocw.mit.edu',
    domain: 'ocw.mit.edu',
    tag: 'University',
  },
  {
    id: 'c5',
    categoryId: 'free-courses',
    title: 'The Odin Project — Full Stack Track',
    description:
      'Project-first open-source curriculum teaching Git, JavaScript, Node.js, React, and relational databases.',
    url: 'https://www.theodinproject.com',
    domain: 'theodinproject.com',
    tag: 'Full Stack',
  },
  {
    id: 'c6',
    categoryId: 'free-courses',
    title: 'Fast.ai Practical Deep Learning',
    description:
      'Top-down practical course on training neural networks, computer vision, and modern AI models.',
    url: 'https://course.fast.ai',
    domain: 'course.fast.ai',
    tag: 'AI / ML',
  },
];

export default function FreeCoursesCategoryScreen() {
  return (
    <CategoryVaultView
      title="Free Online Courses"
      subtitle="Zero-cost university lectures, interactive coding tracks, and hands-on AI & full-stack programs."
      icon="school-outline"
      accentColor="#059669"
      accentBg="#ECFDF5"
      accentBorder="#A7F3D0"
      resources={FREE_COURSES_RESOURCES}
    />
  );
}