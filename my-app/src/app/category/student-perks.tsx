import React from 'react';
import { CategoryVaultView } from '../../components/CategoryVaultView';
import { ResourceItem } from '../../data/resourcesData';

const STUDENT_PERKS_RESOURCES: ResourceItem[] = [
  {
    id: 'sp1',
    categoryId: 'student-perks',
    title: 'GitHub Student Developer Pack',
    description:
      'Unlock free GitHub Pro, Copilot access, cloud credits, free domains, and pro dev tools using your college ID.',
    url: 'https://education.github.com/pack',
    domain: 'education.github.com',
    tag: 'Must Have',
  },
  {
    id: 'sp2',
    categoryId: 'student-perks',
    title: 'JetBrains Free Student License',
    description:
      'Free educational access to IntelliJ IDEA Ultimate, PyCharm Pro, WebStorm, and DataGrip while enrolled.',
    url: 'https://www.jetbrains.com/community/education/#students',
    domain: 'jetbrains.com',
    tag: 'IDEs',
  },
  {
    id: 'sp3',
    categoryId: 'student-perks',
    title: 'Figma for Education',
    description:
      'Free Professional plan for UI/UX wireframing, design systems, and collaborative FigJam boards.',
    url: 'https://www.figma.com/education',
    domain: 'figma.com',
    tag: 'Design',
  },
  {
    id: 'sp4',
    categoryId: 'student-perks',
    title: 'Microsoft Azure for Students',
    description:
      'Free cloud starter credits and developer services without needing a credit card—verified with school email.',
    url: 'https://azure.microsoft.com/en-us/free/students',
    domain: 'azure.microsoft.com',
    tag: 'Cloud Credits',
  },
  {
    id: 'sp5',
    categoryId: 'student-perks',
    title: 'Notion Plus for Education',
    description:
      'Free Plus plan upgrades for students and campus clubs with expanded file uploads and version history.',
    url: 'https://www.notion.com/product/notion-for-education',
    domain: 'notion.com',
    tag: 'Productivity',
  },
];

export default function StudentPerksCategoryScreen() {
  return (
    <CategoryVaultView
      title="Free Student Perks"
      subtitle="Verified software licenses, cloud credits, and pro developer packs unlocked with your student ID."
      icon="gift-outline"
      accentColor="#DB2777"
      accentBg="#FDF2F8"
      accentBorder="#FBCFE8"
      resources={STUDENT_PERKS_RESOURCES}
    />
  );
}