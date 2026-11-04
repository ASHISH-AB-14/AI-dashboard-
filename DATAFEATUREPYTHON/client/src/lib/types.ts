export type Language = 'English' | 'Hindi' | 'Kannada' | 'Nepali';
export type Channel = 'WhatsApp' | 'Email' | 'Voice';
export type Sender = 'user' | 'system' | 'agent';

export interface Message {
  id: string;
  sender: Sender;
  content: string;
  type: 'text' | 'audio';
  timestamp: string;
  translation?: string; // English translation for non-English messages
}

export interface User {
  id: string;
  name: string;
  role: 'Employer' | 'Maid';
  phone: string;
  email?: string;
  preferredLanguage: Language;
  avatar?: string;
}

export interface Conversation {
  id: string;
  user: User;
  channel: Channel;
  status: 'active' | 'pending' | 'resolved';
  lastMessageAt: string;
  messages: Message[];
  aiAnalysis: {
    intent: string;
    sentiment: 'Positive' | 'Neutral' | 'Negative';
    confidence: number;
    suggestedReply?: string;
  };
}
