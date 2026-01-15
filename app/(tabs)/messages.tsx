import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList,
  Pressable,
  RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { ConversationItem } from '@/components/shared/ConversationItem';
import { Avatar } from '@/components/ui/Avatar';
import { EmptyState } from '@/components/ui/EmptyState';
import { Gradients } from '@/constants/Colors';

export default function MessagesScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { conversations, matches, getUserById } = useStore();
  const [refreshing, setRefreshing] = React.useState(false);
  
  const onRefresh = async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRefreshing(false);
  };
  
  // Get new matches (matches without conversations yet or empty conversations)
  const newMatches = matches.filter(match => {
    const conv = conversations.find(c => c.matchId === match.id);
    return !conv || !conv.lastMessage;
  });
  
  // Get active conversations (those with messages)
  const activeConversations = conversations.filter(c => c.lastMessage);
  
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <LinearGradient
        colors={Gradients.oceanBreeze}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[styles.header, { paddingTop: insets.top + 12 }]}
      >
        <Text style={styles.headerTitle}>Messages</Text>
        <Pressable style={styles.headerButton}>
          <Ionicons name="search" size={24} color="#ffffff" />
        </Pressable>
      </LinearGradient>
      
      <FlatList
        data={activeConversations}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <Animated.View entering={FadeInDown.delay(index * 50).duration(400)}>
            <ConversationItem conversation={item} />
          </Animated.View>
        )}
        ListHeaderComponent={() => (
          <>
            {/* New Matches Section */}
            {newMatches.length > 0 && (
              <View style={styles.newMatchesSection}>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>
                  New Matches
                </Text>
                <FlatList
                  horizontal
                  data={newMatches}
                  keyExtractor={(item) => item.id}
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.newMatchesList}
                  renderItem={({ item, index }) => {
                    const otherUserId = item.userId1 === 'current-user' ? item.userId2 : item.userId1;
                    const user = getUserById(otherUserId);
                    if (!user) return null;
                    
                    return (
                      <Animated.View entering={FadeInDown.delay(index * 100).duration(400)}>
                        <Pressable
                          onPress={() => router.push(`/chat/${otherUserId}`)}
                          style={styles.newMatchItem}
                        >
                          <View style={styles.newMatchAvatarContainer}>
                            <LinearGradient
                              colors={Gradients.roseSunset}
                              style={styles.newMatchGradient}
                            >
                              <Avatar
                                source={user.photos[0]}
                                name={user.name}
                                size="lg"
                              />
                            </LinearGradient>
                          </View>
                          <Text 
                            style={[styles.newMatchName, { color: colors.text }]}
                            numberOfLines={1}
                          >
                            {user.name.split(' ')[0]}
                          </Text>
                        </Pressable>
                      </Animated.View>
                    );
                  }}
                />
              </View>
            )}
            
            {/* Messages Header */}
            {activeConversations.length > 0 && (
              <Text style={[styles.sectionTitle, styles.messagesTitle, { color: colors.text }]}>
                Messages
              </Text>
            )}
          </>
        )}
        ListEmptyComponent={() => (
          activeConversations.length === 0 && newMatches.length === 0 ? (
            <EmptyState
              icon="chatbubbles-outline"
              title="No Messages Yet"
              description="When you match with someone, you can start chatting here!"
              actionLabel="Start Discovering"
              onAction={() => router.push('/(tabs)')}
            />
          ) : null
        )}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
          />
        }
        contentContainerStyle={styles.listContent}
      />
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
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#ffffff',
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  listContent: {
    flexGrow: 1,
  },
  newMatchesSection: {
    paddingTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  messagesTitle: {
    marginTop: 24,
  },
  newMatchesList: {
    paddingHorizontal: 16,
  },
  newMatchItem: {
    alignItems: 'center',
    marginHorizontal: 6,
    width: 80,
  },
  newMatchAvatarContainer: {
    marginBottom: 8,
  },
  newMatchGradient: {
    padding: 3,
    borderRadius: 40,
  },
  newMatchName: {
    fontSize: 13,
    fontWeight: '500',
    textAlign: 'center',
  },
});