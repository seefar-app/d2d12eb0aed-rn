export interface User {
  id: string;
  email: string;
  phone?: string;
  name: string;
  age: number;
  photos: string[];
  bio: string;
  interests: Interest[];
  hobbies: string[];
  relationshipGoals: RelationshipGoal;
  verificationStatus: VerificationStatus;
  location: {
    latitude: number;
    longitude: number;
    city: string;
  };
  distance?: number;
  createdAt: Date;
  lastActive?: Date;
  occupation?: string;
  education?: string;
  height?: string;
  lifestyle?: string[];
  dealBreakers?: string[];
  prompts?: ProfilePrompt[];
}

export interface ProfilePrompt {
  id: string;
  question: string;
  answer: string;
}

export interface Match {
  id: string;
  userId1: string;
  userId2: string;
  compatibilityScore: number;
  matchedAt: Date;
  status: MatchStatus;
  sharedInterests: string[];
  conversationStarters: string[];
}

export type MatchStatus = 'pending' | 'accepted' | 'rejected';

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  text?: string;
  voiceUrl?: string;
  imageUrl?: string;
  timestamp: Date;
  readAt?: Date;
  conversationId: string;
  type: MessageType;
}

export type MessageType = 'text' | 'voice' | 'image' | 'gif' | 'icebreaker';

export interface Conversation {
  id: string;
  participants: string[];
  lastMessage?: Message;
  unreadCount: number;
  createdAt: Date;
  updatedAt: Date;
  matchId: string;
}

export interface Interest {
  id: string;
  name: string;
  category: InterestCategory;
  icon: string;
  emoji?: string;
}

export type InterestCategory = 
  | 'music'
  | 'sports'
  | 'arts'
  | 'food'
  | 'travel'
  | 'lifestyle'
  | 'entertainment'
  | 'tech'
  | 'outdoors'
  | 'wellness';

export interface Event {
  id: string;
  title: string;
  description: string;
  location: {
    address: string;
    latitude: number;
    longitude: number;
  };
  date: Date;
  time: string;
  attendees: string[];
  maxAttendees: number;
  image: string;
  createdBy: string;
  category: EventCategory;
  price?: number;
}

export type EventCategory = 
  | 'singles-mixer'
  | 'speed-dating'
  | 'group-hangout'
  | 'outdoor-activity'
  | 'workshop'
  | 'dinner';

export interface Report {
  id: string;
  reporterId: string;
  reportedUserId: string;
  reason: ReportReason;
  description?: string;
  status: ReportStatus;
  createdAt: Date;
}

export type ReportReason = 
  | 'fake-profile'
  | 'inappropriate-content'
  | 'harassment'
  | 'scam'
  | 'underage'
  | 'other';

export type ReportStatus = 'pending' | 'resolved' | 'dismissed';

export type VerificationStatus = 'unverified' | 'pending' | 'verified' | 'failed';

export type RelationshipGoal = 
  | 'long-term'
  | 'short-term'
  | 'casual'
  | 'friendship'
  | 'not-sure';

export interface NotificationSettings {
  matches: boolean;
  messages: boolean;
  likes: boolean;
  events: boolean;
  promotions: boolean;
}

export interface PrivacySettings {
  showDistance: boolean;
  showLastActive: boolean;
  showAge: boolean;
  incognitoMode: boolean;
}

export interface FilterPreferences {
  ageRange: [number, number];
  distanceRadius: number;
  relationshipGoals: RelationshipGoal[];
  verifiedOnly: boolean;
}

export interface DiscoveryCard extends User {
  compatibilityScore: number;
  compatibilityReasons: string[];
  sharedInterests: Interest[];
}

export interface Icebreaker {
  id: string;
  text: string;
  category: string;
}