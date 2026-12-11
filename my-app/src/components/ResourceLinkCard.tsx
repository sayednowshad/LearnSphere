import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { ResourceItem } from '../data/resourcesData';
import { Colors, Radii, Spacing } from '../theme/tokens';

interface ResourceLinkCardProps {
  item: ResourceItem;
  isLiked: boolean;
  onToggleLike: (id: string) => void;
}

export function ResourceLinkCard({
  item,
  isLiked,
  onToggleLike,
}: ResourceLinkCardProps) {
  return (
    <LinearGradient
      colors={['#FFFFFF', '#FFFDFB', '#FFF5F7']}
      locations={[0, 0.65, 1]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <View style={styles.topRow}>
        <View style={styles.titleBlock}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.description}>{item.description}</Text>
        </View>

        <Pressable
          onPress={() => onToggleLike(item.id)}
          hitSlop={10}
          style={[styles.heartBtn, isLiked && styles.heartBtnActive]}
        >
          <Ionicons
            name={isLiked ? 'heart' : 'heart-outline'}
            size={17}
            color={isLiked ? '#E11D48' : '#9D174D'}
          />
        </Pressable>
      </View>

      <View style={styles.bottomRow}>
        <View style={styles.metaRow}>
          <View style={styles.domainPill}>
            <Ionicons name="globe-outline" size={12} color="#EA580C" />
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
          style={({ pressed }) => [
            styles.openBtnWrap,
            pressed && { opacity: 0.85 },
          ]}
        >
          <LinearGradient
            colors={['#F97316', '#EC4899']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.openButton}
          >
            <Text style={styles.openText}>Open</Text>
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
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: '#FCE7F3',
    borderRadius: Radii.xl,
    padding: Spacing.lg,
    gap: 12,
    shadowColor: '#EC4899',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 10,
  },
  titleBlock: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
    letterSpacing: -0.2,
  },
  description: {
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
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 4,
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
  openButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    gap: 3,
  },
  openText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  diagonalArrow: {
    transform: [{ rotate: '45deg' }],
  },
});