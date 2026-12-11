import React from 'react';
import { CategoryVaultView } from '../../components/CategoryVaultView';
import { ResourceItem } from '../../data/resourcesData';

const INTERNSHIPS_RESOURCES: ResourceItem[] = [
  {
    id: 'in1',
    categoryId: 'internships',
    title: 'Wellfound — Startup Jobs & Internships',
    description:
      'Apply directly to founders and engineering leads at high-growth startups with transparent salary and equity ranges.',
    url: 'https://wellfound.com/jobs',
    domain: 'wellfound.com',
    tag: 'Startups',
  },
  {
    id: 'in2',
    categoryId: 'internships',
    title: 'Google Summer of Code (GSoC)',
    description:
      'Global open-source mentorship program where university students contribute to real codebases over 12+ weeks.',
    url: 'https://summerofcode.withgoogle.com',
    domain: 'summerofcode.withgoogle.com',
    tag: 'Open Source',
  },
  {
    id: 'in3',
    categoryId: 'internships',
    title: 'YC Work at a Startup',
    description:
      'Single profile to apply for engineering internships and new-grad roles across Y Combinator startups.',
    url: 'https://www.workatastartup.com',
    domain: 'workatastartup.com',
    tag: 'YC Startups',
  },
  {
    id: 'in4',
    categoryId: 'internships',
    title: 'Outreachy — Open Source Internships',
    description:
      'Paid remote open-source and open-science internships supporting underrepresented groups in tech.',
    url: 'https://www.outreachy.org',
    domain: 'outreachy.org',
    tag: 'Remote',
  },
  {
    id: 'in5',
    categoryId: 'internships',
    title: 'Linux Foundation Mentorship (LFX)',
    description:
      'Work directly with maintainers on cloud-native, Kubernetes, kernel, and security open-source projects.',
    url: 'https://mentorship.lfx.linuxfoundation.org',
    domain: 'linuxfoundation.org',
    tag: 'Cloud & Systems',
  },
  {
    id: 'in6',
    categoryId: 'internships',
    title: 'Internshala — Student Internships',
    description:
      'Verified remote and in-office software, UI/UX, and data science internships for college students.',
    url: 'https://internshala.com/internships',
    domain: 'internshala.com',
    tag: 'College Roles',
  },
];

export default function InternshipsCategoryScreen() {
  return (
    <CategoryVaultView
      title="Internships & Roles"
      subtitle="Direct startup hiring boards, paid open-source fellowships, and off-campus student portals."
      icon="briefcase-outline"
      accentColor="#0D9488"
      accentBg="#F0FDFA"
      accentBorder="#99F6E4"
      resources={INTERNSHIPS_RESOURCES}
    />
  );
}