import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Interest } from '@/types';

interface InterestBadgeProps {
  interest: Interest;
  selected?: boolean;
  onPress?: () => void;
  size?: 'sm' | 'md';
}

export function InterestBadge({ 
  interest, 
  selected = false, 
  onPress,
  size = 'md',
}: InterestBadgeProps) {
  const { colors } = useTheme();
  
  const Container = onPress ? Pressable : View;
  
  return (
    <Container
      onPress={onPress}
      style={[
        styles.container,
        size === 'sm' && styles.containerSm,
        {
          backgroundColor: selected ? colors.primary : colors.backgroundSecondary,
          borderColor: selected ? colors.primary : colors.border,
        },
      ]}
    >
      {interest.emoji && (
        <Text style={[styles.emoji, size === 'sm' && styles.emojiSm]}>
          {interest.emoji}
        </Text>
      )}
      <Text
        style={[
          styles.text,
          size === 'sm' && styles.textSm,
          { color: selected ? '#ffffff' : colors.text },
        ]}
      >
        {interest.name}
      </Text>
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 24,
    borderWidth: 1,
    marginRight: 8,
    marginBottom: 8,
  },
  containerSm: {
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  emoji: {
    fontSize: 16,
    marginRight: 6,
  },
  emojiSm: {
    fontSize: 14,
  },
  text: {
    fontSize: 14,
    fontWeight: '500',
  },
  textSm: {
    fontSize: 12,
  },
});