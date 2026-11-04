import { Conversation } from './types';

export const mockConversations: Conversation[] = [
  {
    id: 'c1',
    user: {
      id: 'u1',
      name: 'Ramesh Kumar',
      role: 'Maid',
      phone: '+91 98765 43210',
      preferredLanguage: 'Hindi',
      avatar: 'RK'
    },
    channel: 'WhatsApp',
    status: 'active',
    lastMessageAt: '10:42 AM',
    messages: [
      {
        id: 'm1',
        sender: 'user',
        content: 'नमस्ते सर, क्या मैं कल छुट्टी ले सकता हूँ? मेरी तबीयत ठीक नहीं है।',
        type: 'text',
        timestamp: '10:40 AM',
        translation: 'Hello sir, can I take leave tomorrow? I am not feeling well.'
      },
      {
        id: 'm2',
        sender: 'system',
        content: 'System acknowledged receipt.',
        type: 'text',
        timestamp: '10:40 AM'
      }
    ],
    aiAnalysis: {
      intent: 'Leave Request',
      sentiment: 'Neutral',
      confidence: 0.98,
      suggestedReply: 'नमस्ते रमेश, आपकी छुट्टी की अर्जी मिल गई है। अपना ध्यान रखें। (Hello Ramesh, your leave request is received. Take care.)'
    }
  },
  {
    id: 'c2',
    user: {
      id: 'u2',
      name: 'Sarah Jenkins',
      role: 'Employer',
      phone: '+91 98765 12345',
      email: 'sarah.j@example.com',
      preferredLanguage: 'English',
      avatar: 'SJ'
    },
    channel: 'Email',
    status: 'pending',
    lastMessageAt: '09:15 AM',
    messages: [
      {
        id: 'm3',
        sender: 'user',
        content: 'We need a replacement for our cook starting next Monday. Is that possible?',
        type: 'text',
        timestamp: '09:15 AM'
      }
    ],
    aiAnalysis: {
      intent: 'Replacement Request',
      sentiment: 'Neutral',
      confidence: 0.95,
      suggestedReply: 'Hi Sarah, we have received your request for a cook replacement. Our team will send you profiles of available candidates by EOD tomorrow.'
    }
  },
  {
    id: 'c3',
    user: {
      id: 'u3',
      name: 'Lakshmi Devi',
      role: 'Maid',
      phone: '+91 99887 76655',
      preferredLanguage: 'Kannada',
      avatar: 'LD'
    },
    channel: 'Voice',
    status: 'active',
    lastMessageAt: 'Yesterday',
    messages: [
      {
        id: 'm4',
        sender: 'user',
        content: 'Voice Message (0:15)',
        type: 'audio',
        timestamp: 'Yesterday',
        translation: 'My salary has not been credited yet. When will I get it?'
      }
    ],
    aiAnalysis: {
      intent: 'Salary Inquiry',
      sentiment: 'Negative',
      confidence: 0.88,
      suggestedReply: 'ನಮಸ್ತೆ ಲಕ್ಷ್ಮಿ, ನಿಮ್ಮ ಸಂಬಳವನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಲಾಗುತ್ತಿದೆ. ಇದು 24 ಗಂಟೆಗಳ ಒಳಗೆ ನಿಮ್ಮ ಖಾತೆಗೆ ಜಮಾ ಆಗಲಿದೆ. (Hello Lakshmi, your salary is being processed. It will be credited within 24 hours.)'
    }
  }
];

export const mockStats = {
  activeConversations: 124,
  aiAutomationRate: 87,
  avgResponseTime: '1.2s',
  sentimentScore: 4.2
};
