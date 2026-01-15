import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { useTheme } from '@/hooks/useTheme';
import { Gradients } from '@/constants/Colors';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface SwipeButtonsProps {
  onPass: () => void;
  onLike: () => void;
  onSuperLike: () => void;
  onUndo?: () => void;
}

export function SwipeButtons({ onPass, onLike, onSuperLike, onUndo }: SwipeButtonsProps) {
  const { colors } = useTheme();
  
  const createButtonAnimation = () => {
    const scale = useSharedValue(1);
    
    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ scale: withSpring(scale.value) }],
    }));
    
    const handlePressIn = () => {
      scale.value = 0.9;
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    };
    
    const handlePressOut = () => {
      scale.value = 1;
    };
    
    return { animatedStyle, handlePressIn, handlePressOut };
  };
  
  const passButton = createButtonAnimation();
  const likeButton = createButtonAnimation();
  const superLikeButton = createButtonAnimation();
  const undoButton = createButtonAnimation();
  
  return (
    <View style={styles.container}>
      {onUndo && (
        <AnimatedPressable
          onPress={onUndo}
          onPressIn={undoButton.handlePressIn}
          onPressOut={undoButton.handlePressOut}
          style={[styles.smallButton, undoButton.animatedStyle, { backgroundColor: colors.backgroundSecondary }]}
        >
          <Ionicons name="refresh" size={22} color={colors.warning} />
        </AnimatedPressable>
      )}
      
      <AnimatedPressable
        onPress={onPass}
        onPressIn={passButton.handlePressIn}
        onPressOut={passButton.handlePressOut}
        style={[styles.button, passButton.animatedStyle, { backgroundColor: colors.card, borderColor: colors.error }]}
      >
        <Ionicons name="close" size={32} color={colors.error} />
      </AnimatedPressable>
      
      <AnimatedPressable
        onPress={onSuperLike}
        onPressIn={superLikeButton.handlePressIn}
        onPressOut={superLikeButton.handlePressOut}
        style={[styles.smallButton, superLikeButton.animatedStyle]}
      >
        <LinearGradient
          colors={Gradients.oceanBreeze}
          style={styles.gradientButton}
        >
          <Ionicons name="star" size={22} color="#ffffff" />
        </LinearGradient>
      </AnimatedPressable>
      
      <AnimatedPressable
        onPress={onLike}
        onPressIn={likeButton.handlePressIn}
        onPressOut={likeButton.handlePressOut}
        style={[styles.button, likeButton.animatedStyle]}
      >
        <LinearGradient
          colors={['#f43f5e', '#ec4899']}
          style={styles.likeGradient}
        >
          <Ionicons name="heart" size={32} color="#ffffff" />
        </LinearGradient>
      </AnimatedPressable>
      
      <AnimatedPressable
        onPress={() => {}}
        style={[styles.smallButton, { backgroundColor: colors.backgroundSecondary }]}
      >
        <Ionicons name="flash" size={22} color={colors.primary} />
      </AnimatedPressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 16,
  },
  button: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
    borderWidth: 2,
  },
  smallButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  gradientButton: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  likeGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
});