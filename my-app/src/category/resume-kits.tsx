import React from 'react';
import { CategoryVaultView } from '../../components/CategoryVaultView';
import { ResourceItem } from '../../data/resourcesData';

const RESUME_KITS_RESOURCES: ResourceItem[] = [
  {
    id: 'rs1',
    categoryId: 'resume-kits',
    title: 'Jake’s Resume — Overleaf LaTeX Template',
    description:
      'Clean single-page ATS-friendly engineering resume template built for crisp project and internship bullet points.',
    url: 'https://www.overleaf.com/latex/templates/jakes-resume/syzfjbzwjncs',
    domain: 'overleaf.com',
    tag: 'LaTeX Template',
  },
  {
    id: 'rs2',
    categoryId: 'resume-kits',
    title: 'GitHub Profile README Generator',
    description:
      'Interactive builder to generate a structured developer GitHub profile with tech badges and live stats.',
    url: 'https://rahuldkjain.github.io/gh-profile-readme-generator',
    domain: 'github.io',
    tag: 'GitHub Profile',
  },
  {
    id: 'rs3',
    categoryId: 'resume-kits',
    title: 'Reactive Resume — Open Source Builder',
    description:
      'Free privacy-first resume builder with real-time preview, custom themes, and instant PDF export.',
    url: 'https://rxresu.me',
    domain: 'rxresu.me',
    tag: 'Resume Builder',
  },
  {
    id: 'rs4',
    categoryId: 'resume-kits',
    title: 'Harvard Career Services Resume Guide',
    description:
      'Action-verb lists, bullet-point formulas, and real student resume samples from Harvard’s career office.',
    url: 'https://careerservices.fas.harvard.edu/resources/bullet-point-writing-guide',
    domain: 'harvard.edu',
    tag: 'Writing Guide',
  },
  {
    id: 'rs5',
    categoryId: 'resume-kits',
    title: 'Read.cv — Minimalist Portfolio Profile',
    description:
      'Clean, distraction-free web portfolio to showcase projects, hackathon wins, and shipping history.',
    url: 'https://read.cv',
    domain: 'read.cv',
    tag: 'Portfolio',
  },
];

export default function ResumeKitsCategoryScreen() {
  return (
    <CategoryVaultView
      title="Resume & Portfolio"
      subtitle="ATS-friendly LaTeX templates, action-verb guides, and GitHub profile builders."
      icon="document-text-outline"
      accentColor="#9333EA"
      accentBg="#FAF5FF"
      accentBorder="#E9D5FF"
      resources={RESUME_KITS_RESOURCES}
    />
  );
}