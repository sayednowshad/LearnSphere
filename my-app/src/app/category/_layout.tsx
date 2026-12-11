import { Stack } from 'expo-router';
import React from 'react';

export default function CategoryLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="books" />
      <Stack.Screen name="hackathons" />
      <Stack.Screen name="github-repos" />
      <Stack.Screen name="free-courses" />
      <Stack.Screen name="productivity-apps" />
      <Stack.Screen name="roadmaps" />
      <Stack.Screen name="communication" />
      <Stack.Screen name="ai-tools" />
      <Stack.Screen name="internships" />
      <Stack.Screen name="resume-kits" />
      <Stack.Screen name="student-perks" />
    </Stack>
  );
}