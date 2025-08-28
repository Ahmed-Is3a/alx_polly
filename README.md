# PollApp - Next.js Polling Application

A modern, full-stack polling application built with Next.js 15, TypeScript, and Tailwind CSS. Create polls, vote on them, and see real-time results with a beautiful, responsive interface.

## 🚀 Features

- **User Authentication**: Secure login and registration system
- **Poll Creation**: Intuitive interface for creating polls with multiple options
- **Voting System**: Easy voting with real-time result updates
- **Responsive Design**: Modern UI that works on all devices
- **TypeScript**: Full type safety throughout the application
- **Shadcn Components**: Beautiful, accessible UI components

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── auth/          # Authentication endpoints
│   │   └── polls/         # Poll management endpoints
│   ├── auth/              # Authentication pages
│   │   ├── login/         # Login page
│   │   └── register/      # Registration page
│   ├── polls/             # Poll-related pages
│   │   ├── create/        # Create poll page
│   │   └── page.tsx       # Polls listing page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout with navigation
│   └── page.tsx           # Home page
├── components/             # Reusable components
│   ├── auth/              # Authentication components
│   │   ├── LoginForm.tsx  # Login form
│   │   └── RegisterForm.tsx # Registration form
│   ├── layout/            # Layout components
│   │   └── Navigation.tsx # Main navigation
│   ├── polls/             # Poll-related components
│   │   ├── CreatePollForm.tsx # Poll creation form
│   │   └── PollCard.tsx   # Individual poll display
│   └── ui/                # Base UI components (Shadcn)
│       ├── button.tsx     # Button component
│       ├── card.tsx       # Card components
│       ├── input.tsx      # Input component
│       └── label.tsx      # Label component
├── lib/                   # Utility functions
│   └── utils.ts           # Common utilities
└── types/                 # TypeScript type definitions
    └── index.ts           # App-wide types
```

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: Shadcn/ui components
- **Authentication**: JWT-based (placeholder implementation)
- **Database**: In-memory mock data (ready for database integration)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd alx_polly
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📱 Available Routes

- **Home**: `/` - Landing page with app overview
- **Login**: `/auth/login` - User authentication
- **Register**: `/auth/register` - User registration
- **Browse Polls**: `/polls` - View all available polls
- **Create Poll**: `/polls/create` - Create a new poll

## 🔧 Development

### Adding New Features

1. **Components**: Add new components in the appropriate `src/components/` subdirectory
2. **Pages**: Create new pages in `src/app/` following Next.js App Router conventions
3. **API Routes**: Add new endpoints in `src/app/api/`
4. **Types**: Extend the type definitions in `src/types/index.ts`

### Styling

The app uses Tailwind CSS with custom component variants. All UI components follow Shadcn/ui patterns for consistency.

### State Management

Currently using React's built-in state management. Ready for integration with:
- Zustand (lightweight state management)
- Redux Toolkit (complex state management)
- React Query (server state management)

## 🔒 Authentication

The authentication system is currently a placeholder implementation. Ready for integration with:
- NextAuth.js
- Clerk
- Supabase Auth
- Custom JWT implementation

## 🗄️ Database Integration

The app is ready for database integration. Current mock data can be replaced with:
- PostgreSQL + Prisma
- MongoDB + Mongoose
- Supabase
- Firebase Firestore

## 🚀 Deployment

Ready for deployment on:
- Vercel (recommended for Next.js)
- Netlify
- AWS Amplify
- Docker containers

## 📝 TODO

- [ ] Implement real authentication system
- [ ] Add database integration
- [ ] Implement real-time voting updates
- [ ] Add user profile management
- [ ] Implement poll sharing features
- [ ] Add analytics and reporting
- [ ] Implement search and filtering
- [ ] Add mobile app (React Native)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions, please open an issue in the GitHub repository.
