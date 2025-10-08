# Authentication Setup Guide

## Firebase Configuration

To set up Firebase authentication, you need to:

1. **Create a Firebase project** at https://console.firebase.google.com/
2. **Enable Authentication** in your Firebase project
3. **Enable Email/Password** authentication method
4. **Get your Firebase config** from Project Settings > General > Your apps

## Environment Variables

Create a `.env` file in your project root with the following variables:

```env
# Firebase Configuration
REACT_APP_FIREBASE_API_KEY=your-api-key
REACT_APP_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your-project-id
REACT_APP_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=123456789
REACT_APP_FIREBASE_APP_ID=your-app-id

# Django Backend URL (optional, defaults to relative paths)
REACT_APP_DJANGO_API_URL=http://localhost:8000
```

## Django Backend Integration

The authentication system is designed to work with a Django backend using JWT tokens. Here's what you need to implement on the Django side:

### Required Django Endpoints:

1. **`POST /api/auth/firebase/`** - Sync Firebase user with Django
   - Accepts Firebase ID token
   - Creates/updates Django user
   - Returns JWT access and refresh tokens

2. **`POST /api/auth/token/refresh/`** - Refresh JWT token
   - Accepts refresh token
   - Returns new access token

### Django Implementation Example:

```python
# views.py
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from firebase_admin import auth as firebase_auth
import firebase_admin

@api_view(['POST'])
def firebase_auth_view(request):
    id_token = request.data.get('id_token')
    
    try:
        # Verify Firebase token
        decoded_token = firebase_auth.verify_id_token(id_token)
        uid = decoded_token['uid']
        email = decoded_token.get('email')
        
        # Get or create Django user
        user, created = User.objects.get_or_create(
            email=email,
            defaults={'username': email}
        )
        
        # Generate JWT tokens
        refresh = RefreshToken.for_user(user)
        
        return Response({
            'access': str(refresh.access_token),
            'refresh': str(refresh),
            'user': {
                'id': user.id,
                'email': user.email,
                'first_name': user.first_name,
                'last_name': user.last_name,
                'is_active': user.is_active,
                'date_joined': user.date_joined.isoformat()
            }
        })
        
    except Exception as e:
        return Response({'error': str(e)}, status=400)
```

## Features Implemented

- ✅ Firebase Authentication (Email/Password)
- ✅ Login/Signup modals
- ✅ Navigation with authentication state
- ✅ Token management for Django backend
- ✅ Automatic token refresh
- ✅ User dropdown menu
- ✅ Password reset functionality
- ✅ Responsive design
- ✅ Internationalization support

## Usage

The authentication system is now integrated into your app. Users can:

1. **Sign Up** - Create new accounts with email/password
2. **Sign In** - Login with existing credentials
3. **Reset Password** - Request password reset emails
4. **Sign Out** - Logout from the application

The system automatically syncs Firebase users with your Django backend and manages JWT tokens for API requests.
