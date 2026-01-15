import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView,
  Pressable,
  Dimensions,
  TextInput,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { 
  FadeInDown, 
  FadeInRight,
  SlideInRight,
  SlideOutLeft,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { InterestBadge } from '@/components/ui/InterestBadge';
import { INTERESTS } from '@/constants/Data';
import { Interest, RelationshipGoal } from '@/types';
import { Gradients } from '@/constants/Colors';

const { width } = Dimensions.get('window');

const STEPS = [
  { id: 'photos', title: 'Add Photos', subtitle: 'Show your best self' },
  { id: 'basics', title: 'Basic Info', subtitle: 'Tell us about yourself' },
  { id: 'interests', title: 'Your Interests', subtitle: 'Select at least 5 interests' },
  { id: 'goals', title: 'Relationship Goals', subtitle: "What are you looking for?" },
];

export default function OnboardingScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { updateProfile, completeOnboarding } = useStore();
  
  const [step, setStep] = useState(0);
  const [photos, setPhotos] = useState<string[]>([]);
  const [bio, setBio] = useState('');
  const [occupation, setOccupation] = useState('');
  const [education, setEducation] = useState('');
  const [selectedInterests, setSelectedInterests] = useState<Interest[]>([]);
  const [relationshipGoal, setRelationshipGoal] = useState<RelationshipGoal | null>(null);
  
  const currentStep = STEPS[step];
  
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [3, 4],
      quality: 0.8,
    });
    
    if (!result.canceled && result.assets[0]) {
      setPhotos([...photos, result.assets[0].uri]);
    }
  };
  
  const toggleInterest = (interest: Interest) => {
    if (selectedInterests.find(i => i.id === interest.id)) {
      setSelectedInterests(selectedInterests.filter(i => i.id !== interest.id));
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };
  
  const canProceed = () => {
    switch (step) {
      case 0:
        return photos.length >= 1;
      case 1:
        return bio.length >= 10;
      case 2:
        return selectedInterests.length >= 5;
      case 3:
        return relationshipGoal !== null;
      default:
        return false;
    }
  };
  
  const handleNext = () => {
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      // Complete onboarding
      updateProfile({
        photos,
        bio,
        occupation,
        education,
        interests: selectedInterests,
        relationshipGoals: relationshipGoal!,
      });
      completeOnboarding();
      router.replace('/(tabs)');
    }
  };
  
  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    } else {
      router.back();
    }
  };
  
  const relationshipGoals: { value: RelationshipGoal; label: string; emoji: string }[] = [
    { value: 'long-term', label: 'Long-term relationship', emoji: '💕' },
    { value: 'short-term', label: 'Short-term, open to more', emoji: '🌸' },
    { value: 'casual', label: 'Something casual', emoji: '🎉' },
    { value: 'friendship', label: 'New friends', emoji: '🤝' },
    { value: 'not-sure', label: 'Not sure yet', emoji: '🤔' },
  ];
  
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <Pressable onPress={handleBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </Pressable>
        
        {/* Progress bar */}
        <View style={styles.progressContainer}>
          {STEPS.map((_, index) => (
            <View
              key={index}
              style={[
                styles.progressBar,
                { backgroundColor: colors.backgroundTertiary },
              ]}
            >
              {index <= step && (
                <LinearGradient
                  colors={Gradients.oceanBreeze}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={StyleSheet.absoluteFillObject}
                />
              )}
            </View>
          ))}
        </View>
        
        <View style={styles.placeholder} />
      </View>
      
      {/* Title */}
      <Animated.View 
        key={`title-${step}`}
        entering={FadeInRight.duration(400)}
        style={styles.titleContainer}
      >
        <Text style={[styles.title, { color: colors.text }]}>{currentStep.title}</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>{currentStep.subtitle}</Text>
      </Animated.View>
      
      {/* Content */}
      <ScrollView 
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Step 0: Photos */}
        {step === 0 && (
          <Animated.View entering={FadeInDown.duration(400)}>
            <View style={styles.photosGrid}>
              {[0, 1, 2, 3, 4, 5].map((index) => (
                <Pressable
                  key={index}
                  onPress={!photos[index] ? pickImage : undefined}
                  style={[
                    styles.photoSlot,
                    { 
                      backgroundColor: colors.backgroundSecondary,
                      borderColor: colors.border,
                    },
                    index === 0 && styles.mainPhotoSlot,
                  ]}
                >
                  {photos[index] ? (
                    <>
                      <Image
                        source={{ uri: photos[index] }}
                        style={StyleSheet.absoluteFillObject}
                        contentFit="cover"
                      />
                      <Pressable 
                        onPress={() => setPhotos(photos.filter((_, i) => i !== index))}
                        style={styles.removePhoto}
                      >
                        <Ionicons name="close-circle" size={24} color="#ef4444" />
                      </Pressable>
                    </>
                  ) : (
                    <View style={styles.addPhotoContent}>
                      <Ionicons name="add-circle" size={32} color={colors.primary} />
                      {index === 0 && (
                        <Text style={[styles.addPhotoText, { color: colors.textSecondary }]}>
                          Main photo
                        </Text>
                      )}
                    </View>
                  )}
                </Pressable>
              ))}
            </View>
            <Text style={[styles.hint, { color: colors.textTertiary }]}>
              Add at least 1 photo. Profiles with 3+ photos get more matches!
            </Text>
          </Animated.View>
        )}
        
        {/* Step 1: Basic Info */}
        {step === 1 && (
          <Animated.View entering={FadeInDown.duration(400)}>
            <View style={[styles.bioContainer, { borderColor: colors.border }]}>
              <TextInput
                style={[styles.bioInput, { color: colors.text }]}
                placeholder="Write a bit about yourself..."
                placeholderTextColor={colors.textTertiary}
                value={bio}
                onChangeText={setBio}
                multiline
                maxLength={500}
                textAlignVertical="top"
              />
              <Text style={[styles.charCount, { color: colors.textTertiary }]}>
                {bio.length}/500
              </Text>
            </View>
            
            <Input
              label="Occupation"
              placeholder="What do you do?"
              value={occupation}
              onChangeText={setOccupation}
              leftIcon="briefcase-outline"
            />
            
            <Input
              label="Education"
              placeholder="Where did you study?"
              value={education}
              onChangeText={setEducation}
              leftIcon="school-outline"
            />
          </Animated.View>
        )}
        
        {/* Step 2: Interests */}
        {step === 2 && (
          <Animated.View entering={FadeInDown.duration(400)}>
            <View style={styles.interestsGrid}>
              {INTERESTS.map((interest) => (
                <InterestBadge
                  key={interest.id}
                  interest={interest}
                  selected={selectedInterests.some(i => i.id === interest.id)}
                  onPress={() => toggleInterest(interest)}
                />
              ))}
            </View>
            <Text style={[styles.hint, { color: colors.textTertiary }]}>
              {selectedInterests.length}/5 selected (minimum 5)
            </Text>
          </Animated.View>
        )}
        
        {/* Step 3: Relationship Goals */}
        {step === 3 && (
          <Animated.View entering={FadeInDown.duration(400)}>
            {relationshipGoals.map((goal) => (
              <Pressable
                key={goal.value}
                onPress={() => setRelationshipGoal(goal.value)}
                style={[
                  styles.goalOption,
                  { 
                    backgroundColor: colors.backgroundSecondary,
                    borderColor: relationshipGoal === goal.value ? colors.primary : colors.border,
                    borderWidth: relationshipGoal === goal.value ? 2 : 1,
                  },
                ]}
              >
                <Text style={styles.goalEmoji}>{goal.emoji}</Text>
                <Text style={[styles.goalLabel, { color: colors.text }]}>{goal.label}</Text>
                {relationshipGoal === goal.value && (
                  <Ionicons name="checkmark-circle" size={24} color={colors.primary} />
                )}
              </Pressable>
            ))}
          </Animated.View>
        )}
      </ScrollView>
      
      {/* Footer */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
        <Button
          title={step === STEPS.length - 1 ? "Start Matching" : "Continue"}
          onPress={handleNext}
          variant="gradient"
          size="lg"
          fullWidth
          disabled={!canProceed()}
          icon={step === STEPS.length - 1 ? "heart" : "arrow-forward"}
          iconPosition="right"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  backButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressContainer: {
    flex: 1,
    flexDirection: 'row',
    gap: 8,
    marginHorizontal: 8,
  },
  progressBar: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  placeholder: {
    width: 44,
  },
  titleContainer: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  photosGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 16,
  },
  photoSlot: {
    width: (width - 48 - 24) / 3,
    aspectRatio: 3 / 4,
    borderRadius: 12,
    borderWidth: 2,
    borderStyle: 'dashed',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mainPhotoSlot: {
    width: (width - 48 - 12) / 3 * 2 + 12,
  },
  addPhotoContent: {
    alignItems: 'center',
  },
  addPhotoText: {
    fontSize: 12,
    marginTop: 4,
  },
  removePhoto: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#ffffff',
    borderRadius: 12,
  },
  hint: {
    fontSize: 13,
    textAlign: 'center',
    marginTop: 8,
  },
  bioContainer: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 16,
    marginBottom: 24,
    minHeight: 150,
  },
  bioInput: {
    fontSize: 16,
    lineHeight: 24,
    flex: 1,
  },
  charCount: {
    fontSize: 12,
    textAlign: 'right',
    marginTop: 8,
  },
  interestsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  goalOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
  },
  goalEmoji: {
    fontSize: 24,
    marginRight: 12,
  },
  goalLabel: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
  },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 16,
  },
});