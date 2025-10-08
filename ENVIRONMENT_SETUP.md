# Environment Setup

## Firebase Configuration

To set up Firebase authentication, create a `.env` file in your project root with the following variables:

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=your-app-id

# Django Backend URL (optional, defaults to relative paths)
VITE_DJANGO_API_URL=http://localhost:8000
```

## Getting Firebase Credentials

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select existing one
3. Go to Project Settings > General > Your apps
4. Add a web app and copy the config values
5. Enable Authentication > Sign-in method > Email/Password

## Testing Without Firebase

The app will work with placeholder values, but authentication won't function until you add real Firebase credentials.
