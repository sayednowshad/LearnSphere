import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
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
        item.domain.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q);
      return matchesTag && matchesSearch;
    });
  }, [category, selectedTag, searchQuery]);

  const handleOpenWishlist = () => {
    router.replace({ pathname: '/', params: { tab: 'liked' } });
  };

  if (!category) {
    return (
      <LinearGradient
        colors={['#FFE4E6', '#FFEDD5', '#FFFFFF', '#FAFAFA']}
        locations={[0, 0.16, 0.45, 1]}
        style={styles.pageGradient}
      >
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
      </LinearGradient>
    );
  }

  return (
    <LinearGradient
      colors={['#FFE4E6', '#FFEDD5', '#FFFFFF', '#FAFAFA']}
      locations={[0, 0.16, 0.45, 1]}
      style={styles.pageGradient}
    >
      <SafeAreaView style={styles.container} edges={['top']}>
        {/* Sticky Top Navigation Bar with Global Top-Right Wishlist Button */}
        <View style={styles.topNav}>
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => [
              styles.backButton,
              pressed && styles.pressedScale,
            ]}
          >
            <Ionicons name="arrow-back" size={16} color="#DB2777" />
            <Text style={styles.backText}>All Vaults</Text>
          </Pressable>

          <Pressable
            onPress={handleOpenWishlist}
            style={({ pressed }) => [
              styles.wishlistBtn,
              pressed && styles.pressedScale,
            ]}
          >
            <Ionicons name="heart" size={14} color="#E11D48" />
            <Text style={styles.wishlistBtnText}>Wishlist</Text>
            <LinearGradient
              colors={['#F97316', '#EC4899']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.wishlistBadge}
            >
              <Text style={styles.wishlistBadgeText}>
                {likedIds.length.toString().padStart(2, '0')}
              </Text>
            </LinearGradient>
          </Pressable>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Category Hero Header Card with Soft Pink & White Gradient */}
          <LinearGradient
            colors={['#FFFFFF', '#FFF5F7', '#FCE7F3']}
            locations={[0, 0.55, 1]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroCard}
          >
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
                <View style={styles.directDot} />
                <Text style={styles.directPillText}>
                  {category.resources.length} Verified Links
                </Text>
              </View>
            </View>

            <View style={styles.heroTextBlock}>
              <Text style={styles.heroTitle}>{category.title}</Text>
              <Text style={styles.heroSubtitle}>
                {category.subtitle} — tap ♥ to save to Wishlist or Open ↗ to
                visit.
              </Text>
            </View>
          </LinearGradient>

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
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  pageGradient: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  pressedScale: {
    transform: [{ scale: 0.975 }],
    opacity: 0.93,
  },
  topNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(251, 207, 232, 0.7)',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FBCFE8',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    gap: 6,
    shadowColor: '#EC4899',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  backText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  wishlistBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FECDD3',
    paddingLeft: 11,
    paddingRight: 6,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    gap: 6,
    shadowColor: '#EC4899',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  wishlistBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  wishlistBadge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: Radii.pill,
  },
  wishlistBadgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  scrollContent: {
    padding: Spacing.xl,
    paddingBottom: 115,
    gap: Spacing.md,
  },
  heroCard: {
    borderWidth: 1,
    borderColor: '#FBCFE8',
    borderRadius: Radii.xl,
    padding: Spacing.xl,
    gap: 14,
    shadowColor: '#DB2777',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 3,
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
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FED7AA',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    gap: 6,
  },
  directDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#F97316',
  },
  directPillText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#9A3412',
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
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  listHeaderCount: {
    fontSize: 12,
    fontWeight: '700',
    color: '#DB2777',
  },
  cardsStack: {
    gap: Spacing.md,
  },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FBCFE8',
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
    backgroundColor: '#DB2777',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: Radii.pill,
  },
  backFallbackText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },
});