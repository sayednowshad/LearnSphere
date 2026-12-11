import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Href, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Linking,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DockTab } from '../components/FloatingDock';
import { ResourceLinkCard } from '../components/ResourceLinkCard';
import { useSaved } from '../context/SavedContext';
import {
  ALL_RESOURCES,
  CATEGORIES,
  CategoryItem,
} from '../data/resourcesData';
import { Colors, Radii, Spacing } from '../theme/tokens';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SLIDE_WIDTH = SCREEN_WIDTH - Spacing.xl * 2;
const SLIDE_GAP = 12;
const SNAP_INTERVAL = SLIDE_WIDTH + SLIDE_GAP;

const CATEGORY_ROUTES: Record<string, Href> = {
  books: '/category/books',
  hackathons: '/category/hackathons',
  'github-repos': '/category/github-repos',
  'free-courses': '/category/free-courses',
  'productivity-apps': '/category/productivity-apps',
  roadmaps: '/category/roadmaps',
  communication: '/category/communication',
  'ai-tools': '/category/ai-tools',
  internships: '/category/internships',
  'resume-kits': '/category/resume-kits',
  'student-perks': '/category/student-perks',
};

interface SpotlightSlide {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  domain: string;
  ctaLabel: string;
  gradient: [string, string, string];
  badgeBg: string;
  badgeBorder: string;
  badgeText: string;
  ctaBg: string;
  icon: keyof typeof Ionicons.glyphMap;
  route?: Href;
  externalUrl?: string;
}

const SPOTLIGHT_SLIDES: SpotlightSlide[] = [
  {
    id: 'feat-roadmaps',
    badge: 'FEATURED VAULT',
    title: 'roadmap.sh — Developer Tracks',
    subtitle: 'Interactive visual paths for DSA, AI & Full-Stack engineering.',
    domain: 'roadmap.sh • github.com',
    ctaLabel: 'Launch',
    gradient: ['#FDBA74', '#F472B6', '#FFFFFF'],
    badgeBg: 'rgba(255, 255, 255, 0.88)',
    badgeBorder: '#F9A8D4',
    badgeText: '#BE185D',
    ctaBg: '#DB2777',
    icon: 'sparkles',
    externalUrl: 'https://roadmap.sh',
  },
  {
    id: 'feat-books',
    badge: 'BOOK VAULT',
    title: 'Self-Improvement Books',
    subtitle:
      'Atomic Habits, Naval Almanack & 1,300+ crisp non-fiction summaries.',
    domain: 'jamesclear.com • sive.rs',
    ctaLabel: 'Open Books',
    gradient: ['#FB923C', '#FB7185', '#FFF5F7'],
    badgeBg: 'rgba(255, 255, 255, 0.88)',
    badgeBorder: '#FED7AA',
    badgeText: '#C2410C',
    ctaBg: '#E11D48',
    icon: 'book',
    route: '/category/books',
  },
  {
    id: 'feat-communication',
    badge: 'COMMUNICATION VAULT',
    title: 'Communication & Fluency Prep',
    subtitle:
      'Toastmasters clubs, YouGlish pronunciation & live peer mock interviews.',
    domain: 'youglish.com • pramp.com',
    ctaLabel: 'Practice Now',
    gradient: ['#F472B6', '#FDBA74', '#FFFFFF'],
    badgeBg: 'rgba(255, 255, 255, 0.88)',
    badgeBorder: '#FBCFE8',
    badgeText: '#BE185D',
    ctaBg: '#EA580C',
    icon: 'mic',
    route: '/category/communication',
  },
];

const QUICK_LAUNCH_PICKS = [
  {
    id: 'ql1',
    title: 'GitHub Student Pack',
    domain: 'education.github.com',
    icon: 'gift-outline' as const,
    color: '#DB2777',
    bg: '#FCE7F3',
    url: 'https://education.github.com/pack',
  },
  {
    id: 'ql2',
    title: 'Striver A2Z DSA',
    domain: 'takeuforward.org',
    icon: 'code-slash-outline' as const,
    color: '#EA580C',
    bg: '#FFEDD5',
    url: 'https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet',
  },
  {
    id: 'ql3',
    title: 'Google NotebookLM',
    domain: 'notebooklm.google.com',
    icon: 'sparkles-outline' as const,
    color: '#E11D48',
    bg: '#FFE4E6',
    url: 'https://notebooklm.google.com',
  },
  {
    id: 'ql4',
    title: 'Devfolio Hackathons',
    domain: 'devfolio.co',
    icon: 'trophy-outline' as const,
    color: '#F97316',
    bg: '#FFF7ED',
    url: 'https://devfolio.co/hackathons',
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ tab?: DockTab }>();
  const { likedIds, toggleLike, isLiked } = useSaved();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<DockTab>('home');

  // Auto-scrolling carousel state
  const flatListRef = useRef<FlatList<SpotlightSlide>>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const safeCategories = CATEGORIES ?? [];
  const safeAllResources = ALL_RESOURCES ?? [];

  // Sync with global FloatingDock & top-right Wishlist navigation params
  useEffect(() => {
    if (params.tab && ['home', 'liked', 'perks'].includes(params.tab)) {
      setSearchQuery('');
      setActiveTab(params.tab);
    }
  }, [params.tab]);

  useEffect(() => {
    if (isPaused || activeTab !== 'home' || searchQuery.trim().length > 0) {
      return;
    }
    const timer = setInterval(() => {
      const nextIndex = (activeSlide + 1) % SPOTLIGHT_SLIDES.length;
      flatListRef.current?.scrollToOffset({
        offset: nextIndex * SNAP_INTERVAL,
        animated: true,
      });
      setActiveSlide(nextIndex);
    }, 4000);

    return () => clearInterval(timer);
  }, [activeSlide, isPaused, activeTab, searchQuery]);

  const handleMomentumEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = e.nativeEvent.contentOffset.x;
    const newIndex = Math.round(offsetX / SNAP_INTERVAL);
    if (newIndex >= 0 && newIndex < SPOTLIGHT_SLIDES.length) {
      setActiveSlide(newIndex);
    }
    setIsPaused(false);
  };

  const matchedCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return safeCategories;
    return safeCategories.filter(
      (cat) =>
        cat.title.toLowerCase().includes(q) ||
        cat.subtitle.toLowerCase().includes(q) ||
        cat.resources.some(
          (r) =>
            r.title.toLowerCase().includes(q) ||
            r.tag.toLowerCase().includes(q)
        )
    );
  }, [searchQuery, safeCategories]);

  const categoryPairs = useMemo(() => {
    const pairs: CategoryItem[][] = [];
    for (let i = 0; i < matchedCategories.length; i += 2) {
      pairs.push(matchedCategories.slice(i, i + 2));
    }
    return pairs;
  }, [matchedCategories]);

  const likedResources = useMemo(
    () => safeAllResources.filter((item) => likedIds.includes(item.id)),
    [likedIds, safeAllResources]
  );

  const perkResources = useMemo(
    () =>
      safeCategories.find((cat) => cat.id === 'student-perks')?.resources ?? [],
    [safeCategories]
  );

  const handleOpenCategory = (category: CategoryItem) => {
    const route = CATEGORY_ROUTES[category.id];
    if (route) {
      router.push(route);
    }
  };

  const handlePressSlide = async (item: SpotlightSlide) => {
    if (item.route) {
      router.push(item.route);
    } else if (item.externalUrl) {
      await Linking.openURL(item.externalUrl);
    }
  };

  return (
    <LinearGradient
      colors={['#FFE4E6', '#FFEDD5', '#FFFFFF', '#FAFAFA']}
      locations={[0, 0.18, 0.48, 1]}
      style={styles.pageGradient}
    >
      <SafeAreaView style={styles.container} edges={['top']}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Top Brand Header with Pink-Orange Gradient Mark + Top-Right Wishlist */}
          <View style={styles.headerRow}>
            <View style={styles.brandGroup}>
              <View style={styles.brandTitleRow}>
                <LinearGradient
                  colors={['#F97316', '#EC4899']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.logoMark}
                >
                  <Ionicons name="layers" size={16} color="#FFFFFF" />
                </LinearGradient>
                <Text style={styles.brandTitle}>
                  VaultX<Text style={styles.brandAccent}>.</Text>
                </Text>
              </View>

              <View style={styles.livePill}>
                <View style={styles.liveDot} />
                <Text style={styles.livePillText}>
                  {safeCategories.length} Vaults • {safeAllResources.length}{' '}
                  Verified Links
                </Text>
              </View>
            </View>

            <Pressable
              onPress={() => {
                setSearchQuery('');
                setActiveTab('liked');
                router.setParams({ tab: 'liked' });
              }}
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

          {/* Editorial Product Headline */}
          <View style={styles.heroIntro}>
            <Text style={styles.heroHeadline}>
              Curated Student Hub.{'\n'}
              <Text style={styles.heroSubHeadline}>
                Zero noise. Direct official redirects.
              </Text>
            </Text>
          </View>

          {/* Crisp White Search Input with Soft Warm Border */}
          <View style={styles.searchWrapper}>
            <Ionicons name="search-outline" size={18} color="#EA580C" />
            <TextInput
              value={searchQuery}
              onChangeText={(text) => {
                setSearchQuery(text);
                if (activeTab !== 'home') {
                  setActiveTab('home');
                  router.setParams({ tab: 'home' });
                }
              }}
              placeholder="Search 60+ verified tools, DSA & perks..."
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

          {activeTab === 'liked' ? (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Saved Wishlist</Text>
                <View style={styles.warmCountBadge}>
                  <Text style={styles.warmCountText}>
                    {likedResources.length} Saved
                  </Text>
                </View>
              </View>

              {likedResources.length === 0 ? (
                <View style={styles.emptyBox}>
                  <Ionicons name="heart-outline" size={28} color="#FB7185" />
                  <Text style={styles.emptyTitle}>Your wishlist is empty</Text>
                  <Text style={styles.emptySubtitle}>
                    Open any Vault card below and tap ♥ on links you want
                    bookmarked here.
                  </Text>
                </View>
              ) : (
                <View style={styles.listStack}>
                  {likedResources.map((item) => (
                    <ResourceLinkCard
                      key={item.id}
                      item={item}
                      isLiked={true}
                      onToggleLike={toggleLike}
                    />
                  ))}
                </View>
              )}
            </View>
          ) : activeTab === 'perks' ? (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Free Student Perks</Text>
                <View style={styles.warmCountBadge}>
                  <Text style={styles.warmCountText}>College ID</Text>
                </View>
              </View>
              <View style={styles.listStack}>
                {perkResources.map((item) => (
                  <ResourceLinkCard
                    key={item.id}
                    item={item}
                    isLiked={isLiked(item.id)}
                    onToggleLike={toggleLike}
                  />
                ))}
              </View>
            </View>
          ) : (
            <>
              {searchQuery.trim().length === 0 && (
                <>
                  {/* 4s Auto-Scrolling Bright Pink, Orange & White Spotlight Carousel */}
                  <View style={styles.carouselWrapper}>
                    <FlatList
                      ref={flatListRef}
                      data={SPOTLIGHT_SLIDES}
                      keyExtractor={(item) => item.id}
                      horizontal
                      showsHorizontalScrollIndicator={false}
                      snapToInterval={SNAP_INTERVAL}
                      decelerationRate="fast"
                      disableIntervalMomentum
                      onScrollBeginDrag={() => setIsPaused(true)}
                      onMomentumScrollEnd={handleMomentumEnd}
                      ItemSeparatorComponent={() => (
                        <View style={{ width: SLIDE_GAP }} />
                      )}
                      renderItem={({ item }) => (
                        <Pressable
                          onPress={() => handlePressSlide(item)}
                          style={({ pressed }) => [
                            styles.slideOuter,
                            { width: SLIDE_WIDTH },
                            pressed && styles.pressedScale,
                          ]}
                        >
                          <LinearGradient
                            colors={item.gradient}
                            locations={[0, 0.48, 1]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.slideGradient}
                          >
                            <View style={styles.glassOrb} />

                            <View style={styles.slideTopRow}>
                              <View
                                style={[
                                  styles.slideBadge,
                                  {
                                    backgroundColor: item.badgeBg,
                                    borderColor: item.badgeBorder,
                                  },
                                ]}
                              >
                                <Ionicons
                                  name={item.icon}
                                  size={12}
                                  color={item.badgeText}
                                />
                                <Text
                                  style={[
                                    styles.slideBadgeText,
                                    { color: item.badgeText },
                                  ]}
                                >
                                  {item.badge}
                                </Text>
                              </View>
                              <Text style={styles.slideAutoLabel}>
                                AUTO • 4S
                              </Text>
                            </View>

                            <View style={styles.slideBody}>
                              <Text style={styles.slideTitle} numberOfLines={1}>
                                {item.title}
                              </Text>
                              <Text
                                style={styles.slideSubtitle}
                                numberOfLines={2}
                              >
                                {item.subtitle}
                              </Text>
                            </View>

                            <View style={styles.slideFooter}>
                              <View style={styles.slideDomainChip}>
                                <Text
                                  style={styles.slideDomainText}
                                  numberOfLines={1}
                                >
                                  {item.domain}
                                </Text>
                              </View>

                              <View
                                style={[
                                  styles.slideCtaBtn,
                                  { backgroundColor: item.ctaBg },
                                ]}
                              >
                                <Text style={styles.slideCtaText}>
                                  {item.ctaLabel}
                                </Text>
                                <Ionicons
                                  name="arrow-up-outline"
                                  size={11}
                                  color="#FFFFFF"
                                  style={styles.diagonalArrow}
                                />
                              </View>
                            </View>
                          </LinearGradient>
                        </Pressable>
                      )}
                    />

                    {/* Pagination Dots */}
                    <View style={styles.dotsRow}>
                      {SPOTLIGHT_SLIDES.map((slide, idx) => {
                        const active = idx === activeSlide;
                        return (
                          <Pressable
                            key={slide.id}
                            onPress={() => {
                              flatListRef.current?.scrollToOffset({
                                offset: idx * SNAP_INTERVAL,
                                animated: true,
                              });
                              setActiveSlide(idx);
                            }}
                            hitSlop={8}
                            style={[styles.dot, active && styles.dotActive]}
                          />
                        );
                      })}
                    </View>
                  </View>

                  {/* Quick-Launch Horizontal Strip */}
                  <View style={styles.quickSection}>
                    <View style={styles.sectionHeader}>
                      <Text style={styles.sectionKicker}>QUICK LAUNCH</Text>
                      <Text style={styles.sectionHint}>1-Tap Official</Text>
                    </View>

                    <ScrollView
                      horizontal
                      showsHorizontalScrollIndicator={false}
                      contentContainerStyle={styles.quickScroll}
                    >
                      {QUICK_LAUNCH_PICKS.map((pick) => (
                        <Pressable
                          key={pick.id}
                          onPress={() => Linking.openURL(pick.url)}
                          style={({ pressed }) => [
                            styles.quickChip,
                            pressed && styles.pressedScale,
                          ]}
                        >
                          <View
                            style={[
                              styles.quickIcon,
                              { backgroundColor: pick.bg },
                            ]}
                          >
                            <Ionicons
                              name={pick.icon}
                              size={15}
                              color={pick.color}
                            />
                          </View>
                          <View>
                            <Text style={styles.quickTitle}>{pick.title}</Text>
                            <Text style={styles.quickDomain}>
                              {pick.domain}
                            </Text>
                          </View>
                          <Ionicons
                            name="arrow-up-outline"
                            size={12}
                            color="#EA580C"
                            style={styles.diagonalArrow}
                          />
                        </Pressable>
                      ))}
                    </ScrollView>
                  </View>
                </>
              )}

              {/* 2-Column Pure White & Warm Gradient Bento Grid */}
              <View style={styles.section}>
                <View style={styles.sectionHeader}>
                  <Text style={styles.sectionTitle}>Browse Vaults</Text>
                  <View style={styles.warmCountBadge}>
                    <Text style={styles.warmCountText}>
                      {matchedCategories.length} Collections
                    </Text>
                  </View>
                </View>

                {categoryPairs.length === 0 ? (
                  <View style={styles.emptyBox}>
                    <Text style={styles.emptyTitle}>No matching vault</Text>
                    <Text style={styles.emptySubtitle}>
                      Try searching another keyword like "DSA", "AI", or
                      "Books".
                    </Text>
                  </View>
                ) : (
                  <View style={styles.grid}>
                    {categoryPairs.map((pair, rowIndex) => (
                      <View key={rowIndex} style={styles.gridRow}>
                        {pair.map((category) => (
                          <Pressable
                            key={category.id}
                            onPress={() => handleOpenCategory(category)}
                            style={({ pressed }) => [
                              styles.bentoCardOuter,
                              pressed && styles.pressedScale,
                            ]}
                          >
                            <LinearGradient
                              colors={['#FFFFFF', '#FFF7ED', '#FCE7F3']}
                              locations={[0, 0.65, 1]}
                              start={{ x: 0, y: 0 }}
                              end={{ x: 1, y: 1 }}
                              style={styles.bentoCardGradient}
                            >
                              <View style={styles.bentoTopRow}>
                                <View
                                  style={[
                                    styles.bentoIconBox,
                                    {
                                      backgroundColor: category.accentBg,
                                      borderColor: category.accentBorder,
                                    },
                                  ]}
                                >
                                  <Ionicons
                                    name={
                                      category.icon as keyof typeof Ionicons.glyphMap
                                    }
                                    size={20}
                                    color={category.accentColor}
                                  />
                                </View>

                                <View style={styles.bentoArrowCircle}>
                                  <Ionicons
                                    name="arrow-up-outline"
                                    size={12}
                                    color="#DB2777"
                                    style={styles.diagonalArrow}
                                  />
                                </View>
                              </View>

                              <View style={styles.bentoTextBlock}>
                                <Text
                                  style={styles.bentoTitle}
                                  numberOfLines={1}
                                >
                                  {category.title}
                                </Text>
                                <Text
                                  style={styles.bentoSubtitle}
                                  numberOfLines={2}
                                >
                                  {category.subtitle}
                                </Text>
                              </View>

                              <View style={styles.bentoPill}>
                                <View
                                  style={[
                                    styles.bentoDot,
                                    { backgroundColor: '#F97316' },
                                  ]}
                                />
                                <Text style={styles.bentoPillText}>
                                  {category.resources.length} Resources
                                </Text>
                              </View>
                            </LinearGradient>
                          </Pressable>
                        ))}
                        {pair.length === 1 && <View style={styles.gridSpacer} />}
                      </View>
                    ))}
                  </View>
                )}
              </View>

              {/* Trust Footer */}
              <View style={styles.footerNote}>
                <Ionicons
                  name="shield-checkmark-outline"
                  size={14}
                  color="#EA580C"
                />
                <Text style={styles.footerNoteText}>
                  All links redirect directly to verified official platforms.
                </Text>
              </View>
            </>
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
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: 115,
    gap: Spacing.lg,
  },
  pressedScale: {
    transform: [{ scale: 0.975 }],
    opacity: 0.93,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Spacing.sm,
  },
  brandGroup: {
    gap: 6,
  },
  brandTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoMark: {
    width: 30,
    height: 30,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.textPrimary,
    letterSpacing: -0.6,
  },
  brandAccent: {
    color: '#EC4899',
  },
  livePill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderWidth: 1,
    borderColor: '#FECDD3',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: Radii.pill,
    gap: 5,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#F97316',
  },
  livePillText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#9D174D',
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
  heroIntro: {
    marginTop: -4,
  },
  heroHeadline: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.textPrimary,
    letterSpacing: -0.6,
    lineHeight: 28,
  },
  heroSubHeadline: {
    color: '#9D174D',
    fontWeight: '600',
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FED7AA',
    borderRadius: Radii.lg,
    paddingHorizontal: Spacing.md,
    height: 48,
    gap: 10,
    shadowColor: '#F97316',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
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
  carouselWrapper: {
    gap: 10,
  },
  slideOuter: {
    borderRadius: Radii.xl,
    overflow: 'hidden',
    shadowColor: '#DB2777',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.14,
    shadowRadius: 16,
    elevation: 4,
  },
  slideGradient: {
    padding: Spacing.xl,
    gap: 12,
    borderRadius: Radii.xl,
    borderWidth: 1,
    borderColor: '#F9A8D4',
  },
  glassOrb: {
    position: 'absolute',
    top: -40,
    right: -30,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255, 255, 255, 0.42)',
  },
  slideTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  slideBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.pill,
    borderWidth: 1,
    gap: 5,
  },
  slideBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  slideAutoLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#831843',
    opacity: 0.75,
    letterSpacing: 0.6,
  },
  slideBody: {
    gap: 4,
  },
  slideTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#18181B',
    letterSpacing: -0.4,
  },
  slideSubtitle: {
    fontSize: 13,
    lineHeight: 19,
    fontWeight: '500',
    color: '#27272A',
  },
  slideFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginTop: 4,
  },
  slideDomainChip: {
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderWidth: 1,
    borderColor: '#FBCFE8',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: Radii.sm,
    flexShrink: 1,
  },
  slideDomainText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#9D174D',
  },
  slideCtaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 0,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    gap: 3,
  },
  slideCtaText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  diagonalArrow: {
    transform: [{ rotate: '45deg' }],
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FBCFE8',
  },
  dotActive: {
    width: 22,
    backgroundColor: '#DB2777',
  },
  quickSection: {
    gap: 10,
  },
  sectionKicker: {
    fontSize: 11,
    fontWeight: '800',
    color: '#9D174D',
    letterSpacing: 0.8,
  },
  sectionHint: {
    fontSize: 11,
    fontWeight: '600',
    color: '#EA580C',
  },
  quickScroll: {
    gap: 10,
    paddingRight: 8,
  },
  quickChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FCE7F3',
    borderRadius: Radii.lg,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 10,
    shadowColor: '#EC4899',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 1,
  },
  quickIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  quickDomain: {
    fontSize: 11,
    color: Colors.textMuted,
  },
  section: {
    gap: Spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.textPrimary,
    letterSpacing: -0.35,
  },
  warmCountBadge: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FECDD3',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  warmCountText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#DB2777',
  },
  grid: {
    gap: Spacing.md,
  },
  gridRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  gridSpacer: {
    flex: 1,
  },
  bentoCardOuter: {
    flex: 1,
    borderRadius: Radii.xl,
    shadowColor: '#EC4899',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  bentoCardGradient: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#FCE7F3',
    borderRadius: Radii.xl,
    padding: Spacing.lg,
    justifyContent: 'space-between',
    gap: 14,
  },
  bentoTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bentoIconBox: {
    width: 42,
    height: 42,
    borderRadius: Radii.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bentoArrowCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FCE7F3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bentoTextBlock: {
    gap: 4,
  },
  bentoTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
    letterSpacing: -0.25,
  },
  bentoSubtitle: {
    fontSize: 12,
    lineHeight: 16,
    color: Colors.textSecondary,
  },
  bentoPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FED7AA',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: Radii.pill,
    gap: 6,
  },
  bentoDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  bentoPillText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#9A3412',
  },
  listStack: {
    gap: Spacing.md,
  },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FECDD3',
    borderRadius: Radii.xl,
    padding: Spacing.xxl,
    alignItems: 'center',
    gap: 8,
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
    lineHeight: 19,
  },
  footerNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingTop: 6,
  },
  footerNoteText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#9A3412',
  },
});