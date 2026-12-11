import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, usePathname, useRouter } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { DockTab, FloatingDock } from '../components/FloatingDock';
import { SavedProvider, useSaved } from '../context/SavedContext';

SplashScreen.preventAutoHideAsync();

function RootNavigatorWithDock() {
  const router = useRouter();
  const pathname = usePathname();
  const { likedIds } = useSaved();
  const [activeTab, setActiveTab] = useState<DockTab>('home');

  // Keep dock highlight synced when navigating back to Home or into categories
  useEffect(() => {
    if (pathname.startsWith('/category')) {
      setActiveTab('home');
    }
  }, [pathname]);

  const handleSelectTab = (tab: DockTab) => {
    setActiveTab(tab);
    if (pathname !== '/') {
      router.replace({ pathname: '/', params: { tab } });
    } else {
      router.setParams({ tab });
    }
  };

  return (
    <View style={styles.rootContainer}>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}
      />
      <FloatingDock
        activeTab={activeTab}
        likedCount={likedIds.length}
        onSelectTab={handleSelectTab}
      />
    </View>
  );
}

export default function RootLayout() {
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <SavedProvider>
      <ThemeProvider value={DefaultTheme}>
        <StatusBar style="dark" />
        <RootNavigatorWithDock />
      </ThemeProvider>
    </SavedProvider>
  );
}

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
  },
});