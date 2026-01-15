import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { format } from 'date-fns';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/hooks/useTheme';
import { Message } from '@/types';
import { Gradients } from '@/constants/Colors';

interface MessageBubbleProps {
  message: Message;
  isOwn: boolean;
}

export function MessageBubble({ message, isOwn }: MessageBubbleProps) {
  const { colors } = useTheme();
  
  if (isOwn) {
    return (
      <View style={[styles.container, styles.ownContainer]}>
        <LinearGradient
          colors={Gradients.oceanBreeze}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.bubble, styles.ownBubble]}
        >
          <Text style={styles.ownText}>{message.text}</Text>
          <Text style={styles.ownTime}>
            {format(new Date(message.timestamp), 'h:mm a')}
          </Text>
        </LinearGradient>
      </View>
    );
  }
  
  return (
    <View style={[styles.container, styles.otherContainer]}>
      <View style={[styles.bubble, styles.otherBubble, { backgroundColor: colors.backgroundSecondary }]}>
        <Text style={[styles.otherText, { color: colors.text }]}>{message.text}</Text>
        <Text style={[styles.otherTime, { color: colors.textTertiary }]}>
          {format(new Date(message.timestamp), 'h:mm a')}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 4,
    paddingHorizontal: 16,
  },
  ownContainer: {
    alignItems: 'flex-end',
  },
  otherContainer: {
    alignItems: 'flex-start',
  },
  bubble: {
    maxWidth: '80%',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  ownBubble: {
    borderBottomRightRadius: 4,
  },
  otherBubble: {
    borderBottomLeftRadius: 4,
  },
  ownText: {
    color: '#ffffff',
    fontSize: 15,
    lineHeight: 21,
  },
  otherText: {
    fontSize: 15,
    lineHeight: 21,
  },
  ownTime: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 11,
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  otherTime: {
    fontSize: 11,
    marginTop: 4,
    alignSelf: 'flex-start',
  },
});