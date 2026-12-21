// This is a shim for web and Android where the tab bar is generally opaque.
import { BlurView } from 'expo-blur';
import React from 'react';
import { StyleSheet, useColorScheme } from 'react-native';

export default function TabBarBackground() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <BlurView
      intensity={isDark ? 40 : 80}
      style={[
        StyleSheet.absoluteFill,
        { backgroundColor: isDark ? 'rgba(0,0,0,0.5)' : 'rgba(255,255,255,0.5)' },
      ]}
    />
  );
}

export function useBottomTabOverflow() {
  return 0;
}
