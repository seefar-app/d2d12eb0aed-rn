import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Dimensions, 
  Pressable,
  ScrollView,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, { 
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';
import { useTheme } from '@/hooks/useTheme';
import { DiscoveryCard as DiscoveryCardType } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { InterestBadge } from '@/components/ui/InterestBadge';
import { Gradients } from '@/constants/Colors';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const CARD_HEIGHT = SCREEN_HEIGHT * 0.68;

interface DiscoveryCardProps {
  user: DiscoveryCardType;
  onPress?: () => void;
}

export function DiscoveryCard({ user, onPress }: DiscoveryCardProps) {
  const { colors } = useTheme();
  const [currentPhotoIndex, setCurrentPhotoIndex] = React.useState(0);
  
  const nextPhoto = () => {
    if (currentPhotoIndex < user.photos.length - 1) {
      setCurrentPhotoIndex(currentPhotoIndex + 1);
    }
  };
  
  const prevPhoto = () => {
    if (currentPhotoIndex > 0) {
      setCurrentPhotoIndex(currentPhotoIndex - 1);
    }
  };
  
  return (
    <Pressable onPress={onPress} style={styles.container}>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: user.photos[currentPhotoIndex] }}
          style={styles.image}
          contentFit="cover"
          transition={300}
        />
        
        {/* Photo navigation zones */}
        <View style={styles.photoNavigation}>
          <Pressable style={styles.photoNavLeft} onPress={prevPhoto} />
          <Pressable style={styles.photoNavRight} onPress={nextPhoto} />
        </View>
        
        {/* Photo indicators */}
        <View style={styles.photoIndicators}>
          {user.photos.map((_, index) => (
            <View
              key={index}
              style={[
                styles.photoIndicator,
                index === currentPhotoIndex && styles.photoIndicatorActive,
              ]}
            />
          ))}
        </View>
        
        {/* Gradient overlay */}
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.3)', 'rgba(0,0,0,0.85)']}
          locations={[0, 0.5, 1]}
          style={styles.gradient}
        />
        
        {/* Verified badge */}
        {user.verificationStatus === 'verified' && (
          <View style={[styles.verifiedBadge, { backgroundColor: colors.primary }]}>
            <Ionicons name="shield-checkmark" size={14} color="#fff" />
            <Text style={styles.verifiedText}>Verified</Text>
          </View>
        )}
        
        {/* Compatibility score */}
        <View style={styles.compatibilityContainer}>
          <LinearGradient
            colors={Gradients.oceanBreeze}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.compatibilityBadge}
          >
            <Ionicons name="heart" size={14} color="#fff" />
            <Text style={styles.compatibilityScore}>{user.compatibilityScore}%</Text>
          </LinearGradient>
        </View>
        
        {/* User info */}
        <View style={styles.userInfo}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{user.name}</Text>
            <Text style={styles.age}>{user.age}</Text>
          </View>
          
          {user.occupation && (
            <View style={styles.infoRow}>
              <Ionicons name="briefcase-outline" size={14} color="rgba(255,255,255,0.8)" />
              <Text style={styles.infoText}>{user.occupation}</Text>
            </View>
          )}
          
          {user.distance !== undefined && (
            <View style={styles.infoRow}>
              <Ionicons name="location-outline" size={14} color="rgba(255,255,255,0.8)" />
              <Text style={styles.infoText}>{user.distance} miles away</Text>
            </View>
          )}
          
          {/* Shared interests */}
          {user.sharedInterests.length > 0 && (
            <View style={styles.sharedInterests}>
              <Ionicons name="flash" size={14} color={colors.accent} />
              <Text style={styles.sharedText}>
                {user.sharedInterests.length} shared interests
              </Text>
            </View>
          )}
          
          <Text style={styles.bio} numberOfLines={2}>{user.bio}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: SCREEN_WIDTH - 24,
    height: CARD_HEIGHT,
    borderRadius: 24,
    overflow: 'hidden',
  },
  imageContainer: {
    flex: 1,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  photoNavigation: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: 'row',
    zIndex: 1,
  },
  photoNavLeft: {
    flex: 1,
  },
  photoNavRight: {
    flex: 1,
  },
  photoIndicators: {
    position: 'absolute',
    top: 12,
    left: 12,
    right: 12,
    flexDirection: 'row',
    gap: 4,
    zIndex: 2,
  },
  photoIndicator: {
    flex: 1,
    height: 3,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.4)',
  },
  photoIndicatorActive: {
    backgroundColor: '#ffffff',
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  verifiedBadge: {
    position: 'absolute',
    top: 24,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    zIndex: 2,
  },
  verifiedText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  compatibilityContainer: {
    position: 'absolute',
    top: 24,
    left: 12,
    zIndex: 2,
  },
  compatibilityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  compatibilityScore: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 4,
  },
  userInfo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    zIndex: 2,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 8,
  },
  name: {
    fontSize: 28,
    fontWeight: '700',
    color: '#ffffff',
    marginRight: 8,
  },
  age: {
    fontSize: 24,
    fontWeight: '400',
    color: 'rgba(255,255,255,0.9)',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  infoText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    marginLeft: 6,
  },
  sharedInterests: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 8,
  },
  sharedText: {
    color: '#2dd4bf',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 4,
  },
  bio: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    lineHeight: 20,
    marginTop: 4,
  },
});