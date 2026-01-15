import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';
import { useTheme } from '@/hooks/useTheme';
import { Event } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { Gradients } from '@/constants/Colors';

interface EventCardProps {
  event: Event;
  onPress?: () => void;
}

export function EventCard({ event, onPress }: EventCardProps) {
  const { colors } = useTheme();
  
  const categoryLabels: Record<string, string> = {
    'singles-mixer': 'Singles Mixer',
    'speed-dating': 'Speed Dating',
    'group-hangout': 'Group Hangout',
    'outdoor-activity': 'Outdoor Activity',
    'workshop': 'Workshop',
    'dinner': 'Dinner Event',
  };
  
  const spotsLeft = event.maxAttendees - event.attendees.length;
  
  return (
    <Pressable onPress={onPress} style={[styles.container, { backgroundColor: colors.card }]}>
      <Image
        source={{ uri: event.image }}
        style={styles.image}
        contentFit="cover"
        transition={200}
      />
      
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.7)']}
        style={styles.imageGradient}
      />
      
      <View style={styles.dateOverlay}>
        <Text style={styles.dateDay}>{format(new Date(event.date), 'd')}</Text>
        <Text style={styles.dateMonth}>{format(new Date(event.date), 'MMM')}</Text>
      </View>
      
      <View style={styles.content}>
        <Badge 
          label={categoryLabels[event.category] || event.category}
          variant="primary"
          size="sm"
        />
        
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>
          {event.title}
        </Text>
        
        <View style={styles.infoRow}>
          <Ionicons name="time-outline" size={14} color={colors.textSecondary} />
          <Text style={[styles.infoText, { color: colors.textSecondary }]}>
            {event.time}
          </Text>
        </View>
        
        <View style={styles.infoRow}>
          <Ionicons name="location-outline" size={14} color={colors.textSecondary} />
          <Text style={[styles.infoText, { color: colors.textSecondary }]} numberOfLines={1}>
            {event.location.address}
          </Text>
        </View>
        
        <View style={styles.footer}>
          <View style={styles.attendees}>
            <View style={styles.attendeeAvatars}>
              {[1, 2, 3].map((_, i) => (
                <View
                  key={i}
                  style={[
                    styles.attendeeAvatar,
                    { left: i * 14, backgroundColor: colors.backgroundTertiary, borderColor: colors.card },
                  ]}
                />
              ))}
            </View>
            <Text style={[styles.attendeeCount, { color: colors.textSecondary }]}>
              {event.attendees.length} going • {spotsLeft} spots left
            </Text>
          </View>
          
          {event.price !== undefined && (
            <Text style={[styles.price, { color: colors.primary }]}>
              {event.price === 0 ? 'Free' : `$${event.price}`}
            </Text>
          )}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  image: {
    height: 160,
    width: '100%',
  },
  imageGradient: {
    ...StyleSheet.absoluteFillObject,
    top: 80,
    height: 80,
  },
  dateOverlay: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: 'center',
  },
  dateDay: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1e293b',
  },
  dateMonth: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748b',
    textTransform: 'uppercase',
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 10,
    marginBottom: 10,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  infoText: {
    fontSize: 13,
    marginLeft: 6,
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
  },
  attendees: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  attendeeAvatars: {
    flexDirection: 'row',
    width: 56,
    height: 24,
    position: 'relative',
  },
  attendeeAvatar: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
  },
  attendeeCount: {
    fontSize: 12,
    marginLeft: 8,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
  },
});