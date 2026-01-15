import React, { useState, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Dimensions,
  Pressable,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Animated, { 
  FadeIn,
  FadeInDown,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { DiscoveryCard } from '@/components/shared/DiscoveryCard';
import { SwipeButtons } from '@/components/shared/SwipeButtons';
import { EmptyState } from '@/components/ui/EmptyState';
import { Gradients } from '@/constants/Colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.25;

export default function DiscoverScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { 
    discoveryCards, 
    currentCardIndex, 
    likeUser, 
    passUser, 
    superLikeUser,
    undoLastAction,
    refreshDiscovery,
  } = useStore();
  
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const cardRotate = useSharedValue(0);
  
  const currentCard = discoveryCards[currentCardIndex];
  const nextCard = discoveryCards[currentCardIndex + 1];
  
  const handleLike = () => {
    if (currentCard) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      likeUser(currentCard.id);
    }
  };
  
  const handlePass = () => {
    if (currentCard) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      passUser(currentCard.id);
    }
  };
  
  const handleSuperLike = () => {
    if (currentCard) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      superLikeUser(currentCard.id);
    }
  };
  
  const handleViewProfile = () => {
    if (currentCard) {
      router.push(`/profile/${currentCard.id}`);
    }
  };
  
  const gesture = Gesture.Pan()
    .onUpdate((event) => {
      translateX.value = event.translationX;
      translateY.value = event.translationY * 0.5;
      cardRotate.value = (event.translationX / SCREEN_WIDTH) * 15;
    })
    .onEnd((event) => {
      if (Math.abs(event.translationX) > SWIPE_THRESHOLD) {
        const direction = event.translationX > 0 ? 'right' : 'left';
        translateX.value = withSpring(direction === 'right' ? SCREEN_WIDTH * 1.5 : -SCREEN_WIDTH * 1.5);
        
        if (direction === 'right') {
          runOnJS(handleLike)();
        } else {
          runOnJS(handlePass)();
        }
      } else {
        translateX.value = withSpring(0);
        translateY.value = withSpring(0);
        cardRotate.value = withSpring(0);
      }
    });
  
  const cardAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { rotate: `${cardRotate.value}deg` },
    ],
  }));
  
  const likeOverlayStyle = useAnimatedStyle(() => ({
    opacity: translateX.value > 0 ? Math.min(translateX.value / 100, 1) : 0,
  }));
  
  const passOverlayStyle = useAnimatedStyle(() => ({
    opacity: translateX.value < 0 ? Math.min(Math.abs(translateX.value) / 100, 1) : 0,
  }));
  
  const noMoreCards = currentCardIndex >= discoveryCards.length;
  
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <LinearGradient
          colors={Gradients.oceanBreeze}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.headerGradient}
        >
          <View style={styles.headerContent}>
            <View style={styles.logoContainer}>
              <Ionicons name="heart" size={24} color="#ffffff" />
              <Text style={styles.logoText}>OceanBreeze</Text>
            </View>
            
            <View style={styles.headerActions}>
              <Pressable 
                style={styles.headerButton}
                onPress={() => router.push('/events')}
              >
                <Ionicons name="calendar" size={24} color="#ffffff" />
              </Pressable>
              <Pressable style={styles.headerButton}>
                <Ionicons name="options" size={24} color="#ffffff" />
              </Pressable>
            </View>
          </View>
        </LinearGradient>
      </View>
      
      {/* Cards */}
      <View style={styles.cardsContainer}>
        {noMoreCards ? (
          <EmptyState
            icon="heart-outline"
            title="No More Profiles"
            description="You've seen all available profiles. Check back later for new matches!"
            actionLabel="Refresh"
            onAction={refreshDiscovery}
          />
        ) : (
          <>
            {/* Next Card (behind) */}
            {nextCard && (
              <View style={[styles.cardWrapper, { transform: [{ scale: 0.95 }], opacity: 0.7 }]}>
                <DiscoveryCard user={nextCard} />
              </View>
            )}
            
            {/* Current Card */}
            {currentCard && (
              <GestureDetector gesture={gesture}>
                <Animated.View style={[styles.cardWrapper, cardAnimatedStyle]}>
                  <DiscoveryCard user={currentCard} onPress={handleViewProfile} />
                  
                  {/* Like Overlay */}
                  <Animated.View style={[styles.swipeOverlay, styles.likeOverlay, likeOverlayStyle]}>
                    <View style={[styles.swipeLabel, { borderColor: '#10b981' }]}>
                      <Text style={[styles.swipeLabelText, { color: '#10b981' }]}>LIKE</Text>
                    </View>
                  </Animated.View>
                  
                  {/* Pass Overlay */}
                  <Animated.View style={[styles.swipeOverlay, styles.passOverlay, passOverlayStyle]}>
                    <View style={[styles.swipeLabel, { borderColor: '#ef4444' }]}>
                      <Text style={[styles.swipeLabelText, { color: '#ef4444' }]}>NOPE</Text>
                    </View>
                  </Animated.View>
                </Animated.View>
              </GestureDetector>
            )}
          </>
        )}
      </View>
      
      {/* Action Buttons */}
      {!noMoreCards && (
        <Animated.View entering={FadeInDown.delay(200).duration(400)} style={styles.buttonsContainer}>
          <SwipeButtons
            onPass={handlePass}
            onLike={handleLike}
            onSuperLike={handleSuperLike}
            onUndo={currentCardIndex > 0 ? undoLastAction : undefined}
          />
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  headerGradient: {
    paddingBottom: 16,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#ffffff',
    marginLeft: 8,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardsContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 100,
  },
  cardWrapper: {
    position: 'absolute',
  },
  swipeOverlay: {
    ...StyleSheet.absoluteFillObject,
    padding: 20,
    borderRadius: 24,
  },
  likeOverlay: {
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  },
  passOverlay: {
    alignItems: 'flex-end',
    justifyContent: 'flex-start',
  },
  swipeLabel: {
    borderWidth: 4,
    borderRadius: 8,
    padding: 8,
    paddingHorizontal: 16,
    transform: [{ rotate: '-20deg' }],
  },
  swipeLabelText: {
    fontSize: 32,
    fontWeight: '800',
  },
  buttonsContainer: {
    paddingBottom: 100,
  },
});