import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface BadgeProps {
  label: string;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'error' | 'info';
  size?: 'sm' | 'md';
  style?: ViewStyle;
}

export function Badge({
  label,
  variant = 'default',
  size = 'md',
  style,
}: BadgeProps) {
  const { colors } = useTheme();
  
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return { backgroundColor: `${colors.primary}20`, color: colors.primary };
      case 'success':
        return { backgroundColor: `${colors.success}20`, color: colors.success };
      case 'warning':
        return { backgroundColor: `${colors.warning}20`, color: colors.warning };
      case 'error':
        return { backgroundColor: `${colors.error}20`, color: colors.error };
      case 'info':
        return { backgroundColor: `${colors.info}20`, color: colors.info };
      default:
        return { backgroundColor: colors.backgroundTertiary, color: colors.textSecondary };
    }
  };
  
  const variantStyles = getVariantStyles();
  
  return (
    <View
      style={[
        styles.container,
        { backgroundColor: variantStyles.backgroundColor },
        size === 'sm' && styles.sm,
        style,
      ]}
    >
      <Text
        style={[
          styles.text,
          { color: variantStyles.color },
          size === 'sm' && styles.textSm,
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  sm: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  text: {
    fontSize: 13,
    fontWeight: '600',
  },
  textSm: {
    fontSize: 11,
  },
});