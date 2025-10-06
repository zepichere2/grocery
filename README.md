# Grocery App

A React Native grocery management application built with Expo and Supabase.

## Features

- 📱 Cross-platform mobile app (iOS, Android, Web)
- 🔐 Authentication with Supabase
- 📦 Grocery list management
- 🎨 Modern UI with Lucide icons

## Tech Stack

- **Framework**: Expo (React Native)
- **Navigation**: Expo Router
- **Backend**: Supabase
- **Language**: TypeScript
- **UI Components**: React Native with custom components

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- Supabase account

## Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd grocery
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
   - Copy `.env.example` to `.env` (if available)
   - Add your Supabase credentials to `.env`

4. Start the development server:
```bash
npm run dev
```

## Available Scripts

- `npm run dev` - Start the Expo development server
- `npm run build:web` - Build for web platform
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## Project Structure

```
grocery/
├── app/              # App screens and routing
├── components/       # Reusable components
├── contexts/         # React contexts
├── hooks/            # Custom hooks
├── lib/              # Utility libraries
├── types/            # TypeScript type definitions
└── assets/           # Static assets
```

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```
EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is private and proprietary.

## Support

For support, please open an issue in the GitHub repository.
