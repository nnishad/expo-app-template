# Development Guide - Expo React Native TypeScript Template

A comprehensive guide for developers to effectively use, customize, and extend the template.

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

```bash
# Check Node.js version (18+ required)
node --version

# Install Expo CLI globally
npm install -g @expo/cli

# Verify Expo CLI installation
expo --version
```

**Required Software:**
- Node.js 18.0.0 or higher
- npm or yarn package manager
- Git for version control
- VS Code (recommended) with extensions:
  - TypeScript and JavaScript Language Features
  - ES7+ React/Redux/React-Native snippets
  - Prettier - Code formatter
  - ESLint

### Initial Setup

1. **Clone the Template**
```bash
# Clone the repository
git clone <template-repository-url> my-new-app
cd my-new-app

# Remove existing git history (optional)
rm -rf .git
git init
```

2. **Install Dependencies**
```bash
# Install all dependencies
npm install

# Or using yarn
yarn install
```

3. **Environment Configuration**
```bash
# Copy environment template
cp .env.example .env

# Edit environment variables
# EXPO_PUBLIC_API_URL=https://your-api.com
# EXPO_PUBLIC_APP_ENV=development
```

4. **Verify Setup**
```bash
# Run type checking
npm run typecheck

# Run tests
npm run test

# Start development server
npm run dev
```

## 📱 Development Workflow

### Daily Development Commands

```bash
# Start development with clean cache
npm run dev

# Run on specific platform
npm run android
npm run ios

# Quality assurance check
npm run qa

# Run tests in watch mode
npm run test -- --watch

# Type check only
npm run typecheck
```

### Feature Development Process

Follow this process for every new feature:

1. **Plan the Feature**
   - Write a one-line story: "As a [user], I want [goal] so that [benefit]"
   - Define acceptance criteria
   - Choose a feature flag name

2. **Write Tests First (TDD)**
   ```bash
   # Create test files
   touch __tests__/unit/myFeature.unit.ts
   touch __tests__/int/MyFeatureScreen.int.tsx
   ```

3. **Implement Behind Feature Flag**
   ```typescript
   // src/flags.ts
   export const flags = {
     // ... existing flags
     my_feature_v1: false  // Start disabled
   }
   ```

4. **Run QA Before Continuing**
   ```bash
   npm run qa  # Must pass before proceeding
   ```

5. **Manual Testing**
   - Test on Android device
   - Test different screen sizes
   - Test edge cases

6. **Enable Feature Flag**
   ```typescript
   // Only after all tests pass
   my_feature_v1: true
   ```

### Git Workflow

```bash
# Create feature branch
git checkout -b feat/user-profile

# Make changes and commit frequently
git add .
git commit -m "feat: add user profile validation"

# Before merging, ensure QA passes
npm run qa

# Merge to main (only if tests pass)
git checkout main
git merge feat/user-profile
```

## 🏗️ Project Structure Deep Dive

### Directory Organization

```
project-root/
├── app/                    # Expo Router pages
│   ├── (auth)/            # Authentication group
│   │   └── login.tsx      # Login screen
│   ├── (home)/            # Main app group
│   │   └── index.tsx      # Home dashboard
│   ├── _layout.tsx        # Root layout
│   └── index.tsx          # Entry point
│
├── src/                   # Business logic
│   ├── auth/              # Authentication logic
│   │   └── useLogin.ts    # Login hook
│   ├── components/        # Reusable components
│   ├── hooks/             # Custom hooks
│   ├── services/          # API services
│   ├── state/             # State management
│   ├── utils/             # Utility functions
│   └── flags.ts           # Feature flags
│
├── __tests__/             # Test files
│   ├── unit/              # Unit tests
│   └── int/               # Integration tests
│
├── components/ui/         # GlueStack UI components
├── constants/             # App constants
├── assets/                # Images, fonts, icons
└── docs/                  # Documentation
```

### File Naming Conventions

- **Components**: PascalCase (`UserProfile.tsx`)
- **Hooks**: camelCase with "use" prefix (`useUserData.ts`)
- **Services**: PascalCase with "Service" suffix (`ApiService.ts`)
- **Utils**: camelCase (`formatDate.ts`)
- **Tests**: Match source file with suffix (`.unit.ts`, `.int.tsx`)
- **Types**: PascalCase with "Type" suffix (`UserType.ts`)

## 🧩 Adding New Features

### Creating a New Screen

1. **Create the Route File**
```typescript
// app/(group)/new-screen.tsx
import { VStack, Text, Button } from '@gluestack-ui/themed'
import { router } from 'expo-router'
import { flags } from '../../src/flags'

export default function NewScreen() {
  if (!flags.new_screen_v1) return null

  return (
    <VStack space="md" p="$4">
      <Text size="lg">New Screen</Text>
      <Button onPress={() => router.back()}>
        Go Back
      </Button>
    </VStack>
  )
}
```

2. **Add Feature Flag**
```typescript
// src/flags.ts
export const flags = {
  // ... existing flags
  new_screen_v1: false
}
```

3. **Create Tests**
```typescript
// __tests__/int/NewScreen.int.tsx
import { render } from '@testing-library/react-native'
import NewScreen from '../../app/(group)/new-screen'

it('renders new screen content', () => {
  const { getByText } = render(<NewScreen />)
  expect(getByText('New Screen')).toBeTruthy()
})
```

4. **Add Navigation**
```typescript
// In parent component
import { router } from 'expo-router'

<Button onPress={() => router.push('/(group)/new-screen')}>
  Go to New Screen
</Button>
```

### Creating Custom Components

1. **Component Structure**
```typescript
// src/components/UserCard.tsx
import React from 'react'
import { VStack, Text, Avatar } from '@gluestack-ui/themed'

interface UserCardProps {
  name: string
  email: string
  avatar?: string
  onPress?: () => void
}

export function UserCard({ name, email, avatar, onPress }: UserCardProps) {
  return (
    <VStack space="sm" p="$4" bg="$white" rounded="$md">
      <Avatar source={{ uri: avatar }} />
      <Text size="lg" fontWeight="$bold">{name}</Text>
      <Text size="sm" color="$gray600">{email}</Text>
    </VStack>
  )
}
```

2. **Component Tests**
```typescript
// __tests__/unit/UserCard.unit.tsx
import { render } from '@testing-library/react-native'
import { UserCard } from '../../src/components/UserCard'

it('displays user information', () => {
  const { getByText } = render(
    <UserCard name="John Doe" email="john@example.com" />
  )
  
  expect(getByText('John Doe')).toBeTruthy()
  expect(getByText('john@example.com')).toBeTruthy()
})
```

### Creating Custom Hooks

1. **Hook Implementation**
```typescript
// src/hooks/useApi.ts
import { useState, useEffect } from 'react'

interface UseApiResult<T> {
  data: T | null
  loading: boolean
  error: string | null
  refetch: () => void
}

export function useApi<T>(url: string): UseApiResult<T> {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await fetch(url)
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const result = await response.json()
      setData(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [url])

  return { data, loading, error, refetch: fetchData }
}
```

2. **Hook Tests**
```typescript
// __tests__/unit/useApi.unit.ts
import { renderHook, waitFor } from '@testing-library/react-native'
import { useApi } from '../../src/hooks/useApi'

global.fetch = jest.fn()

it('fetches data successfully', async () => {
  const mockData = { id: 1, name: 'Test' }
  ;(fetch as jest.Mock).mockResolvedValue({
    ok: true,
    json: async () => mockData
  })

  const { result } = renderHook(() => useApi('/api/test'))

  await waitFor(() => {
    expect(result.current.loading).toBe(false)
  })

  expect(result.current.data).toEqual(mockData)
  expect(result.current.error).toBeNull()
})
```

## 🎨 Customization Guide

### Branding Customization

1. **App Identity**
```json
// app.json
{
  "expo": {
    "name": "Your App Name",
    "slug": "your-app-slug",
    "description": "Your app description",
    "version": "1.0.0",
    "ios": {
      "bundleIdentifier": "com.yourcompany.yourapp"
    },
    "android": {
      "package": "com.yourcompany.yourapp"
    }
  }
}
```

2. **Visual Assets**
```bash
# Replace app icons
assets/images/icon.png          # App icon (1024x1024)
assets/images/adaptive-icon.png # Android adaptive icon
assets/images/splash-icon.png   # Splash screen icon
assets/images/favicon.png       # Web favicon
```

3. **Color Scheme**
```typescript
// constants/Colors.ts
export const Colors = {
  light: {
    primary: '#007AFF',      // Your primary brand color
    secondary: '#34C759',    // Your secondary color
    background: '#FFFFFF',   // Background color
    text: '#000000',         // Primary text color
    // ... other colors
  },
  dark: {
    primary: '#0A84FF',      // Adjusted for dark mode
    secondary: '#32D74B',    // Adjusted for dark mode
    background: '#000000',   // Dark background
    text: '#FFFFFF',         // Light text
    // ... other colors
  }
}
```

### Theme Customization

1. **GlueStack Theme**
```typescript
// components/ui/gluestack-ui-provider/index.tsx
import { config } from '@gluestack-ui/config'

// Customize the default config
const customConfig = {
  ...config,
  tokens: {
    ...config.tokens,
    colors: {
      ...config.tokens.colors,
      primary500: '#YOUR_PRIMARY_COLOR',
      secondary500: '#YOUR_SECONDARY_COLOR'
    }
  }
}
```

2. **Typography**
```typescript
// Add custom fonts
// assets/fonts/YourFont-Regular.ttf
// assets/fonts/YourFont-Bold.ttf

// Update font configuration
const customConfig = {
  ...config,
  tokens: {
    ...config.tokens,
    fonts: {
      heading: 'YourFont-Bold',
      body: 'YourFont-Regular'
    }
  }
}
```

### Environment Configuration

1. **Development Environment**
```bash
# .env.development
EXPO_PUBLIC_API_URL=https://dev-api.yourapp.com
EXPO_PUBLIC_APP_ENV=development
EXPO_PUBLIC_DEBUG_MODE=true
```

2. **Production Environment**
```bash
# .env.production
EXPO_PUBLIC_API_URL=https://api.yourapp.com
EXPO_PUBLIC_APP_ENV=production
EXPO_PUBLIC_DEBUG_MODE=false
```

## 🧪 Testing Best Practices

### Unit Testing Guidelines

1. **Test Structure**
```typescript
// __tests__/unit/utils.unit.ts
import { formatDate } from '../../src/utils/formatDate'

describe('formatDate', () => {
  it('formats date correctly', () => {
    const date = new Date('2023-12-25')
    const result = formatDate(date)
    expect(result).toBe('Dec 25, 2023')
  })

  it('handles invalid date', () => {
    const result = formatDate(null)
    expect(result).toBe('Invalid Date')
  })
})
```

2. **Hook Testing**
```typescript
// __tests__/unit/useCounter.unit.ts
import { renderHook, act } from '@testing-library/react-native'
import { useCounter } from '../../src/hooks/useCounter'

it('increments counter', () => {
  const { result } = renderHook(() => useCounter(0))
  
  act(() => {
    result.current.increment()
  })
  
  expect(result.current.count).toBe(1)
})
```

### Integration Testing Guidelines

1. **Component Testing**
```typescript
// __tests__/int/LoginScreen.int.tsx
import { render, fireEvent, waitFor } from '@testing-library/react-native'
import LoginScreen from '../../app/(auth)/login'

// Mock navigation
jest.mock('expo-router', () => ({
  router: {
    replace: jest.fn()
  }
}))

it('submits login form', async () => {
  const { getByA11yLabel, getByText } = render(<LoginScreen />)
  
  fireEvent.changeText(getByA11yLabel('Email'), 'test@example.com')
  fireEvent.changeText(getByA11yLabel('Password'), 'password123')
  fireEvent.press(getByText('Log in'))
  
  await waitFor(() => {
    expect(getByText('Loading...')).toBeTruthy()
  })
})
```

2. **Navigation Testing**
```typescript
// __tests__/int/Navigation.int.tsx
import { render, fireEvent } from '@testing-library/react-native'
import { router } from 'expo-router'
import HomeScreen from '../../app/(home)/index'

jest.mock('expo-router')

it('navigates to profile screen', () => {
  const { getByText } = render(<HomeScreen />)
  
  fireEvent.press(getByText('Profile'))
  
  expect(router.push).toHaveBeenCalledWith('/profile')
})
```

### Mocking Guidelines

1. **API Mocking**
```typescript
// __tests__/mocks/api.ts
export const mockApiResponse = {
  user: {
    id: 1,
    name: 'Test User',
    email: 'test@example.com'
  }
}

// In test files
global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve(mockApiResponse)
  })
)
```

2. **Navigation Mocking**
```typescript
// __tests__/mocks/expo-router.ts
export const mockRouter = {
  push: jest.fn(),
  replace: jest.fn(),
  back: jest.fn()
}

jest.mock('expo-router', () => ({
  router: mockRouter
}))
```

## 🚀 Performance Optimization

### Component Optimization

1. **Memoization**
```typescript
// Expensive component
const ExpensiveComponent = React.memo(({ data }: { data: any[] }) => {
  const processedData = useMemo(() => {
    return data.map(item => expensiveProcessing(item))
  }, [data])

  return (
    <FlatList
      data={processedData}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
    />
  )
})
```

2. **Callback Optimization**
```typescript
const ParentComponent = () => {
  const [count, setCount] = useState(0)
  
  // Memoize callback to prevent child re-renders
  const handlePress = useCallback(() => {
    setCount(prev => prev + 1)
  }, [])
  
  return (
    <ChildComponent onPress={handlePress} />
  )
}
```

### Bundle Optimization

1. **Lazy Loading**
```typescript
// Lazy load heavy components
const HeavyComponent = React.lazy(() => import('./HeavyComponent'))

function App() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <HeavyComponent />
    </Suspense>
  )
}
```

2. **Image Optimization**
```typescript
// Use optimized image loading
import { Image } from 'expo-image'

<Image
  source={{ uri: imageUrl }}
  placeholder={blurhash}
  contentFit="cover"
  transition={1000}
/>
```

## 🔧 Troubleshooting

### Common Issues and Solutions

1. **Metro Bundler Issues**
```bash
# Clear Metro cache
npx expo start --clear

# Reset Metro cache completely
npx expo start --clear --reset-cache

# Clear npm cache
npm cache clean --force
```

2. **TypeScript Errors**
```bash
# Check TypeScript configuration
npm run typecheck

# Restart TypeScript server in VS Code
# Cmd+Shift+P -> "TypeScript: Restart TS Server"
```

3. **Test Failures**
```bash
# Run tests with verbose output
npm run test -- --verbose

# Run specific test file
npm run test -- LoginScreen.int.tsx

# Update snapshots
npm run test -- --updateSnapshot
```

4. **Build Issues**
```bash
# Clean build directories
rm -rf node_modules
npm install

# For Android
cd android && ./gradlew clean && cd ..

# For iOS
cd ios && rm -rf build && cd ..
```

### Debugging Tips

1. **React Native Debugger**
```bash
# Install React Native Debugger
brew install --cask react-native-debugger

# Enable debugging in app
# Shake device -> "Debug" -> "Open Debugger"
```

2. **Console Logging**
```typescript
// Structured logging
console.log('User action:', { action: 'login', userId: 123 })

// Conditional logging
if (__DEV__) {
  console.log('Debug info:', debugData)
}
```

3. **Error Boundaries**
```typescript
// src/components/ErrorBoundary.tsx
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback />
    }

    return this.props.children
  }
}
```

## 📚 Advanced Topics

### State Management with Zustand

```bash
# Install Zustand
npm install zustand
```

```typescript
// src/state/store.ts
import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import AsyncStorage from '@react-native-async-storage/async-storage'

interface AppState {
  user: User | null
  theme: 'light' | 'dark'
  setUser: (user: User | null) => void
  setTheme: (theme: 'light' | 'dark') => void
}

export const useAppStore = create<AppState>()()
  persist(
    (set) => ({
      user: null,
      theme: 'light',
      setUser: (user) => set({ user }),
      setTheme: (theme) => set({ theme })
    }),
    {
      name: 'app-storage',
      storage: createJSONStorage(() => AsyncStorage)
    }
  )
)
```

### API Integration with React Query

```bash
# Install React Query
npm install @tanstack/react-query
```

```typescript
// src/hooks/useUsers.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { ApiService } from '../services/api'

export function useUsers() {
  return useQuery({
    queryKey: ['users'],
    queryFn: ApiService.getUsers
  })
}

export function useCreateUser() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ApiService.createUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] })
    }
  })
}
```

### Deep Linking

```typescript
// app.json
{
  "expo": {
    "scheme": "myapp",
    "web": {
      "bundler": "metro"
    }
  }
}

// Handle deep links
// app/_layout.tsx
import { useEffect } from 'react'
import { Linking } from 'react-native'
import { router } from 'expo-router'

export default function RootLayout() {
  useEffect(() => {
    const handleDeepLink = (url: string) => {
      // Parse URL and navigate
      const route = parseDeepLink(url)
      router.push(route)
    }

    Linking.addEventListener('url', handleDeepLink)
    
    return () => {
      Linking.removeAllListeners('url')
    }
  }, [])

  return <Stack />
}
```

## 🎯 Best Practices Summary

### Code Quality
- ✅ Use TypeScript strictly (no `any` types)
- ✅ Write tests for all new features
- ✅ Follow consistent naming conventions
- ✅ Use feature flags for new features
- ✅ Keep components small and focused
- ✅ Use proper error handling

### Performance
- ✅ Memoize expensive computations
- ✅ Optimize images and assets
- ✅ Use lazy loading for heavy components
- ✅ Avoid unnecessary re-renders
- ✅ Profile app performance regularly

### Testing
- ✅ Maintain 85%+ test coverage
- ✅ Test user interactions, not implementation
- ✅ Use proper mocking strategies
- ✅ Write both unit and integration tests
- ✅ Test error scenarios

### Development
- ✅ Run QA before every commit
- ✅ Use meaningful commit messages
- ✅ Keep feature branches small
- ✅ Document complex logic
- ✅ Review code before merging

This guide provides a solid foundation for developing with the template. For specific questions or advanced use cases, refer to the official documentation of the underlying technologies or create issues in the template repository.