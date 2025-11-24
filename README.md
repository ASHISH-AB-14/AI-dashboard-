# GharPey Unified AI Command Centre

A intelligent, multilingual communication management platform for WhatsApp, Email, and Voice interactions with AI-driven intent detection, sentiment analysis, and automated response suggestions.

## Overview

GharPey Command Centre is a unified inbox dashboard that consolidates all domestic worker communications (WhatsApp text, WhatsApp voice, and Email) into a single interface. Built with AI intelligence, it automatically:

- **Detects Intent** - Understands what users are asking (Leave Request, Salary Inquiry, Replacement Request, etc.)
- **Analyzes Sentiment** - Classifies emotions (Positive, Neutral, Negative)
- **Detects Language** - Identifies the language of incoming messages
- **Suggests Replies** - Generates contextual, professional responses in the original language
- **Translates Content** - Automatically translates messages between Kannada, Hindi, Nepali, and English

## Features

### 📱 Unified Inbox
- Consolidated view of all WhatsApp, Email, and Voice conversations
- Real-time message synchronization across channels
- Conversation status tracking (active, pending, resolved)
- Filter by channel, user role, or status

### 🤖 AI Intelligence Panel
- **Intent Detection** - Automatic classification of user requests
- **Sentiment Analysis** - Emotional tone detection (Positive/Neutral/Negative)
- **Language Detection** - Support for 4+ languages
- **Smart Suggestions** - AI-generated replies based on conversation context
- **Confidence Scoring** - Reliability metrics for each analysis

### 🌐 Multilingual Support
- **Kannada, Hindi, Nepali, English** fully supported
- Auto-detection of message language
- Native language replies with English fallback
- Seamless translation between languages

### 📊 Dashboard & Analytics
- Active conversation count
- AI automation rate (% automated responses)
- Average response time tracking
- Overall sentiment score tracking
- Real-time statistics

### 📱 Responsive Design
- Desktop dashboard with resizable panels
- Mobile-optimized interface with adaptive navigation
- Bottom sheet navigation on mobile
- Touch-friendly UI for iOS/Android

## Tech Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first styling
- **Shadcn/ui** - Component library
- **Wouter** - Lightweight routing
- **TanStack React Query** - Data fetching & caching
- **Framer Motion** - Animations
- **Lucide React** - Icons

### Backend
- **Express.js** - Node.js server
- **TypeScript** - Type safety
- **Drizzle ORM** - Type-safe database queries
- **PostgreSQL** - Relational database
- **Neon** - Serverless PostgreSQL

### Database
- **PostgreSQL** (via Neon) - Primary data store
- Tables: users, conversations, messages, ai_analysis

## Project Structure

```
├── client/
│   └── src/
│       ├── pages/
│       │   └── dashboard.tsx          # Main dashboard page
│       ├── components/
│       │   ├── layout/
│       │   │   └── DashboardLayout.tsx
│       │   ├── inbox/
│       │   │   ├── ConversationList.tsx
│       │   │   ├── MessageThread.tsx
│       │   │   └── AIPanel.tsx
│       │   └── dashboard/
│       │       └── StatsOverview.tsx
│       ├── lib/
│       │   ├── types.ts
│       │   └── mockData.ts
│       └── App.tsx
├── server/
│   ├── index-dev.ts                  # Development server entry
│   ├── routes.ts                     # API endpoints
│   ├── storage.ts                    # Database operations (IStorage interface)
│   └── seed.ts                       # Database seeding script
├── shared/
│   └── schema.ts                     # Drizzle ORM schema & Zod types
├── db.ts                             # Database connection
└── package.json
```

## Installation & Setup

### Prerequisites
- Node.js 18+
- npm or yarn

### Local Development (VS Code)

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up database:**
   - The project uses Replit's PostgreSQL database
   - DATABASE_URL is automatically configured
   - Seed initial data:
     ```bash
     npx tsx server/seed.ts
     ```

3. **Start development server:**
   ```bash
   npm run dev
   ```
   - Frontend: http://localhost:5000
   - Backend API: http://localhost:5000/api

### Database Management

**View database schema:**
```bash
npx drizzle-kit studio
```

**Push schema changes:**
```bash
npm run db:push
```

**Force push (if changes conflict):**
```bash
npm run db:push --force
```

## API Endpoints

### Conversations
- `GET /api/conversations` - Get all conversations
- `GET /api/conversations/:id` - Get specific conversation
- `POST /api/conversations` - Create new conversation
- `PUT /api/conversations/:id` - Update conversation

### Messages
- `GET /api/conversations/:id/messages` - Get messages in conversation
- `POST /api/messages` - Send new message
- `DELETE /api/messages/:id` - Delete message

### AI Analysis
- `GET /api/ai-analysis/:conversationId` - Get AI analysis for conversation
- `PUT /api/ai-analysis/:conversationId` - Update AI analysis

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get specific user
- `POST /api/users` - Create new user

## Database Schema

### users
```sql
- id (serial, primary key)
- name (text)
- role (text) - 'Maid', 'Employer', 'Manager'
- phone (text)
- email (text, optional)
- preferredLanguage (text) - 'English', 'Hindi', 'Kannada', 'Nepali'
- avatar (text)
- createdAt (timestamp)
```

### conversations
```sql
- id (serial, primary key)
- userId (serial, foreign key → users)
- channel (text) - 'WhatsApp', 'Email', 'Voice'
- status (text) - 'active', 'pending', 'resolved'
- lastMessageAt (timestamp)
- createdAt (timestamp)
```

### messages
```sql
- id (serial, primary key)
- conversationId (serial, foreign key → conversations)
- sender (text) - 'user', 'system', 'agent'
- content (text)
- type (text) - 'text', 'audio'
- translation (text, optional)
- timestamp (timestamp)
```

### ai_analysis
```sql
- id (serial, primary key)
- conversationId (serial, foreign key → conversations, unique)
- intent (text)
- sentiment (text) - 'Positive', 'Neutral', 'Negative'
- confidence (text)
- suggestedReply (text)
- updatedAt (timestamp)
```

## Data Model

### Conversation Type
```typescript
interface Conversation {
  id: string;
  user: User;
  channel: 'WhatsApp' | 'Email' | 'Voice';
  status: 'active' | 'pending' | 'resolved';
  lastMessageAt: string;
  messages: Message[];
  aiAnalysis: AIAnalysis;
}
```

### Message Type
```typescript
interface Message {
  id: string;
  conversationId: string;
  sender: 'user' | 'system' | 'agent';
  content: string;
  type: 'text' | 'audio';
  timestamp: string;
  translation?: string;
}
```

### AI Analysis Type
```typescript
interface AIAnalysis {
  intent: string;
  sentiment: 'Positive' | 'Neutral' | 'Negative';
  confidence: number;
  suggestedReply: string;
}
```

## Available Scripts

```bash
# Development
npm run dev                   # Start dev server (frontend + backend)

# Database
npm run db:push              # Push schema changes to database
npm run db:push --force      # Force push schema changes
npx drizzle-kit studio      # Open database studio UI

# Build
npm run build                # Build for production
```

## Design System

### Color Palette
- **Primary**: Electric Blue (#00D9FF)
- **Background**: Deep Dark Gray (#0A0E27)
- **Surface**: Slightly Lighter Gray (#1A1F3A)
- **Text**: Light Gray (#E5E7EB)
- **Accent**: Purple (#8B5CF6)

### Typography
- **Font**: Inter/System fonts
- **Headings**: Bold, large sizes for hierarchy
- **Body**: Regular weight for readability

## Key Features Implementation

### Conversation Management
- Real-time conversation list with selected state
- Auto-select first conversation on load
- Manual conversation selection with mobile view switching

### Message Threading
- Chronological message display
- Sender differentiation (user, system, agent)
- Message input with send functionality
- Auto-scroll to latest message

### AI Panel
- Real-time intent & sentiment display
- Confidence percentage visualization
- Suggested reply with one-click send
- Mobile bottom sheet interface

### Responsive Behavior
- Desktop: 3-column layout (Conversations | Messages | AI Panel)
- Tablet: Adaptive resizable panels
- Mobile: Stack view with navigation between sections

## Future Enhancements

- [ ] Real-time WebSocket updates for live conversations
- [ ] Voice message transcription & playback
- [ ] Custom AI model training on domain-specific data
- [ ] Email integration with Gmail/Outlook APIs
- [ ] WhatsApp Business API integration
- [ ] SMS support
- [ ] User authentication & role-based access
- [ ] Bulk message templates
- [ ] Analytics dashboard with insights
- [ ] A/B testing for suggested replies

## Troubleshooting

### Database Connection Issues
- Verify DATABASE_URL environment variable is set
- Check PostgreSQL is accessible via Neon
- Run `npm run db:push` to sync schema

### Message Not Sending
- Check browser console for errors
- Verify backend is running on port 5000
- Check API endpoint CORS configuration

### Styling Issues
- Clear browser cache (Ctrl+Shift+Delete)
- Rebuild Tailwind CSS: `npm run build`
- Verify all CSS imports are present

## Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow React hooks best practices
- Use Tailwind CSS utility classes
- Add `data-testid` to interactive elements

### Component Structure
- Keep components under 500 lines
- Extract reusable logic into hooks
- Use composition over inheritance
- Add PropTypes or TypeScript interfaces

### Database Operations
- Always use Drizzle ORM queries
- Wrap multi-step operations in transactions
- Validate inputs with Zod schemas
- Handle errors gracefully

## License

Private project for GharPey

## Support

For issues or questions, contact the development team.

---

**Built with ❤️ for better domestic worker management**
