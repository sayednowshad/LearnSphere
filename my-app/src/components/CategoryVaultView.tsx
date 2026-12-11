import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSaved } from '../context/SavedContext';
import { ResourceItem } from '../data/resourcesData';
import { Colors, Radii, Spacing } from '../theme/tokens';
import { FilterChips } from './FilterChips';
import { ResourceDetailModal } from './ResourceDetailModal';

interface CategoryVaultViewProps {
  title: string;
  subtitle: string;
  icon: string;
  accentColor: string;
  accentBg: string;
  accentBorder: string;
  resources: ResourceItem[];
}

export function CategoryVaultView({
  title,
  subtitle,
  icon,
  accentColor,
  accentBg,
  accentBorder,
  resources,
}: CategoryVaultViewProps) {
  const router = useRouter();
  const { isLiked, toggleLike, likedIds } = useSaved();

  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedItem, setSelectedItem] = useState<ResourceItem | null>(null);

  const availableTags = useMemo(() => {
    const unique = Array.from(new Set(resources.map((item) => item.tag)));
    return ['All', ...unique];
  }, [resources]);

  const filteredLinks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return resources.filter((item) => {
      const matchesTag = selectedTag === 'All' || item.tag === selectedTag;
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.domain.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q);
      return matchesTag && matchesSearch;
    });
  }, [resources, selectedTag, searchQuery]);

  const handleOpenWishlist = () => {
    router.replace({ pathname: '/', params: { tab: 'liked' } });
  };

  return (
    <LinearGradient
      colors={['#FFE4E6', '#FFEDD5', '#FFFFFF', '#FAFAFA']}
      locations={[0, 0.16, 0.45, 1]}
      style={styles.pageGradient}
    >
      <SafeAreaView style={styles.container} edges={['top']}>
        {/* Sticky Top Bar with Back Button + Global Top-Right Wishlist Button */}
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
          {/* Dedicated Category Hero Card */}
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
                  { backgroundColor: accentBg, borderColor: accentBorder },
                ]}
              >
                <Ionicons
                  name={icon as keyof typeof Ionicons.glyphMap}
                  size={24}
                  color={accentColor}
                />
              </View>
              <View style={styles.countChip}>
                <View style={styles.countDot} />
                <Text style={styles.countChipText}>
                  {resources.length} Verified Links
                </Text>
              </View>
            </View>

            <Text style={styles.heroTitle}>{title}</Text>
            <Text style={styles.heroSubtitle}>{subtitle}</Text>
          </LinearGradient>

          {/* Category Search Bar */}
          <View style={styles.searchWrapper}>
            <Ionicons name="search-outline" size={18} color="#EA580C" />
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder={`Search ${title}...`}
              placeholderTextColor={Colors.textMuted}
              style={styles.searchInput}
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="search"
            />
            {searchQuery.length > 0 ? (
              <Pressable onPress={() => setSearchQuery('')} hitSlop={8}>
                <Ionicons
                  name="close-circle"
                  size={18}
                  color={Colors.textMuted}
                />
              </Pressable>
            ) : (
              <View style={styles.directBadge}>
                <Text style={styles.directBadgeText}>DIRECT</Text>
              </View>
            )}
          </View>

          {/* Tag Filter Chips */}
          <FilterChips
            tags={availableTags}
            selectedTag={selectedTag}
            onSelectTag={setSelectedTag}
          />

          {/* Resource Cards */}
          {filteredLinks.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyTitle}>No matching resources</Text>
              <Text style={styles.emptySubtitle}>
                Try clearing your search or selecting "All".
              </Text>
            </View>
          ) : (
            <View style={styles.cardsStack}>
              {filteredLinks.map((item) => {
                const liked = isLiked(item.id);
                return (
                  <Pressable
                    key={item.id}
                    onPress={() => setSelectedItem(item)}
                    style={({ pressed }) => [
                      styles.resourceCardOuter,
                      pressed && styles.pressedScale,
                    ]}
                  >
                    <LinearGradient
                      colors={['#FFFFFF', '#FFFDFB', '#FFF5F7']}
                      locations={[0, 0.65, 1]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.resourceCard}
                    >
                      <View style={styles.cardTopRow}>
                        <View style={styles.cardTitleBlock}>
                          <Text style={styles.cardTitle}>{item.title}</Text>
                          <Text style={styles.cardDesc} numberOfLines={2}>
                            {item.description}
                          </Text>
                        </View>

                        <Pressable
                          onPress={() => toggleLike(item.id)}
                          hitSlop={10}
                          style={[
                            styles.heartBtn,
                            liked && styles.heartBtnActive,
                          ]}
                        >
                          <Ionicons
                            name={liked ? 'heart' : 'heart-outline'}
                            size={17}
                            color={liked ? '#E11D48' : '#9D174D'}
                          />
                        </Pressable>
                      </View>

                      <View style={styles.cardBottomRow}>
                        <View style={styles.metaRow}>
                          <View style={styles.domainPill}>
                            <Ionicons
                              name="globe-outline"
                              size={12}
                              color="#EA580C"
                            />
                            <Text style={styles.domainText} numberOfLines={1}>
                              {item.domain}
                            </Text>
                          </View>
                          <View style={styles.tagPill}>
                            <Text style={styles.tagText}>{item.tag}</Text>
                          </View>
                        </View>

                        <Pressable
                          onPress={() => Linking.openURL(item.url)}
                          style={styles.openBtnWrap}
                        >
                          <LinearGradient
                            colors={['#F97316', '#EC4899']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.openBtn}
                          >
                            <Text style={styles.openBtnText}>Open</Text>
                            <Ionicons
                              name="arrow-up-outline"
                              size={12}
                              color="#FFFFFF"
                              style={styles.diagonalArrow}
                            />
                          </LinearGradient>
                        </Pressable>
                      </View>
                    </LinearGradient>
                  </Pressable>
                );
              })}
            </View>
          )}
        </ScrollView>

        <ResourceDetailModal
          item={selectedItem}
          visible={selectedItem !== null}
          isLiked={selectedItem ? isLiked(selectedItem.id) : false}
          onClose={() => setSelectedItem(null)}
          onToggleLike={toggleLike}
        />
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
    transform: [{ scale: 0.98 }],
    opacity: 0.94,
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
    gap: 10,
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
  countChip: {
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
  countDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#F97316',
  },
  countChipText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#9A3412',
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
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FED7AA',
    borderRadius: Radii.lg,
    paddingHorizontal: Spacing.md,
    height: 46,
    gap: 10,
    shadowColor: '#F97316',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: Colors.textPrimary,
    paddingVertical: 0,
  },
  directBadge: {
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FED7AA',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
  },
  directBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#EA580C',
    letterSpacing: 0.4,
  },
  cardsStack: {
    gap: Spacing.md,
  },
  resourceCardOuter: {
    borderRadius: Radii.xl,
    shadowColor: '#EC4899',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  resourceCard: {
    borderWidth: 1,
    borderColor: '#FCE7F3',
    borderRadius: Radii.xl,
    padding: Spacing.lg,
    gap: 12,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 10,
  },
  cardTitleBlock: {
    flex: 1,
    gap: 4,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
    letterSpacing: -0.2,
  },
  cardDesc: {
    fontSize: 13,
    lineHeight: 18,
    color: Colors.textSecondary,
  },
  heartBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#FFF5F7',
    borderWidth: 1,
    borderColor: '#FBCFE8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartBtnActive: {
    backgroundColor: '#FFE4E6',
    borderColor: '#FDA4AF',
  },
  cardBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexShrink: 1,
  },
  domainPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FED7AA',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radii.sm,
    gap: 4,
    flexShrink: 1,
  },
  domainText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#9A3412',
  },
  tagPill: {
    backgroundColor: '#FDF2F8',
    borderWidth: 1,
    borderColor: '#FBCFE8',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radii.sm,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#BE185D',
  },
  openBtnWrap: {
    flexShrink: 0,
    borderRadius: Radii.pill,
    overflow: 'hidden',
  },
  openBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    gap: 3,
  },
  openBtnText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  diagonalArrow: {
    transform: [{ rotate: '45deg' }],
  },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FBCFE8',
    borderRadius: Radii.xl,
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
});