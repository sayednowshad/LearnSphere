import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FilterChips } from '../../components/FilterChips';
import { ResourceLinkCard } from '../../components/ResourceLinkCard';
import { SearchBar } from '../../components/SearchBar';
import { useSaved } from '../../context/SavedContext';
import { CATEGORIES } from '../../data/resourcesData';
import { Colors, Radii, Spacing } from '../../theme/tokens';

export default function CategoryDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { isLiked, toggleLike, likedIds } = useSaved();

  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const category = useMemo(
    () => CATEGORIES.find((cat) => cat.id === id),
    [id]
  );

  const availableTags = useMemo(() => {
    if (!category) return ['All'];
    const unique = Array.from(
      new Set(category.resources.map((item) => item.tag))
    );
    return ['All', ...unique];
  }, [category]);

  const filteredLinks = useMemo(() => {
    if (!category) return [];
    const q = searchQuery.trim().toLowerCase();

    return category.resources.filter((item) => {
      const matchesTag = selectedTag === 'All' || item.tag === selectedTag;
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.domain.toLowerCase().includes(q);
      return matchesTag && matchesSearch;
    });
  }, [category, selectedTag, searchQuery]);

  if (!category) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.notFoundBox}>
          <Text style={styles.notFoundTitle}>Collection not found</Text>
          <Pressable
            onPress={() => router.back()}
            style={styles.backFallbackBtn}
          >
            <Text style={styles.backFallbackText}>Go Back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Sticky Minimal Top Navigation Bar */}
      <View style={styles.topNav}>
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [
            styles.backButton,
            pressed && styles.backButtonPressed,
          ]}
        >
          <Ionicons name="arrow-back" size={18} color={Colors.textPrimary} />
          <Text style={styles.backText}>All Vaults</Text>
        </Pressable>

        <View style={styles.navRightBadge}>
          <Ionicons name="heart" size={13} color="#E11D48" />
          <Text style={styles.navRightText}>
            {likedIds.length} in Wishlist
          </Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Category Hero Header Card */}
        <View style={styles.heroCard}>
          <View style={styles.heroTopRow}>
            <View
              style={[
                styles.heroIconBox,
                {
                  backgroundColor: category.accentBg,
                  borderColor: category.accentBorder,
                },
              ]}
            >
              <Ionicons
                name={category.icon as keyof typeof Ionicons.glyphMap}
                size={24}
                color={category.accentColor}
              />
            </View>

            <View style={styles.directPill}>
              <Ionicons
                name="open-outline"
                size={12}
                color={Colors.textSecondary}
              />
              <Text style={styles.directPillText}>
                {category.resources.length} External Links
              </Text>
            </View>
          </View>

          <View style={styles.heroTextBlock}>
            <Text style={styles.heroTitle}>{category.title}</Text>
            <Text style={styles.heroSubtitle}>
              {category.subtitle} — tap ♥ to add to your Wishlist or Open ↗ to
              visit.
            </Text>
          </View>
        </View>

        {/* Search Inside Category */}
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder={`Search inside ${category.title}...`}
        />

        {/* Tag Filter Pills */}
        <FilterChips
          tags={availableTags}
          selectedTag={selectedTag}
          onSelectTag={setSelectedTag}
        />

        {/* Resource Link Cards */}
        <View style={styles.listHeader}>
          <Text style={styles.listHeaderTitle}>
            {selectedTag === 'All' ? 'Curated Links' : `${selectedTag} Links`}
          </Text>
          <Text style={styles.listHeaderCount}>
            {filteredLinks.length}{' '}
            {filteredLinks.length === 1 ? 'link' : 'links'}
          </Text>
        </View>

        {filteredLinks.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>No links match this filter</Text>
            <Text style={styles.emptySubtitle}>
              Reset the tag chip or clear your search query.
            </Text>
          </View>
        ) : (
          <View style={styles.cardsStack}>
            {filteredLinks.map((item) => (
              <ResourceLinkCard
                key={item.id}
                item={item}
                isLiked={isLiked(item.id)}
                onToggleLike={toggleLike}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  topNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    backgroundColor: Colors.background,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    gap: 6,
  },
  backButtonPressed: {
    backgroundColor: Colors.surfaceMuted,
  },
  backText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  navRightBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF1F2',
    borderWidth: 1,
    borderColor: '#FECDD3',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    gap: 5,
  },
  navRightText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#E11D48',
  },
  scrollContent: {
    padding: Spacing.xl,
    paddingBottom: 48,
    gap: Spacing.md,
  },
  heroCard: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radii.xl,
    padding: Spacing.xl,
    gap: 14,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heroIconBox: {
    width: 48,
    height: 48,
    borderRadius: Radii.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  directPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceMuted,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    gap: 5,
  },
  directPillText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  heroTextBlock: {
    gap: 4,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  heroSubtitle: {
    fontSize: 13,
    lineHeight: 19,
    color: Colors.textSecondary,
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  listHeaderTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  listHeaderCount: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textMuted,
  },
  cardsStack: {
    gap: Spacing.md,
  },
  emptyBox: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radii.lg,
    padding: Spacing.xxl,
    alignItems: 'center',
    gap: 6,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  emptySubtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  notFoundBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  notFoundTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  backFallbackBtn: {
    backgroundColor: Colors.obsidian,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: Radii.pill,
  },
  backFallbackText: {
    color: Colors.textInverse,
    fontWeight: '700',
    fontSize: 13,
  },
});