import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CategoryItem } from '../data/resourcesData';
import { Colors, Radii, Spacing } from '../theme/tokens';

interface CategoryCardProps {
  category: CategoryItem;
  onPress: (category: CategoryItem) => void;
}

export function CategoryCard({ category, onPress }: CategoryCardProps) {
  return (
    <Pressable
      onPress={() => onPress(category)}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      {/* Top Row: Tinted Icon Box + Top-Right Launch Arrow */}
      <View style={styles.topRow}>
        <View
          style={[
            styles.iconBox,
            {
              backgroundColor: category.accentBg,
              borderColor: category.accentBorder,
            },
          ]}
        >
          <Ionicons
            name={category.icon as keyof typeof Ionicons.glyphMap}
            size={20}
            color={category.accentColor}
          />
        </View>

        <View style={styles.arrowCircle}>
          <Ionicons
            name="arrow-up-outline"
            size={13}
            color={Colors.textSecondary}
            style={styles.diagonalArrow}
          />
        </View>
      </View>

      {/* Middle: Crisp Title & 2-Line Subtitle */}
      <View style={styles.textBlock}>
        <Text style={styles.title} numberOfLines={1}>
          {category.title}
        </Text>
        <Text style={styles.subtitle} numberOfLines={2}>
          {category.subtitle}
        </Text>
      </View>

      {/* Bottom: Link Count & Accent Dot */}
      <View style={styles.footerRow}>
        <View style={styles.countPill}>
          <View
            style={[
              styles.accentDot,
              { backgroundColor: category.accentColor },
            ]}
          />
          <Text style={styles.countText}>
            {category.resources.length} Resources
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radii.xl,
    padding: Spacing.lg,
    justifyContent: 'space-between',
    gap: 14,
    shadowColor: '#09090B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  cardPressed: {
    backgroundColor: Colors.surfaceMuted,
    transform: [{ scale: 0.975 }],
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: Radii.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.surfaceMuted,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  diagonalArrow: {
    transform: [{ rotate: '45deg' }],
  },
  textBlock: {
    gap: 4,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
    letterSpacing: -0.25,
  },
  subtitle: {
    fontSize: 12,
    lineHeight: 16,
    color: Colors.textSecondary,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  countPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceMuted,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: Radii.pill,
    gap: 6,
  },
  accentDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  countText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
});