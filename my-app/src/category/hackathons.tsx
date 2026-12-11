import React from 'react';
import { CategoryVaultView } from '../../components/CategoryVaultView';
import { ResourceItem } from '../../data/resourcesData';

const HACKATHON_RESOURCES: ResourceItem[] = [
  {
    id: 'h1',
    categoryId: 'hackathons',
    title: 'Devfolio Hackathons',
    description:
      'Discover high-signal student & builder hackathons across India and globally with instant team registration.',
    url: 'https://devfolio.co/hackathons',
    domain: 'devfolio.co',
    tag: 'India & Global',
  },
  {
    id: 'h2',
    categoryId: 'hackathons',
    title: 'Unstop Competitions & Sprints',
    description:
      'National collegiate hackathons, corporate innovation challenges, and hiring sprints with cash prizes.',
    url: 'https://unstop.com/hackathons',
    domain: 'unstop.com',
    tag: 'National',
  },
  {
    id: 'h3',
    categoryId: 'hackathons',
    title: 'Major League Hacking (MLH)',
    description:
      'Official global student hackathon season calendar, weekend buildathons, and MLH Fellowship tracks.',
    url: 'https://mlh.io/seasons/2026/events',
    domain: 'mlh.io',
    tag: 'Global',
  },
  {
    id: 'h4',
    categoryId: 'hackathons',
    title: 'Devpost Online Buildathons',
    description:
      'Virtual AI, cloud, and full-stack hackathons hosted by major tech companies with global leaderboards.',
    url: 'https://devpost.com/hackathons',
    domain: 'devpost.com',
    tag: 'Online',
  },
  {
    id: 'h5',
    categoryId: 'hackathons',
    title: 'ETHGlobal — Web3 & AI Hackathons',
    description:
      'Weekend developer sprints with travel grants, sponsor bounties, and live mentorship.',
    url: 'https://ethglobal.com/events',
    domain: 'ethglobal.com',
    tag: 'Web3 & Bounties',
  },
  {
    id: 'h6',
    categoryId: 'hackathons',
    title: 'Kaggle AI & Data Competitions',
    description:
      'Competitive machine learning challenges, real-world datasets, and prize-backed benchmarks.',
    url: 'https://www.kaggle.com/competitions',
    domain: 'kaggle.com',
    tag: 'AI / ML',
  },
  {
    id: 'h7',
    categoryId: 'hackathons',
    title: 'Smart India Hackathon (SIH)',
    description:
      'India’s largest nationwide student innovation hackathon solving real government and industry problem statements.',
    url: 'https://www.sih.gov.in',
    domain: 'sih.gov.in',
    tag: 'National',
  },
  {
    id: 'h8',
    categoryId: 'hackathons',
    title: 'Hack2skill Innovation Challenges',
    description:
      'Pan-India developer hackathons, GenAI buildathons, and startup incubation sprints.',
    url: 'https://hack2skill.com',
    domain: 'hack2skill.com',
    tag: 'National',
  },
  {
    id: 'h9',
    categoryId: 'hackathons',
    title: 'HackerEarth Challenges & Hackathons',
    description:
      'Enterprise hiring hackathons, algorithmic sprints, and themed developer build challenges.',
    url: 'https://www.hackerearth.com/challenges/hackathon/',
    domain: 'hackerearth.com',
    tag: 'Hiring & Sprints',
  },
  {
    id: 'h10',
    categoryId: 'hackathons',
    title: 'Lablab.ai — AI & LLM Hackathons',
    description:
      'Fast-paced global AI buildathons focused on generative models, agents, and multimodal apps.',
    url: 'https://lablab.ai/event',
    domain: 'lablab.ai',
    tag: 'AI / ML',
  },
  {
    id: 'h11',
    categoryId: 'hackathons',
    title: 'DoraHacks — Global BUIDL Hub',
    description:
      'Global hackathon organizer and quadratic-funding grant platform for AI, Web3, and open-source builders.',
    url: 'https://dorahacks.io/hackathon',
    domain: 'dorahacks.io',
    tag: 'Web3 & Bounties',
  },
  {
    id: 'h12',
    categoryId: 'hackathons',
    title: 'AngelHack Global Series',
    description:
      'International city-based and virtual hackathons connecting student builders with startup accelerators.',
    url: 'https://angelhack.com',
    domain: 'angelhack.com',
    tag: 'Global',
  },
  {
    id: 'h13',
    categoryId: 'hackathons',
    title: 'Topcoder Marathon & Dev Challenges',
    description:
      'Competitive programming marathons, UI/UX design sprints, and paid software engineering challenges.',
    url: 'https://www.topcoder.com/challenges',
    domain: 'topcoder.com',
    tag: 'Hiring & Sprints',
  },
  {
    id: 'h14',
    categoryId: 'hackathons',
    title: 'Taikai — Web3 & Open Innovation',
    description:
      'Online developer hackathons and hiring challenges with milestone-based prize pools.',
    url: 'https://taikai.network/hackathons',
    domain: 'taikai.network',
    tag: 'Online',
  },
  {
    id: 'h15',
    categoryId: 'hackathons',
    title: 'DrivenData — Social Impact AI',
    description:
      'Data science and machine learning competitions tackling healthcare, climate, and public-good datasets.',
    url: 'https://www.drivendata.org/competitions/',
    domain: 'drivendata.org',
    tag: 'AI / ML',
  },
  {
    id: 'h16',
    categoryId: 'hackathons',
    title: 'Zindi — Applied AI Competitions',
    description:
      'Competitive machine learning challenges solving real-world engineering and environmental problems.',
    url: 'https://zindi.africa/competitions',
    domain: 'zindi.africa',
    tag: 'AI / ML',
  },
  {
    id: 'h17',
    categoryId: 'hackathons',
    title: 'Encode Club — AI & Blockchain Sprints',
    description:
      'University-focused developer bootcamps, 4-week buildathons, and sponsor-backed hackathons.',
    url: 'https://www.encode.club/hackathons',
    domain: 'encode.club',
    tag: 'Web3 & Bounties',
  },
  {
    id: 'h18',
    categoryId: 'hackathons',
    title: 'Superteam Earn — Bounties & Sprints',
    description:
      'Instant crypto-native developer bounties, weekend buildathons, and grants for student builders.',
    url: 'https://earn.superteam.fun',
    domain: 'earn.superteam.fun',
    tag: 'Web3 & Bounties',
  },
  {
    id: 'h19',
    categoryId: 'hackathons',
    title: 'GeeksforGeeks Hackathons & Contests',
    description:
      'Campus coding challenges, national hiring contests, and weekend DSA & development sprints.',
    url: 'https://www.geeksforgeeks.org/events',
    domain: 'geeksforgeeks.org',
    tag: 'Hiring & Sprints',
  },
  {
    id: 'h20',
    categoryId: 'hackathons',
    title: 'Codeforces Competitive Rounds',
    description:
      'Frequent global algorithmic programming contests to sharpen speed and problem-solving under pressure.',
    url: 'https://codeforces.com/contests',
    domain: 'codeforces.com',
    tag: 'Global',
  },
  {
    id: 'h21',
    categoryId: 'hackathons',
    title: 'CodeChef Starters & Contests',
    description:
      'Weekly rated competitive programming sprints and college-level algorithmic challenges.',
    url: 'https://www.codechef.com/contests',
    domain: 'codechef.com',
    tag: 'National',
  },
  {
    id: 'h22',
    categoryId: 'hackathons',
    title: 'LeetCode Weekly & Biweekly Contests',
    description:
      '90-minute global algorithm sprints benchmarking your interview readiness against thousands of engineers.',
    url: 'https://leetcode.com/contest/',
    domain: 'leetcode.com',
    tag: 'Hiring & Sprints',
  },
  {
    id: 'h23',
    categoryId: 'hackathons',
    title: 'AtCoder — Japanese Algo Contests',
    description:
      'High-quality weekly algorithmic contests known for clean problem statements and strong math/DP tasks.',
    url: 'https://atcoder.jp/contests/',
    domain: 'atcoder.jp',
    tag: 'Global',
  },
  {
    id: 'h24',
    categoryId: 'hackathons',
    title: 'NASA International Space Apps Challenge',
    description:
      'Annual global 48-hour hackathon using NASA open data to build Earth and space solutions.',
    url: 'https://www.spaceappschallenge.org',
    domain: 'spaceappschallenge.org',
    tag: 'Global',
  },
  {
    id: 'h25',
    categoryId: 'hackathons',
    title: 'Hacktoberfest — Open Source Sprint',
    description:
      'Month-long global open-source contribution festival rewarding pull requests across GitHub and GitLab.',
    url: 'https://hacktoberfest.com',
    domain: 'hacktoberfest.com',
    tag: 'Open Source',
  },
  {
    id: 'h26',
    categoryId: 'hackathons',
    title: 'GirlScript Summer of Code (GSSoC)',
    description:
      '3-month open-source coding program connecting student contributors with project mentors.',
    url: 'https://gssoc.girlscript.tech',
    domain: 'gssoc.girlscript.tech',
    tag: 'Open Source',
  },
  {
    id: 'h27',
    categoryId: 'hackathons',
    title: 'AIcrowd — Machine Learning Benchmarks',
    description:
      'Open-science AI competitions spanning reinforcement learning, computer vision, and robotics.',
    url: 'https://www.aicrowd.com/challenges',
    domain: 'aicrowd.com',
    tag: 'AI / ML',
  },
  {
    id: 'h28',
    categoryId: 'hackathons',
    title: 'Luma Tech & Builder Meetups',
    description:
      'Local and virtual weekend AI buildathons, demo days, and startup hack nights in major tech hubs.',
    url: 'https://lu.ma/tech',
    domain: 'lu.ma',
    tag: 'India & Global',
  },
];

export default function HackathonsCategoryScreen() {
  return (
    <CategoryVaultView
      title="Hackathons"
      subtitle="Live student buildathons, national coding sprints, and global online competitions."
      icon="trophy-outline"
      accentColor="#0284C7"
      accentBg="#F0F9FF"
      accentBorder="#BAE6FD"
      resources={HACKATHON_RESOURCES}
    />
  );
}