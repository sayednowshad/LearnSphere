import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors, Radii } from '../theme/tokens';

export type DockTab = 'home' | 'liked' | 'perks';

interface FloatingDockProps {
  activeTab: DockTab;
  likedCount: number;
  onSelectTab: (tab: DockTab) => void;
}

const TABS: { key: DockTab; label: string; icon: string; activeIcon: string }[] = [
  { key: 'home', label: 'Vaults', icon: 'grid-outline', activeIcon: 'grid' },
  { key: 'liked', label: 'Wishlist', icon: 'heart-outline', activeIcon: 'heart' },
  { key: 'perks', label: 'Perks', icon: 'gift-outline', activeIcon: 'gift' },
];

export function FloatingDock({
  activeTab,
  likedCount,
  onSelectTab,
}: FloatingDockProps) {
  return (
    <View style={styles.wrapper} pointerEvents="box-none">
      <View style={styles.dock}>
        {TABS.map((tab) => {
          const isActive = activeTab === tab.key;
          if (isActive) {
            return (
              <Pressable key={tab.key} onPress={() => onSelectTab(tab.key)}>
                <LinearGradient
                  colors={['#F97316', '#EC4899']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.tabItemActive}
                >
                  <Ionicons
                    name={tab.activeIcon as keyof typeof Ionicons.glyphMap}
                    size={17}
                    color="#FFFFFF"
                  />
                  <Text style={styles.tabLabelActive}>
                    {tab.label}
                    {tab.key === 'liked' ? ` (${likedCount})` : ''}
                  </Text>
                </LinearGradient>
              </Pressable>
            );
          }

          return (
            <Pressable
              key={tab.key}
              onPress={() => onSelectTab(tab.key)}
              style={styles.tabItem}
            >
              <Ionicons
                name={tab.icon as keyof typeof Ionicons.glyphMap}
                size={17}
                color={
                  tab.key === 'liked' && likedCount > 0
                    ? '#E11D48'
                    : Colors.textSecondary
                }
              />
              <Text style={styles.tabLabel}>
                {tab.label}
                {tab.key === 'liked' ? ` (${likedCount})` : ''}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 18,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  dock: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FBCFE8',
    borderRadius: Radii.pill,
    padding: 6,
    gap: 6,
    shadowColor: '#DB2777',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.14,
    shadowRadius: 16,
    elevation: 6,
  },
  tabItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: Radii.pill,
    gap: 6,
  },
  tabItemActive: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: Radii.pill,
    gap: 6,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  tabLabelActive: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});