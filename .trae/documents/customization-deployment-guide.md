# Customization & Deployment Guide

A comprehensive guide for customizing the template for your specific needs and deploying to production.

## 🎨 Template Customization

### Project Identity Setup

#### 1. Basic App Information

**Update App Configuration** (`app.json`):
```json
{
  "expo": {
    "name": "Your App Name",
    "slug": "your-app-slug",
    "description": "Your app description",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/images/icon.png",
    "userInterfaceStyle": "automatic",
    "splash": {
      "image": "./assets/images/splash-icon.png",
      "resizeMode": "contain",
      "backgroundColor": "#ffffff"
    },
    "ios": {
      "supportsTablet": true,
      "bundleIdentifier": "com.yourcompany.yourapp",
      "buildNumber": "1"
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/images/adaptive-icon.png",
        "backgroundColor": "#ffffff"
      },
      "package": "com.yourcompany.yourapp",
      "versionCode": 1
    },
    "web": {
      "favicon": "./assets/images/favicon.png",
      "bundler": "metro"
    }
  }
}
```

**Update Package Information** (`package.json`):
```json
{
  "name": "your-app-name",
  "version": "1.0.0",
  "description": "Your app description",
  "author": "Your Name <your.email@example.com>",
  "homepage": "https://yourapp.com",
  "repository": {
    "type": "git",
    "url": "https://github.com/yourusername/your-app.git"
  }
}
```

#### 2. Visual Assets Replacement

**Required Asset Sizes:**

```bash
# App Icons
assets/images/icon.png           # 1024x1024 (iOS App Store)
assets/images/adaptive-icon.png  # 1024x1024 (Android)
assets/images/favicon.png        # 32x32 (Web)

# Splash Screen
assets/images/splash-icon.png    # 1284x2778 (iPhone 14 Pro Max)
```

**Asset Generation Script:**
```bash
#!/bin/bash
# generate-assets.sh

# Install imagemagick for resizing
brew install imagemagick

# Generate from master icon (1024x1024)
convert master-icon.png -resize 1024x1024 assets/images/icon.png
convert master-icon.png -resize 1024x1024 assets/images/adaptive-icon.png
convert master-icon.png -resize 32x32 assets/images/favicon.png

# Generate splash screen
convert master-icon.png -resize 400x400 -background white -gravity center -extent 1284x2778 assets/images/splash-icon.png
```

### Brand Customization

#### 1. Color Scheme

**Primary Colors** (`constants/Colors.ts`):
```typescript
export const Colors = {
  light: {
    // Brand Colors
    primary: '#1E40AF',      // Your primary brand color
    primaryLight: '#3B82F6', // Lighter variant
    primaryDark: '#1E3A8A',  // Darker variant
    
    secondary: '#059669',    // Your secondary color
    secondaryLight: '#10B981',
    secondaryDark: '#047857',
    
    // Semantic Colors
    success: '#059669',
    warning: '#D97706',
    error: '#DC2626',
    info: '#2563EB',
    
    // Neutral Colors
    background: '#FFFFFF',
    surface: '#F9FAFB',
    text: '#111827',
    textSecondary: '#6B7280',
    border: '#E5E7EB',
    
    // Interactive
    link: '#2563EB',
    linkHover: '#1D4ED8'
  },
  dark: {
    // Adjusted for dark mode
    primary: '#3B82F6',
    primaryLight: '#60A5FA',
    primaryDark: '#2563EB',
    
    secondary: '#10B981',
    secondaryLight: '#34D399',
    secondaryDark: '#059669',
    
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
    
    background: '#111827',
    surface: '#1F2937',
    text: '#F9FAFB',
    textSecondary: '#9CA3AF',
    border: '#374151',
    
    link: '#60A5FA',
    linkHover: '#93C5FD'
  }
}
```

#### 2. Typography System

**Custom Fonts Setup:**

1. **Add Font Files:**
```bash
# Add your font files
assets/fonts/YourFont-Regular.ttf
assets/fonts/YourFont-Medium.ttf
assets/fonts/YourFont-Bold.ttf
```

2. **Configure Fonts** (`components/ui/gluestack-ui-provider/index.tsx`):
```typescript
import { config } from '@gluestack-ui/config'

const customConfig = {
  ...config,
  tokens: {
    ...config.tokens,
    fonts: {
      heading: 'YourFont-Bold',
      body: 'YourFont-Regular',
      mono: 'Courier'
    },
    fontSizes: {
      '2xs': 10,
      'xs': 12,
      'sm': 14,
      'md': 16,
      'lg': 18,
      'xl': 20,
      '2xl': 24,
      '3xl': 30,
      '4xl': 36,
      '5xl': 48,
      '6xl': 60
    },
    fontWeights: {
      hairline: 100,
      thin: 200,
      light: 300,
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      extrabold: 800,
      black: 900
    }
  }
}
```

3. **Load Fonts** (`app/_layout.tsx`):
```typescript
import { useFonts } from 'expo-font'
import * as SplashScreen from 'expo-splash-screen'

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    'YourFont-Regular': require('../assets/fonts/YourFont-Regular.ttf'),
    'YourFont-Medium': require('../assets/fonts/YourFont-Medium.ttf'),
    'YourFont-Bold': require('../assets/fonts/YourFont-Bold.ttf')
  })

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync()
    }
  }, [fontsLoaded])

  if (!fontsLoaded) {
    return null
  }

  return <Stack />
}
```

### Feature Customization

#### 1. Authentication System

**Custom Authentication Provider:**
```typescript
// src/auth/AuthProvider.tsx
import React, { createContext, useContext, useState, useEffect } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'

interface User {
  id: string
  email: string
  name: string
  avatar?: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => Promise<void>
  register: (email: string, password: string, name: string) => Promise<boolean>
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadStoredAuth()
  }, [])

  const loadStoredAuth = async () => {
    try {
      const token = await AsyncStorage.getItem('auth_token')
      if (token) {
        // Validate token and get user info
        const userData = await validateToken(token)
        setUser(userData)
      }
    } catch (error) {
      console.error('Auth loading error:', error)
    } finally {
      setLoading(false)
    }
  }

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const response = await fetch(`${process.env.EXPO_PUBLIC_API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })

      if (response.ok) {
        const { token, user } = await response.json()
        await AsyncStorage.setItem('auth_token', token)
        setUser(user)
        return true
      }
      return false
    } catch (error) {
      console.error('Login error:', error)
      return false
    }
  }

  const logout = async () => {
    await AsyncStorage.removeItem('auth_token')
    setUser(null)
  }

  const register = async (email: string, password: string, name: string): Promise<boolean> => {
    try {
      const response = await fetch(`${process.env.EXPO_PUBLIC_API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, name })
      })

      if (response.ok) {
        const { token, user } = await response.json()
        await AsyncStorage.setItem('auth_token', token)
        setUser(user)
        return true
      }
      return false
    } catch (error) {
      console.error('Registration error:', error)
      return false
    }
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, register, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
```

#### 2. API Integration

**Centralized API Service:**
```typescript
// src/services/ApiService.ts
class ApiService {
  private static baseURL = process.env.EXPO_PUBLIC_API_URL
  private static token: string | null = null

  static setAuthToken(token: string) {
    this.token = token
  }

  static async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`
    const headers = {
      'Content-Type': 'application/json',
      ...(this.token && { Authorization: `Bearer ${this.token}` }),
      ...options.headers
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers
      })

      if (!response.ok) {
        throw new ApiError(
          `HTTP ${response.status}: ${response.statusText}`,
          response.status
        )
      }

      return await response.json()
    } catch (error) {
      if (error instanceof ApiError) {
        throw error
      }
      throw new ApiError('Network error occurred')
    }
  }

  // User endpoints
  static getUser(id: string) {
    return this.request<User>(`/users/${id}`)
  }

  static updateUser(id: string, data: Partial<User>) {
    return this.request<User>(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    })
  }

  // Add your specific API endpoints here
}

class ApiError extends Error {
  constructor(message: string, public status?: number) {
    super(message)
    this.name = 'ApiError'
  }
}

export { ApiService, ApiError }
```

#### 3. Navigation Customization

**Custom Navigation Structure:**
```typescript
// app/_layout.tsx
import { Stack } from 'expo-router'
import { useAuth } from '../src/auth/AuthProvider'

export default function RootLayout() {
  const { user, loading } = useAuth()

  if (loading) {
    return <LoadingScreen />
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {user ? (
        // Authenticated routes
        <>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
          <Stack.Screen name="profile" />
        </>
      ) : (
        // Unauthenticated routes
        <>
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="onboarding" />
        </>
      )}
    </Stack>
  )
}
```

**Tab Navigation Setup:**
```typescript
// app/(tabs)/_layout.tsx
import { Tabs } from 'expo-router'
import { TabBarIcon } from '../../components/TabBarIcon'

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.light.primary,
        headerShown: false
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon name={focused ? 'home' : 'home-outline'} color={color} />
          )
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon name={focused ? 'compass' : 'compass-outline'} color={color} />
          )
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon name={focused ? 'person' : 'person-outline'} color={color} />
          )
        }}
      />
    </Tabs>
  )
}
```

## 🚀 Production Deployment

### Environment Configuration

#### 1. Environment Variables Setup

**Development Environment** (`.env.development`):
```bash
EXPO_PUBLIC_API_URL=https://dev-api.yourapp.com
EXPO_PUBLIC_APP_ENV=development
EXPO_PUBLIC_ANALYTICS_ENABLED=false
EXPO_PUBLIC_DEBUG_MODE=true
EXPO_PUBLIC_SENTRY_DSN=
```

**Staging Environment** (`.env.staging`):
```bash
EXPO_PUBLIC_API_URL=https://staging-api.yourapp.com
EXPO_PUBLIC_APP_ENV=staging
EXPO_PUBLIC_ANALYTICS_ENABLED=true
EXPO_PUBLIC_DEBUG_MODE=false
EXPO_PUBLIC_SENTRY_DSN=your_staging_sentry_dsn
```

**Production Environment** (`.env.production`):
```bash
EXPO_PUBLIC_API_URL=https://api.yourapp.com
EXPO_PUBLIC_APP_ENV=production
EXPO_PUBLIC_ANALYTICS_ENABLED=true
EXPO_PUBLIC_DEBUG_MODE=false
EXPO_PUBLIC_SENTRY_DSN=your_production_sentry_dsn
```

#### 2. Build Configuration

**EAS Build Configuration** (`eas.json`):
```json
{
  "cli": {
    "version": ">= 5.9.0"
  },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal",
      "env": {
        "APP_ENV": "development"
      }
    },
    "preview": {
      "distribution": "internal",
      "env": {
        "APP_ENV": "staging"
      }
    },
    "production": {
      "env": {
        "APP_ENV": "production"
      }
    }
  },
  "submit": {
    "production": {
      "ios": {
        "appleId": "your-apple-id@example.com",
        "ascAppId": "1234567890",
        "appleTeamId": "ABCDEFGHIJ"
      },
      "android": {
        "serviceAccountKeyPath": "./google-service-account.json",
        "track": "production"
      }
    }
  }
}
```

### iOS Deployment

#### 1. Apple Developer Setup

1. **Apple Developer Account**
   - Enroll in Apple Developer Program ($99/year)
   - Create App ID in Developer Console
   - Generate provisioning profiles

2. **App Store Connect Setup**
   - Create new app in App Store Connect
   - Configure app information
   - Set up TestFlight for beta testing

#### 2. iOS Build Process

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure project
eas build:configure

# Build for iOS
eas build --platform ios --profile production

# Submit to App Store
eas submit --platform ios --profile production
```

**iOS Build Script** (`scripts/build-ios.sh`):
```bash
#!/bin/bash
set -e

echo "🍎 Building iOS app for production..."

# Run quality checks
npm run qa

# Build the app
eas build --platform ios --profile production --non-interactive

# Submit to App Store (optional)
read -p "Submit to App Store? (y/n): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    eas submit --platform ios --profile production --non-interactive
fi

echo "✅ iOS build completed!"
```

### Android Deployment

#### 1. Google Play Console Setup

1. **Google Play Developer Account**
   - Register for Google Play Console ($25 one-time fee)
   - Create new application
   - Configure app details

2. **Signing Key Setup**
   ```bash
   # Generate upload key
   keytool -genkeypair -v -storetype PKCS12 -keystore upload-keystore.keystore -alias upload -keyalg RSA -keysize 2048 -validity 10000
   ```

#### 2. Android Build Process

```bash
# Build for Android
eas build --platform android --profile production

# Submit to Google Play
eas submit --platform android --profile production
```

**Android Build Script** (`scripts/build-android.sh`):
```bash
#!/bin/bash
set -e

echo "🤖 Building Android app for production..."

# Run quality checks
npm run qa

# Build the app
eas build --platform android --profile production --non-interactive

# Submit to Google Play (optional)
read -p "Submit to Google Play? (y/n): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    eas submit --platform android --profile production --non-interactive
fi

echo "✅ Android build completed!"
```

### Web Deployment

#### 1. Web Build Configuration

**Metro Configuration** (`metro.config.js`):
```javascript
const { getDefaultConfig } = require('expo/metro-config')

const config = getDefaultConfig(__dirname)

// Enable web support
config.resolver.platforms = ['ios', 'android', 'native', 'web']

module.exports = config
```

#### 2. Web Deployment Options

**Netlify Deployment** (`netlify.toml`):
```toml
[build]
  command = "npx expo export -p web"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

**Vercel Deployment** (`vercel.json`):
```json
{
  "buildCommand": "npx expo export -p web",
  "outputDirectory": "dist",
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ]
}
```

**GitHub Actions for Web** (`.github/workflows/deploy-web.yml`):
```yaml
name: Deploy Web

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: npm run qa
      
      - name: Build web
        run: npx expo export -p web
      
      - name: Deploy to Netlify
        uses: nwtgck/actions-netlify@v2.0
        with:
          publish-dir: './dist'
          production-branch: main
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

### Monitoring and Analytics

#### 1. Error Tracking with Sentry

```bash
# Install Sentry
npx expo install @sentry/react-native
```

**Sentry Configuration** (`src/services/sentry.ts`):
```typescript
import * as Sentry from '@sentry/react-native'

Sentry.init({
  dsn: process.env.EXPO_PUBLIC_SENTRY_DSN,
  environment: process.env.EXPO_PUBLIC_APP_ENV,
  enabled: process.env.EXPO_PUBLIC_APP_ENV === 'production'
})

export { Sentry }
```

#### 2. Analytics Integration

**Firebase Analytics Setup:**
```bash
# Install Firebase
npx expo install @react-native-firebase/app @react-native-firebase/analytics
```

**Analytics Service** (`src/services/analytics.ts`):
```typescript
import analytics from '@react-native-firebase/analytics'

class AnalyticsService {
  static async logEvent(eventName: string, parameters?: Record<string, any>) {
    if (process.env.EXPO_PUBLIC_ANALYTICS_ENABLED === 'true') {
      await analytics().logEvent(eventName, parameters)
    }
  }

  static async setUserId(userId: string) {
    if (process.env.EXPO_PUBLIC_ANALYTICS_ENABLED === 'true') {
      await analytics().setUserId(userId)
    }
  }

  static async setUserProperty(name: string, value: string) {
    if (process.env.EXPO_PUBLIC_ANALYTICS_ENABLED === 'true') {
      await analytics().setUserProperty(name, value)
    }
  }
}

export { AnalyticsService }
```

### Performance Optimization for Production

#### 1. Bundle Optimization

**Metro Bundle Analyzer:**
```bash
# Install bundle analyzer
npm install --save-dev @expo/metro-config

# Analyze bundle
npx expo export --dump-assetmap
```

**Optimization Techniques:**
```typescript
// Lazy load heavy components
const HeavyComponent = React.lazy(() => import('./HeavyComponent'))

// Code splitting for routes
const ProfileScreen = React.lazy(() => import('../screens/ProfileScreen'))

// Dynamic imports for utilities
const loadUtility = async () => {
  const { heavyUtility } = await import('../utils/heavyUtility')
  return heavyUtility
}
```

#### 2. Image Optimization

**Automated Image Optimization:**
```bash
# Install image optimization tools
npm install --save-dev imagemin imagemin-webp imagemin-pngquant
```

**Image Optimization Script** (`scripts/optimize-images.js`):
```javascript
const imagemin = require('imagemin')
const imageminWebp = require('imagemin-webp')
const imageminPngquant = require('imagemin-pngquant')

;(async () => {
  await imagemin(['assets/images/*.{jpg,png}'], {
    destination: 'assets/images/optimized',
    plugins: [
      imageminPngquant({
        quality: [0.6, 0.8]
      }),
      imageminWebp({
        quality: 75
      })
    ]
  })

  console.log('Images optimized!')
})()
```

### Deployment Checklist

#### Pre-Deployment
- [ ] All tests passing (`npm run qa`)
- [ ] Environment variables configured
- [ ] App icons and splash screens updated
- [ ] Bundle identifier/package name set
- [ ] Version numbers incremented
- [ ] Privacy policy and terms of service ready
- [ ] App store descriptions written
- [ ] Screenshots prepared

#### iOS Specific
- [ ] Apple Developer account active
- [ ] App Store Connect app created
- [ ] Provisioning profiles configured
- [ ] TestFlight beta testing completed
- [ ] App Review Guidelines compliance

#### Android Specific
- [ ] Google Play Console account active
- [ ] Upload key generated and secured
- [ ] Google Play Console app created
- [ ] Internal testing completed
- [ ] Google Play policies compliance

#### Post-Deployment
- [ ] Monitor crash reports
- [ ] Track user analytics
- [ ] Monitor app store reviews
- [ ] Performance monitoring active
- [ ] Update documentation

### Continuous Deployment

**GitHub Actions for Mobile** (`.github/workflows/mobile-cd.yml`):
```yaml
name: Mobile CD

on:
  push:
    tags:
      - 'v*'

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Setup Expo
        uses: expo/expo-github-action@v8
        with:
          expo-version: latest
          token: ${{ secrets.EXPO_TOKEN }}
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run QA
        run: npm run qa
      
      - name: Build iOS
        run: eas build --platform ios --profile production --non-interactive
        
      - name: Build Android
        run: eas build --platform android --profile production --non-interactive
      
      - name: Submit to stores
        run: |
          eas submit --platform ios --profile production --non-interactive
          eas submit --platform android --profile production --non-interactive
```

This comprehensive guide covers all aspects of customizing and deploying your React Native app built from the template. Follow the sections relevant to your deployment targets and customize as needed for your specific requirements.