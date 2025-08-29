# PollApp - Next.js Polling Application

A modern, full-stack polling application built with Next.js 15, TypeScript, and Tailwind CSS. Create polls, vote on them, and see real-time results with a beautiful, responsive interface.

## 🚀 Features

- **User Authentication (Supabase)**: Login, registration, session handling
- **Poll Creation**: Intuitive interface for creating polls with multiple options
- **Voting System**: Easy voting with real-time result updates
- **Responsive Design**: Modern UI that works on all devices
- **TypeScript**: Full type safety throughout the application
- **Shadcn Components**: Beautiful, accessible UI components

## 🏗️ Project Structure

```
src/
├── app/
│   ├── api/
│   ├── auth/
│   │   ├── login/
│   │   └── register/
│   ├── polls/
│   │   └── create/
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── auth/
│   │   ├── LoginForm.tsx
│   │   ├── RegisterForm.tsx
│   │   └── RequireAuth.tsx
│   ├── layout/
│   │   └── Navigation.tsx
│   ├── polls/
│   │   ├── CreatePollForm.tsx
│   │   └── PollCard.tsx
│   └── ui/
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       └── label.tsx
├── context/
│   └── AuthContext.tsx
├── lib/
│   ├── supabase/
│   │   └── client.ts
│   └── utils.ts
└── types/
    └── index.ts
```

## 🛠️ Tech Stack

- Next.js 15, React 19, TypeScript
- Tailwind CSS 4, Shadcn/ui
- Supabase Auth

## 🔐 Supabase Auth Setup

1. Create a Supabase project at `https://supabase.com`.
2. Get your Project URL and Anon Key from Settings → API.
3. Create a `.env.local` file in the project root with:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

4. Restart the dev server:
```bash
npm run dev
```

### Auth in App
- `AuthProvider` (client) initializes session and exposes `user`, `session`, `signIn`, `signUp`, `signOut`.
- `RequireAuth` (client) wrapper redirects unauthenticated users to `/auth/login`.
- Login and Register pages use the provider to call Supabase methods.

## 📱 Available Routes
- `/auth/login`
- `/auth/register`
- `/polls` (public list)
- `/polls/create` (use `RequireAuth` if you want to protect it)

## 📝 Notes
- This repo uses Client Components for pages that need interactivity.
- Replace mock APIs with real database-backed endpoints when ready.
