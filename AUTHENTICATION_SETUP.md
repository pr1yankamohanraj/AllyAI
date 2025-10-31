# Authentication Setup Guide

## 🔧 Fixing the "Invalid verification strategy" Error

The sign-in page is showing "Invalid verification strategy" because Clerk authentication is not properly configured.

### Quick Fix Options:

#### Option 1: Set up Clerk (Recommended)
1. Go to [Clerk Dashboard](https://dashboard.clerk.com)
2. Create a new application
3. Copy your API keys
4. Create a `.env.local` file in your project root with:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
CLERK_SECRET_KEY=sk_test_your_secret_key_here
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/provider-login
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/provider-login
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard
```

#### Option 2: Disable Authentication (Development Only)
If you want to skip authentication for now, you can modify the sign-in page to show a development message instead of the error.

### Current Status:
- ✅ Clerk is installed and configured in the app
- ❌ Environment variables are missing
- ✅ Error handling is now in place to show helpful messages

### Next Steps:
1. Choose one of the options above
2. Restart your development server
3. The sign-in page should work properly

### For Development Testing:
If you just want to test the app without setting up Clerk, the sign-in page will now show a clear message about the missing configuration instead of the confusing "Invalid verification strategy" error. 