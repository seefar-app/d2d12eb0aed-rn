import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/hooks/useTheme';
import { Gradients } from '@/constants/Colors';

interface AvatarProps {
  source?: string;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  showStatus?: boolean;
  status?: 'online' | 'offline' | 'away';
  verified?: boolean;
  style?: ViewStyle;
}

export function Avatar({
  source,
  name,
  size = 'md',
  showStatus = false,
  status = 'offline',
  verified = false,
  style,
}: AvatarProps) {
  const { colors } = useTheme();
  
  const sizes = {
    xs: 32,
    sm: 40,
    md: 56,
    lg: 72,
    xl: 96,
    '2xl': 128,
  };
  
  const fontSize = {
    xs: 12,
    sm: 14,
    md: 18,
    lg: 24,
    xl: 32,
    '2xl': 44,
  };
  
  const avatarSize = sizes[size];
  
  const getInitials = () => {
    if (!name) return '?';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name[0].toUpperCase();
  };
  
  const statusColors = {
    online: '#10b981',
    offline: colors.textTertiary,
    away: '#f59e0b',
  };
  
  const statusSize = avatarSize * 0.28;
  
  return (
    <View style={[styles.container, { width: avatarSize, height: avatarSize }, style]}>
      {source ? (
        <Image
          source={{ uri: source }}
          style={[styles.image, { width: avatarSize, height: avatarSize, borderRadius: avatarSize / 2 }]}
          contentFit="cover"
          transition={200}
        />
      ) : (
        <LinearGradient
          colors={Gradients.oceanBreeze}
          style={[styles.fallback, { width: avatarSize, height: avatarSize, borderRadius: avatarSize / 2 }]}
        >
          <Text style={[styles.initials, { fontSize: fontSize[size] }]}>
            {getInitials()}
          </Text>
        </LinearGradient>
      )}
      {showStatus && (
        <View
          style={[
            styles.statusDot,
            {
              width: statusSize,
              height: statusSize,
              borderRadius: statusSize / 2,
              backgroundColor: statusColors[status],
              borderWidth: statusSize * 0.2,
              borderColor: colors.background,
            },
          ]}
        />
      )}
      {verified && size !== 'xs' && size !== 'sm' && (
        <View style={[styles.verifiedBadge, { backgroundColor: colors.primary }]}>
          <Text style={styles.verifiedIcon}>✓</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  image: {
    backgroundColor: '#e2e8f0',
  },
  fallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    color: '#ffffff',
    fontWeight: '600',
  },
  statusDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedIcon: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});