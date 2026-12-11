import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import {
  Linking,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { ResourceItem } from '../data/resourcesData';
import { Colors, Radii, Spacing } from '../theme/tokens';

interface ResourceDetailModalProps {
  item: ResourceItem | null;
  visible: boolean;
  isLiked: boolean;
  onClose: () => void;
  onToggleLike: (id: string) => void;
}

export function ResourceDetailModal({
  item,
  visible,
  isLiked,
  onClose,
  onToggleLike,
}: ResourceDetailModalProps) {
  if (!item) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable onPress={(e) => e.stopPropagation()}>
          <LinearGradient
            colors={['#FFFFFF', '#FFF7ED', '#FCE7F3']}
            locations={[0, 0.65, 1]}
            style={styles.sheet}
          >
            <View style={styles.handle} />

            <View style={styles.headerRow}>
              <View style={styles.tagBadge}>
                <Text style={styles.tagText}>{item.tag}</Text>
              </View>
              <Pressable onPress={onClose} hitSlop={10} style={styles.closeBtn}>
                <Ionicons name="close" size={18} color="#9D174D" />
              </Pressable>
            </View>

            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.description}>{item.description}</Text>

            <View style={styles.urlBox}>
              <View style={styles.urlLabelRow}>
                <Ionicons
                  name="shield-checkmark-outline"
                  size={15}
                  color="#EA580C"
                />
                <Text style={styles.urlLabel}>
                  Verified External Destination
                </Text>
              </View>
              <Text style={styles.urlText} numberOfLines={1}>
                {item.url}
              </Text>
            </View>

            <View style={styles.actionsRow}>
              <Pressable
                onPress={() => onToggleLike(item.id)}
                style={[
                  styles.wishlistBtn,
                  isLiked && styles.wishlistBtnActive,
                ]}
              >
                <Ionicons
                  name={isLiked ? 'heart' : 'heart-outline'}
                  size={18}
                  color={isLiked ? '#E11D48' : '#9D174D'}
                />
                <Text
                  style={[
                    styles.wishlistText,
                    isLiked && styles.wishlistTextActive,
                  ]}
                >
                  {isLiked ? 'Wishlisted' : 'Wishlist'}
                </Text>
              </Pressable>

              <Pressable
                onPress={() => Linking.openURL(item.url)}
                style={styles.launchBtnWrap}
              >
                <LinearGradient
                  colors={['#F97316', '#EC4899']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.launchBtn}
                >
                  <Text style={styles.launchText}>Open Official Link</Text>
                  <Ionicons
                    name="arrow-up-outline"
                    size={14}
                    color="#FFFFFF"
                    style={styles.diagonalArrow}
                  />
                </LinearGradient>
              </Pressable>
            </View>
          </LinearGradient>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(24, 24, 27, 0.4)',
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: Spacing.xl,
    paddingBottom: 34,
    gap: 14,
    borderTopWidth: 1,
    borderColor: '#FBCFE8',
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#FBCFE8',
    alignSelf: 'center',
    marginBottom: 4,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tagBadge: {
    backgroundColor: '#FDF2F8',
    borderWidth: 1,
    borderColor: '#FBCFE8',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#BE185D',
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FBCFE8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.textPrimary,
    letterSpacing: -0.4,
  },
  description: {
    fontSize: 14,
    lineHeight: 21,
    color: Colors.textSecondary,
  },
  urlBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FED7AA',
    borderRadius: Radii.md,
    padding: Spacing.md,
    gap: 4,
  },
  urlLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  urlLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#EA580C',
  },
  urlText: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.textSecondary,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 4,
  },
  wishlistBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FBCFE8',
    paddingHorizontal: 16,
    paddingVertical: 13,
    borderRadius: Radii.pill,
    gap: 6,
  },
  wishlistBtnActive: {
    backgroundColor: '#FFE4E6',
    borderColor: '#FDA4AF',
  },
  wishlistText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#9D174D',
  },
  wishlistTextActive: {
    color: '#E11D48',
  },
  launchBtnWrap: {
    flex: 1,
    borderRadius: Radii.pill,
    overflow: 'hidden',
  },
  launchBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    borderRadius: Radii.pill,
    gap: 6,
  },
  launchText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  diagonalArrow: {
    transform: [{ rotate: '45deg' }],
  },
});