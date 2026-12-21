// This file is a fallback for using MaterialIcons on Android and web.

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React from 'react';
import { StyleSheet, OpaqueColorValue, StyleProp, ViewStyle } from 'react-native';

// Add your icon mappings here
const MAPPING = {
  'house.fill': 'home',
  'paperplane.fill': 'send',
  'leaf.fill': 'eco',
  'cloud.sun.fill': 'wb-sunny',
  'chart.line.uptrend.xyaxis': 'show-chart',
  'bell.badge': 'notifications-active',
} as const;

export type IconSymbolName = keyof typeof MAPPING;

/**
 * An icon component that uses native SFSymbols on iOS, and MaterialIcons on Android and web. This ensures a consistent look across platforms, and optimal resource usage.
 *
 * Icon `name`s are based on SFSymbols and require manual mapping to MaterialIcons.
 */
export function IconSymbol({ name, size = 24, color, style }: IconSymbolProps) {
  return (
    <MaterialIcons
      name={MAPPING[name]}
      size={size}
      color={color}
      style={[styles.icon, style]}
    />
  );
}

interface IconSymbolProps {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<ViewStyle>;
}

const styles = StyleSheet.create({
  icon: {
    fontWeight: '500',
  },
});
