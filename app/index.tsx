import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, ImageBackground } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSpring,
  FadeInDown,
  FadeInUp,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/Button';
import { Gradients } from '@/constants/Colors';

const { width, height } = Dimensions.get('window');

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();
  const { isAuthenticated, isOnboarded } = useStore();
  
  const logoScale = useSharedValue(0);
  const logoOpacity = useSharedValue(0);
  
  useEffect(() => {
    logoScale.value = withSpring(1, { damping: 12 });
    logoOpacity.value = withTiming(1, { duration: 600 });
    
    // Check auth state after animation
    const timer = setTimeout(() => {
      if (isAuthenticated && isOnboarded) {
        router.replace('/(tabs)');
      }
    }, 2000);
    
    return () => clearTimeout(timer);
  }, [isAuthenticated, isOnboarded]);
  
  const logoAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: logoScale.value }],
    opacity: logoOpacity.value,
  }));
  
  const handleGetStarted = () => {
    router.push('/(auth)/signup');
  };
  
  const handleLogin = () => {
    router.push('/(auth)/login');
  };
  
  return (
    <ImageBackground
      source={{ uri: 'https://source.unsplash.com/featured/1200x1800/?couple,happy,love' }}
      style={styles.container}
    >
      <LinearGradient
        colors={['rgba(6, 182, 212, 0.3)', 'rgba(14, 165, 233, 0.5)', 'rgba(2, 132, 199, 0.95)']}
        style={StyleSheet.absoluteFillObject}
      />
      
      <View style={[styles.content, { paddingTop: insets.top + 60 }]}>
        {/* Logo */}
        <Animated.View style={[styles.logoContainer, logoAnimatedStyle]}>
          <LinearGradient
            colors={['#ffffff', '#e0f2fe']}
            style={styles.logoGradient}
          >
            <Ionicons name="heart" size={48} color="#06b6d4" />
          </LinearGradient>
        </Animated.View>
        
        {/* Brand Name */}
        <Animated.Text 
          entering={FadeInUp.delay(400).duration(600)}
          style={styles.brandName}
        >
          OceanBreeze
        </Animated.Text>
        
        <Animated.Text 
          entering={FadeInUp.delay(500).duration(600)}
          style={styles.tagline}
        >
          Where meaningful connections begin
        </Animated.Text>
      </View>
      
      {/* Features */}
      <Animated.View 
        entering={FadeInDown.delay(600).duration(600)}
        style={styles.features}
      >
        <FeatureItem 
          icon="shield-checkmark" 
          text="Verified profiles you can trust"
          delay={700}
        />
        <FeatureItem 
          icon="flash" 
          text="Smart matching based on interests"
          delay={800}
        />
        <FeatureItem 
          icon="heart-circle" 
          text="Meaningful connections, not swipes"
          delay={900}
        />
      </Animated.View>
      
      {/* Action Buttons */}
      <Animated.View 
        entering={FadeInDown.delay(1000).duration(600)}
        style={[styles.actions, { paddingBottom: insets.bottom + 20 }]}
      >
        <Button
          title="Get Started"
          onPress={handleGetStarted}
          variant="primary"
          size="lg"
          fullWidth
          style={styles.primaryButton}
        />
        
        <Button
          title="I already have an account"
          onPress={handleLogin}
          variant="ghost"
          size="lg"
          fullWidth
          textStyle={styles.loginButtonText}
        />
      </Animated.View>
    </ImageBackground>
  );
}

function FeatureItem({ icon, text, delay }: { icon: keyof typeof Ionicons.glyphMap; text: string; delay: number }) {
  return (
    <Animated.View 
      entering={FadeInDown.delay(delay).duration(400)}
      style={styles.featureItem}
    >
      <View style={styles.featureIcon}>
        <Ionicons name={icon} size={20} color="#06b6d4" />
      </View>
      <Text style={styles.featureText}>{text}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  logoContainer: {
    marginBottom: 20,
  },
  logoGradient: {
    width: 100,
    height: 100,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
  brandName: {
    fontSize: 42,
    fontWeight: '800',
    color: '#ffffff',
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  tagline: {
    fontSize: 18,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 8,
    textAlign: 'center',
  },
  features: {
    paddingHorizontal: 32,
    marginBottom: 20,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  featureIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.95)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  featureText: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: '500',
    flex: 1,
  },
  actions: {
    paddingHorizontal: 24,
    gap: 12,
  },
  primaryButton: {
    backgroundColor: '#ffffff',
  },
  loginButtonText: {
    color: '#ffffff',
  },
});