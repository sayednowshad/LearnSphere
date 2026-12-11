import React from 'react';
import { CategoryVaultView } from '../../components/CategoryVaultView';
import { PODCAST_RESOURCES } from '../../data/podcastsData';

export default function PodcastsCategoryScreen() {
  return (
    <CategoryVaultView
      title="Gen Z Podcasts"
      subtitle="35 verified YouTube channels & episodes across Money, Love, Health, Passion & Mindset."
      icon="headset-outline"
      accentColor="#E11D48"
      accentBg="#FFF1F2"
      accentBorder="#FECDD3"
      resources={PODCAST_RESOURCES}
    />
  );
}