import { create } from 'zustand';
import { 
  User, 
  Match, 
  Conversation, 
  Message, 
  Event, 
  DiscoveryCard,
  FilterPreferences,
  NotificationSettings,
  PrivacySettings,
  Interest,
} from '@/types';
import { 
  MOCK_CURRENT_USER, 
  MOCK_USERS, 
  MOCK_MATCHES, 
  MOCK_CONVERSATIONS, 
  MOCK_MESSAGES,
  MOCK_EVENTS,
  INTERESTS,
} from '@/constants/Data';

interface AppState {
  // User
  currentUser: User | null;
  isAuthenticated: boolean;
  isOnboarded: boolean;
  
  // Discovery
  discoveryCards: DiscoveryCard[];
  currentCardIndex: number;
  likedUsers: string[];
  passedUsers: string[];
  
  // Matches & Conversations
  matches: Match[];
  conversations: Conversation[];
  messages: Record<string, Message[]>;
  
  // Events
  events: Event[];
  
  // Settings
  filterPreferences: FilterPreferences;
  notificationSettings: NotificationSettings;
  privacySettings: PrivacySettings;
  
  // UI State
  isLoading: boolean;
  
  // Actions
  setCurrentUser: (user: User | null) => void;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (data: Partial<User>) => Promise<boolean>;
  logout: () => void;
  completeOnboarding: () => void;
  
  // Discovery Actions
  likeUser: (userId: string) => void;
  passUser: (userId: string) => void;
  superLikeUser: (userId: string) => void;
  undoLastAction: () => void;
  refreshDiscovery: () => void;
  
  // Message Actions
  sendMessage: (conversationId: string, text: string) => void;
  markAsRead: (conversationId: string) => void;
  
  // Event Actions
  rsvpEvent: (eventId: string) => void;
  cancelRsvp: (eventId: string) => void;
  
  // Settings Actions
  updateFilterPreferences: (prefs: Partial<FilterPreferences>) => void;
  updateNotificationSettings: (settings: Partial<NotificationSettings>) => void;
  updatePrivacySettings: (settings: Partial<PrivacySettings>) => void;
  updateProfile: (data: Partial<User>) => void;
  
  // Utility
  getUserById: (userId: string) => DiscoveryCard | User | undefined;
  getConversationByUserId: (userId: string) => Conversation | undefined;
}

export const useStore = create<AppState>((set, get) => ({
  // Initial State
  currentUser: null,
  isAuthenticated: false,
  isOnboarded: false,
  
  discoveryCards: MOCK_USERS,
  currentCardIndex: 0,
  likedUsers: [],
  passedUsers: [],
  
  matches: MOCK_MATCHES,
  conversations: MOCK_CONVERSATIONS,
  messages: MOCK_MESSAGES,
  
  events: MOCK_EVENTS,
  
  filterPreferences: {
    ageRange: [21, 35],
    distanceRadius: 25,
    relationshipGoals: ['long-term'],
    verifiedOnly: false,
  },
  
  notificationSettings: {
    matches: true,
    messages: true,
    likes: true,
    events: true,
    promotions: false,
  },
  
  privacySettings: {
    showDistance: true,
    showLastActive: true,
    showAge: true,
    incognitoMode: false,
  },
  
  isLoading: false,
  
  // Actions
  setCurrentUser: (user) => set({ currentUser: user }),
  
  login: async (email, password) => {
    set({ isLoading: true });
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    set({ 
      currentUser: MOCK_CURRENT_USER, 
      isAuthenticated: true, 
      isOnboarded: true,
      isLoading: false 
    });
    return true;
  },
  
  signup: async (data) => {
    set({ isLoading: true });
    await new Promise(resolve => setTimeout(resolve, 1000));
    const newUser: User = {
      ...MOCK_CURRENT_USER,
      ...data,
      id: 'new-user-' + Date.now(),
      createdAt: new Date(),
    };
    set({ 
      currentUser: newUser, 
      isAuthenticated: true,
      isOnboarded: false,
      isLoading: false 
    });
    return true;
  },
  
  logout: () => set({ 
    currentUser: null, 
    isAuthenticated: false,
    isOnboarded: false,
  }),
  
  completeOnboarding: () => set({ isOnboarded: true }),
  
  likeUser: (userId) => {
    const { likedUsers, discoveryCards, currentCardIndex, matches, conversations } = get();
    const likedUser = discoveryCards.find(u => u.id === userId);
    
    set({ 
      likedUsers: [...likedUsers, userId],
      currentCardIndex: currentCardIndex + 1,
    });
    
    // Simulate match (50% chance for demo)
    if (likedUser && Math.random() > 0.5) {
      const newMatch: Match = {
        id: 'match-' + Date.now(),
        userId1: 'current-user',
        userId2: userId,
        compatibilityScore: likedUser.compatibilityScore,
        matchedAt: new Date(),
        status: 'accepted',
        sharedInterests: likedUser.sharedInterests.map(i => i.name),
        conversationStarters: [
          `You both love ${likedUser.sharedInterests[0]?.name || 'adventure'}!`,
        ],
      };
      
      const newConversation: Conversation = {
        id: 'conv-' + Date.now(),
        participants: ['current-user', userId],
        unreadCount: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
        matchId: newMatch.id,
      };
      
      set({
        matches: [...matches, newMatch],
        conversations: [...conversations, newConversation],
      });
    }
  },
  
  passUser: (userId) => {
    const { passedUsers, currentCardIndex } = get();
    set({ 
      passedUsers: [...passedUsers, userId],
      currentCardIndex: currentCardIndex + 1,
    });
  },
  
  superLikeUser: (userId) => {
    get().likeUser(userId);
  },
  
  undoLastAction: () => {
    const { currentCardIndex, likedUsers, passedUsers } = get();
    if (currentCardIndex > 0) {
      const lastLiked = likedUsers[likedUsers.length - 1];
      const lastPassed = passedUsers[passedUsers.length - 1];
      
      set({
        currentCardIndex: currentCardIndex - 1,
        likedUsers: lastLiked ? likedUsers.slice(0, -1) : likedUsers,
        passedUsers: lastPassed ? passedUsers.slice(0, -1) : passedUsers,
      });
    }
  },
  
  refreshDiscovery: () => {
    set({ 
      currentCardIndex: 0,
      discoveryCards: [...MOCK_USERS].sort(() => Math.random() - 0.5),
    });
  },
  
  sendMessage: (conversationId, text) => {
    const { messages, conversations, currentUser } = get();
    const conversation = conversations.find(c => c.id === conversationId);
    if (!conversation || !currentUser) return;
    
    const receiverId = conversation.participants.find(p => p !== currentUser.id) || '';
    
    const newMessage: Message = {
      id: 'msg-' + Date.now(),
      senderId: currentUser.id,
      receiverId,
      text,
      timestamp: new Date(),
      conversationId,
      type: 'text',
    };
    
    const conversationMessages = messages[conversationId] || [];
    
    set({
      messages: {
        ...messages,
        [conversationId]: [...conversationMessages, newMessage],
      },
      conversations: conversations.map(c => 
        c.id === conversationId 
          ? { ...c, lastMessage: newMessage, updatedAt: new Date() }
          : c
      ),
    });
  },
  
  markAsRead: (conversationId) => {
    const { conversations } = get();
    set({
      conversations: conversations.map(c =>
        c.id === conversationId ? { ...c, unreadCount: 0 } : c
      ),
    });
  },
  
  rsvpEvent: (eventId) => {
    const { events, currentUser } = get();
    if (!currentUser) return;
    
    set({
      events: events.map(e =>
        e.id === eventId && !e.attendees.includes(currentUser.id)
          ? { ...e, attendees: [...e.attendees, currentUser.id] }
          : e
      ),
    });
  },
  
  cancelRsvp: (eventId) => {
    const { events, currentUser } = get();
    if (!currentUser) return;
    
    set({
      events: events.map(e =>
        e.id === eventId
          ? { ...e, attendees: e.attendees.filter(a => a !== currentUser.id) }
          : e
      ),
    });
  },
  
  updateFilterPreferences: (prefs) => {
    const { filterPreferences } = get();
    set({ filterPreferences: { ...filterPreferences, ...prefs } });
  },
  
  updateNotificationSettings: (settings) => {
    const { notificationSettings } = get();
    set({ notificationSettings: { ...notificationSettings, ...settings } });
  },
  
  updatePrivacySettings: (settings) => {
    const { privacySettings } = get();
    set({ privacySettings: { ...privacySettings, ...settings } });
  },
  
  updateProfile: (data) => {
    const { currentUser } = get();
    if (currentUser) {
      set({ currentUser: { ...currentUser, ...data } });
    }
  },
  
  getUserById: (userId) => {
    const { discoveryCards, currentUser } = get();
    if (userId === 'current-user' || userId === currentUser?.id) {
      return currentUser as User;
    }
    return discoveryCards.find(u => u.id === userId);
  },
  
  getConversationByUserId: (userId) => {
    const { conversations } = get();
    return conversations.find(c => c.participants.includes(userId));
  },
}));