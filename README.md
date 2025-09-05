# RightGuard - Know Your Rights

A mobile-first Base Mini App that provides instant, actionable legal rights information and safety features for individuals interacting with law enforcement.

## 🛡️ Features

### Core Features
- **State-Specific Law Summaries**: Concise, mobile-first summaries of relevant state laws concerning police interactions
- **Scripted Responses & 'Do Nots'**: Pre-written, easy-to-follow scripts for common police interaction scenarios in English and Spanish
- **One-Tap Recording & Alert**: Discreet, one-tap feature to start audio/video recording and send alerts to trusted contacts
- **Auto-Generated Shareable Summary Card**: Generate shareable cards containing key interaction details

### Technical Features
- **Base Mini App Integration**: Optimized for Base Wallet MiniApp platform
- **Privy Authentication**: Seamless wallet and Farcaster integration
- **Real-time Location Tracking**: GPS location for emergency situations
- **Audio Recording**: Browser-based audio recording with MediaRecorder API
- **AI-Powered Content**: OpenAI integration for generating legal content and scripts
- **Offline Support**: Progressive Web App with offline capabilities

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm/yarn
- Base wallet or Farcaster account for testing
- Environment variables (see `.env.example`)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd rightguard-miniapp
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your API keys:
   - `NEXT_PUBLIC_PRIVY_APP_ID`: Your Privy app ID
   - `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase anon key
   - `OPENAI_API_KEY`: Your OpenAI API key

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Architecture

### Tech Stack
- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, Radix UI components
- **Authentication**: Privy (Base Wallet + Farcaster)
- **Database**: Supabase (PostgreSQL)
- **AI**: OpenAI GPT-4/3.5-turbo
- **State Management**: React Query (TanStack Query)
- **Audio Recording**: MediaRecorder API
- **Location**: Geolocation API

### Project Structure
```
src/
├── app/                 # Next.js app router
│   ├── api/            # API routes
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Home page
│   └── providers.tsx   # App providers
├── components/         # React components
│   ├── ui/            # Base UI components
│   ├── layout/        # Layout components
│   └── features/      # Feature-specific components
├── hooks/             # Custom React hooks
├── lib/               # Utility libraries
├── types/             # TypeScript type definitions
└── data/              # Static data and constants
```

### Data Model
- **User**: User profile with wallet/Farcaster info and preferences
- **StateLawGuide**: State-specific legal information and scripts
- **InteractionLog**: Records of police interactions with metadata
- **AlertData**: Emergency alert information and contacts

## 🔧 Configuration

### Environment Variables
```bash
# Privy Configuration
NEXT_PUBLIC_PRIVY_APP_ID=your_privy_app_id

# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# OpenAI Configuration
OPENAI_API_KEY=your_openai_api_key

# Base Configuration
NEXT_PUBLIC_BASE_CHAIN_ID=8453
```

### Database Setup (Supabase)
1. Create a new Supabase project
2. Run the SQL migrations in `supabase/migrations/`
3. Set up Row Level Security (RLS) policies
4. Configure authentication providers

### Privy Setup
1. Create a Privy app at [privy.io](https://privy.io)
2. Configure Base chain and Farcaster integration
3. Set up allowed origins for your domain
4. Copy the App ID to your environment variables

## 📱 Base Mini App Integration

### Frame Actions
- **Get Rights**: Deep link to state-specific rights guide
- **Need Help**: Deep link to emergency assistance flow
- **My Rights**: Deep link to user's saved state rights

### Social Primitives
- **Identity**: Farcaster ID and wallet address integration
- **Co-creation**: Community-driven script improvements
- **Rituals**: Regular safety check-ins and contact updates

### Notification Moments
- Emergency alert confirmation
- Share card generation completion
- Recording start/stop notifications

## 🔒 Security & Privacy

### Data Protection
- End-to-end encryption for sensitive data
- Local storage for temporary recordings
- Minimal data collection principles
- GDPR and CCPA compliance

### Safety Features
- Discreet emergency activation
- Background recording capabilities
- Automatic location sharing
- Trusted contact notifications

## 🧪 Testing

### Unit Tests
```bash
npm run test
```

### E2E Tests
```bash
npm run test:e2e
```

### Type Checking
```bash
npm run type-check
```

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Manual Deployment
```bash
npm run build
npm run start
```

## 📖 API Documentation

### State Guides API
- `GET /api/state-guides?state=CA` - Get state-specific legal guide
- `POST /api/state-guides` - Create new state guide

### Share Card API
- `POST /api/share-card` - Generate shareable interaction summary
- `GET /api/share-card?id=123` - Retrieve share card by ID

### Script Generation API
- `POST /api/generate-script` - Generate custom interaction scripts

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Use conventional commit messages
- Add tests for new features
- Update documentation as needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## ⚠️ Legal Disclaimer

RightGuard provides general information about constitutional rights and is not a substitute for legal advice. Always consult with a qualified attorney for specific legal situations. The app's content is for educational purposes only.

## 🆘 Support

- **Documentation**: [docs.rightguard.app](https://docs.rightguard.app)
- **Issues**: [GitHub Issues](https://github.com/rightguard/issues)
- **Community**: [Discord](https://discord.gg/rightguard)
- **Email**: support@rightguard.app

## 🙏 Acknowledgments

- Constitutional law experts who provided guidance
- Civil rights organizations for their resources
- Base ecosystem for Mini App platform
- Open source community for tools and libraries

---

**Stay safe. Know your rights. 🛡️**
