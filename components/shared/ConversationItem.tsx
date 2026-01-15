import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { format, isToday, isYesterday } from 'date-fns';
import { useTheme } from '@/hooks/useTheme';
import { Avatar } from '@/components/ui/Avatar';
import { Conversation, User, DiscoveryCard } from '@/types';
import { useStore } from '@/store/useStore';
import { router } from 'expo-router';

interface ConversationItemProps {
  conversation: Conversation;
}

export function ConversationItem({ conversation }: ConversationItemProps) {
  const { colors } = useTheme();
  const { getUserById, currentUser } = useStore();
  
  const otherUserId = conversation.participants.find(p => p !== currentUser?.id);
  const otherUser = otherUserId ? getUserById(otherUserId) : undefined;
  
  if (!otherUser) return null;
  
  const formatTime = (date: Date) => {
    if (isToday(date)) {
      return format(date, 'h:mm a');
    }
    if (isYesterday(date)) {
      return 'Yesterday';
    }
    return format(date, 'MMM d');
  };
  
  const handlePress = () => {
    router.push(`/chat/${otherUserId}`);
  };
  
  const isOnline = Math.random() > 0.5;
  
  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.container,
        { backgroundColor: pressed ? colors.backgroundSecondary : 'transparent' },
      ]}
    >
      <Avatar
        source={otherUser.photos[0]}
        name={otherUser.name}
        size="lg"
        showStatus
        status={isOnline ? 'online' : 'offline'}
        verified={otherUser.verificationStatus === 'verified'}
      />
      
      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
            {otherUser.name}
          </Text>
          {conversation.lastMessage && (
            <Text style={[styles.time, { color: colors.textTertiary }]}>
              {formatTime(new Date(conversation.lastMessage.timestamp))}
            </Text>
          )}
        </View>
        
        <View style={styles.bottomRow}>
          {conversation.lastMessage ? (
            <Text
              style={[
                styles.message,
                { color: conversation.unreadCount > 0 ? colors.text : colors.textSecondary },
                conversation.unreadCount > 0 && styles.unreadMessage,
              ]}
              numberOfLines={1}
            >
              {conversation.lastMessage.senderId === currentUser?.id && 'You: '}
              {conversation.lastMessage.text}
            </Text>
          ) : (
            <Text style={[styles.message, { color: colors.primary }]}>
              New match! Say hello 👋
            </Text>
          )}
          
          {conversation.unreadCount > 0 && (
            <View style={[styles.unreadBadge, { backgroundColor: colors.primary }]}>
              <Text style={styles.unreadCount}>{conversation.unreadCount}</Text>
            </View>
          )}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  content: {
    flex: 1,
    marginLeft: 14,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  time: {
    fontSize: 13,
    marginLeft: 8,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  message: {
    fontSize: 14,
    flex: 1,
  },
  unreadMessage: {
    fontWeight: '600',
  },
  unreadBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
    marginLeft: 8,
  },
  unreadCount: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
});