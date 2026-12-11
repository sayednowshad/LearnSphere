import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors, Radii, Spacing } from '../theme/tokens';

interface HeaderBarProps {
  totalVaults: number;
  likedCount: number;
  onPressLiked: () => void;
}

export function HeaderBar({
  totalVaults,
  likedCount,
  onPressLiked,
}: HeaderBarProps) {
  return (
    <View style={styles.container}>
      {/* Left Brand + Status Pill */}
      <View style={styles.leftGroup}>
        <View style={styles.brandRow}>
          <View style={styles.logoMark}>
            <Ionicons name="layers" size={16} color={Colors.textInverse} />
          </View>
          <Text style={styles.brandTitle}>
            VaultX<Text style={styles.brandDot}>.</Text>
          </Text>
        </View>

        <View style={styles.statusPill}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>
            {totalVaults} Collections • Tap Any Card
          </Text>
        </View>
      </View>

      {/* Right Liked / Wishlist Pill */}
      <Pressable
        onPress={onPressLiked}
        style={({ pressed }) => [
          styles.likedButton,
          pressed && styles.likedButtonPressed,
        ]}
      >
        <Ionicons name="heart" size={14} color="#E11D48" />
        <Text style={styles.likedLabel}>Wishlist</Text>
        <View style={styles.likedBadge}>
          <Text style={styles.likedCount}>
            {likedCount.toString().padStart(2, '0')}
          </Text>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.md,
  },
  leftGroup: {
    gap: 6,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoMark: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: Colors.obsidian,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.textPrimary,
    letterSpacing: -0.6,
  },
  brandDot: {
    color: '#4F46E5',
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: Colors.emeraldBg,
    borderWidth: 1,
    borderColor: Colors.emeraldBorder,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: Radii.pill,
    gap: 5,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.emeraldDot,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.emeraldText,
    letterSpacing: 0.1,
  },
  likedButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingLeft: 11,
    paddingRight: 6,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    gap: 6,
  },
  likedButtonPressed: {
    backgroundColor: Colors.surfaceMuted,
  },
  likedLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  likedBadge: {
    backgroundColor: '#FFF1F2',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: Radii.pill,
  },
  likedCount: {
    fontSize: 11,
    fontWeight: '700',
    color: '#E11D48',
  },
});