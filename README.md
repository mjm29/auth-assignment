# Auth Assignment

A React Native (Expo) app with email sign-up and sign-in using Supabase.

## Features

- Sign up with name, email and password
- Sign in and stay signed in after closing the app
- Protected screen with a welcome message and Sign Out button

## Run the app

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go on your phone, or press `a` for Android, `i` for iOS or `w` for web.

## Supabase setup

1. Create a project at [supabase.com](https://supabase.com).
2. Go to **Authentication → Sign In / Providers** and make sure **Email** is enabled.
3. Go to **Project Settings → API** and copy the **Project URL** and **Publishable key** into `.env`:

   ```bash
   EXPO_PUBLIC_SUPABASE_URL=your-project-url
   EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
   ```

4. No tables needed. Users are stored in Supabase's built-in `auth.users` table, and the name from sign-up is saved as `full_name` in the user's metadata.
5. If **Confirm email** is on, new users must click the link in their email before signing in.

The Supabase client is in `src/lib/supabase.ts`. It saves the login session with AsyncStorage so users stay signed in.

## Test account

None. Create one on the Sign Up screen (password: 8+ characters, with an uppercase letter, a lowercase letter, a number and a symbol).
