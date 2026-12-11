import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Href, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Linking,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Colors, Radii, Spacing } from '../theme/tokens';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH - Spacing.xl * 2;
const CARD_GAP = 12;
const SNAP_INTERVAL = CARD_WIDTH + CARD_GAP;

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
    gradient: ['#FFFFFF', '#FFF5F7', '#FCE7F3'],
    badgeBg: '#FDF2F8',
    badgeBorder: '#FBCFE8',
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
    gradient: ['#FFFFFF', '#FFF8F9', '#FFE4E6'],
    badgeBg: '#FFF1F2',
    badgeBorder: '#FECDD3',
    badgeText: '#E11D48',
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
    gradient: ['#FFFFFF', '#FDF4FF', '#FCE7F3'],
    badgeBg: '#FDF2F8',
    badgeBorder: '#F5D0FE',
    badgeText: '#A21CAF',
    ctaBg: '#C026D3',
    icon: 'mic',
    route: '/category/communication',
  },
];

export function FeaturedSpotlight() {
  const router = useRouter();
  const flatListRef = useRef<FlatList<SpotlightSlide>>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      const nextIndex = (activeIndex + 1) % SPOTLIGHT_SLIDES.length;
      flatListRef.current?.scrollToOffset({
        offset: nextIndex * SNAP_INTERVAL,
        animated: true,
      });
      setActiveIndex(nextIndex);
    }, 4000);

    return () => clearInterval(timer);
  }, [activeIndex, isPaused]);

  const handleMomentumEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = e.nativeEvent.contentOffset.x;
    const newIndex = Math.round(offsetX / SNAP_INTERVAL);
    if (newIndex >= 0 && newIndex < SPOTLIGHT_SLIDES.length) {
      setActiveIndex(newIndex);
    }
    setIsPaused(false);
  };

  const handlePressSlide = async (item: SpotlightSlide) => {
    if (item.route) {
      router.push(item.route);
    } else if (item.externalUrl) {
      await Linking.openURL(item.externalUrl);
    }
  };

  return (
    <View style={styles.wrapper}>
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
        contentContainerStyle={styles.listContainer}
        ItemSeparatorComponent={() => <View style={{ width: CARD_GAP }} />}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => handlePressSlide(item)}
            style={({ pressed }) => [
              styles.cardOuter,
              { width: CARD_WIDTH },
              pressed && styles.cardPressed,
            ]}
          >
            <LinearGradient
              colors={item.gradient}
              locations={[0, 0.55, 1]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.cardGradient}
            >
              <View style={styles.orbTopRight} />

              {/* Top Row */}
              <View style={styles.topRow}>
                <View
                  style={[
                    styles.badge,
                    {
                      backgroundColor: item.badgeBg,
                      borderColor: item.badgeBorder,
                    },
                  ]}
                >
                  <Ionicons name={item.icon} size={12} color={item.badgeText} />
                  <Text style={[styles.badgeText, { color: item.badgeText }]}>
                    {item.badge}
                  </Text>
                </View>

              </View>

              {/* Title & Description */}
              <View style={styles.body}>
                <Text style={styles.title} numberOfLines={1}>
                  {item.title}
                </Text>
                <Text style={styles.subtitle} numberOfLines={2}>
                  {item.subtitle}
                </Text>
              </View>

              {/* Footer Row: Clean Domain Pill + Compact Pink CTA Button */}
              <View style={styles.footer}>
                <View style={styles.domainChip}>
                  <Text style={styles.domainText} numberOfLines={1}>
                    {item.domain}
                  </Text>
                </View>

                <View
                  style={[styles.launchButton, { backgroundColor: item.ctaBg }]}
                >
                  <Text style={styles.launchText}>{item.ctaLabel}</Text>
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

      {/* Interactive Pagination Dots */}
      <View style={styles.dotsRow}>
        {SPOTLIGHT_SLIDES.map((slide, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <Pressable
              key={slide.id}
              onPress={() => {
                flatListRef.current?.scrollToOffset({
                  offset: idx * SNAP_INTERVAL,
                  animated: true,
                });
                setActiveIndex(idx);
              }}
              hitSlop={8}
              style={[styles.dot, isCurrent && styles.dotActive]}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 10,
  },
  listContainer: {
    paddingVertical: 2,
  },
  cardOuter: {
    borderRadius: Radii.xl,
    overflow: 'hidden',
    shadowColor: '#c5296f',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 3,
  },
  cardPressed: {
    transform: [{ scale: 0.985 }],
    opacity: 0.95,
  },
  cardGradient: {
    padding: Spacing.xl,
    gap: 12,
    borderRadius: Radii.xl,
    borderWidth: 1,
    borderColor: '#FBCFE8',
  },
  orbTopRight: {
    position: 'absolute',
    top: -45,
    right: -35,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(244, 114, 182, 0.10)',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.pill,
    borderWidth: 1,
    gap: 5,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  body: {
    gap: 4,
  },
  title: {
    fontSize: 19,
    fontWeight: '800',
    color: Colors.textPrimary,
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 19,
    color: Colors.textSecondary,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginTop: 4,
  },
  domainChip: {
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    borderWidth: 1,
    borderColor: '#FBCFE8',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: Radii.sm,
    flexShrink: 1,
  },
  domainText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#9b2252',
  },
  launchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 0,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    gap: 3,
  },
  launchText: {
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
    backgroundColor: '#b70655',
  },
});