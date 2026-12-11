import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { CATEGORIES } from '../data/resourcesData';
import { Colors, Radii } from '../theme/tokens';

interface CategorySwitcherProps {
  activeCategoryId: string;
}

export function CategorySwitcher({ activeCategoryId }: CategorySwitcherProps) {
  const router = useRouter();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {CATEGORIES.map((cat) => {
        const isActive = cat.id === activeCategoryId;
        return (
          <Pressable
            key={cat.id}
            onPress={() => {
              if (!isActive) {
                router.replace({
                  pathname: '/category/[id]',
                  params: { id: cat.id },
                });
              }
            }}
            style={[
              styles.pill,
              isActive && {
                backgroundColor: cat.accentBg,
                borderColor: cat.accentBorder,
              },
            ]}
          >
            <Ionicons
              name={cat.icon as keyof typeof Ionicons.glyphMap}
              size={14}
              color={isActive ? cat.accentColor : Colors.textMuted}
            />
            <Text
              style={[
                styles.label,
                isActive && { color: cat.accentColor, fontWeight: '700' },
              ]}
            >
              {cat.shortTitle}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: Radii.pill,
    gap: 6,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
});