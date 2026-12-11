import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { Colors, Radii } from '../theme/tokens';

interface FilterChipsProps {
  tags: string[];
  selectedTag: string;
  onSelectTag: (tag: string) => void;
}

export function FilterChips({
  tags,
  selectedTag,
  onSelectTag,
}: FilterChipsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {tags.map((tag) => {
        const isActive = selectedTag === tag;
        return (
          <Pressable
            key={tag}
            onPress={() => onSelectTag(tag)}
            style={({ pressed }) => [
              styles.chipOuter,
              pressed && !isActive && styles.chipPressed,
            ]}
          >
            {isActive ? (
              <LinearGradient
                colors={['#F97316', '#EC4899']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.chipActive}
              >
                <Text style={styles.chipTextActive}>{tag}</Text>
              </LinearGradient>
            ) : (
              <Text style={styles.chipInactive}>{tag}</Text>
            )}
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
    paddingVertical: 2,
  },
  chipOuter: {
    borderRadius: Radii.pill,
    overflow: 'hidden',
  },
  chipPressed: {
    opacity: 0.85,
  },
  chipActive: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: Radii.pill,
  },
  chipInactive: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FBCFE8',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: Radii.pill,
    fontSize: 12,
    fontWeight: '600',
    color: '#9D174D',
    overflow: 'hidden',
  },
  chipTextActive: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});