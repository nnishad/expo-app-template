# Expo React Native TypeScript Template

A comprehensive starter template for building modern React Native applications with Expo, TypeScript, GlueStack UI, and best practices baked in.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)

### Setup New Project

```bash
# Clone this template
git clone <your-template-repo> my-new-app
cd my-new-app

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start development server
npm run dev
```

### First Run

1. **Install Expo Go** on your mobile device
2. **Scan QR code** from terminal or browser
3. **Login screen** should appear - this validates the setup

## 📋 Template Overview

### Tech Stack
- **Framework**: Expo SDK 51+
- **Language**: TypeScript (strict mode)
- **UI Library**: GlueStack UI
- **Navigation**: expo-router (file-based)
- **Testing**: Jest + React Native Testing Library
- **Styling**: NativeWind (Tailwind CSS)
- **State Management**: Built-in React hooks (extensible to Zustand/React Query)

### Project Structure

```
app/                    # File-based routing (expo-router)
├── (auth)/            # Auth group routes
│   └── login.tsx      # Login screen
├── (home)/            # Home group routes  
│   └── index.tsx      # Home screen
├── _layout.tsx        # Root layout
└── index.tsx          # Entry point

src/                   # Business logic
├── auth/              # Authentication logic
├── components/        # Reusable components
├── hooks/             # Custom hooks
├── services/          # API calls, external services
├── state/             # State management
├── utils/             # Utility functions
└── flags.ts           # Feature flags

__tests__/             # Test files
├── unit/              # Unit tests (*.unit.ts)
└── int/               # Integration tests (*.int.tsx)

components/ui/         # GlueStack UI components
```

### Key Features

✅ **Type Safety**: Strict TypeScript configuration  
✅ **Testing Ready**: Jest + RTL setup with unit/integration separation  
✅ **Feature Flags**: Built-in feature flag system  
✅ **Navigation**: File-based routing with expo-router  
✅ **UI Components**: Complete GlueStack UI component library  
✅ **Development Tools**: Hot reload, type checking, linting  
✅ **Production Ready**: Optimized build configuration  

## 🛠 Development Workflow

### Daily Development

```bash
# Start with clean cache
npm run dev

# Run type checking
npm run typecheck

# Run tests
npm run test

# Run QA (type check + tests)
npm run qa
```

### Feature Development Process

1. **Write Story**: One-line feature description
2. **Write Tests**: Unit and integration tests (failing)
3. **Implement**: Code behind feature flag
4. **QA Check**: `npm run qa` must pass
5. **Manual Test**: Test on Android device
6. **Enable Flag**: Toggle feature flag on

### Available Scripts

```json
{
  "dev": "expo start -c",           // Start with clear cache
  "android": "expo run:android",    // Run on Android
  "typecheck": "tsc --noEmit",      // Type checking only
  "test": "jest --passWithNoTests", // Run all tests
  "test:unit": "jest --selectProjects unit",
  "test:int": "jest --selectProjects int",
  "test:changed": "jest -o",        // Test changed files
  "qa": "npm run typecheck && npm run test"
}
```

## 🧪 Testing Strategy

### Test Organization

- **Unit Tests** (`*.unit.ts`): Test individual functions, hooks, utilities
- **Integration Tests** (`*.int.tsx`): Test component behavior and user interactions

### Test Examples

**Unit Test** (`__tests__/unit/useLogin.unit.ts`):
```typescript
import { renderHook, act } from '@testing-library/react-native'
import { useLogin } from '../../src/auth/useLogin'

global.fetch = jest.fn()

it('sets error on 401', async () => {
  ;(fetch as jest.Mock).mockResolvedValue({ ok: false })
  const { result } = renderHook(() => useLogin())
  await act(async () => { 
    await result.current.login('a@b.com', 'x') 
  })
  expect(result.current.error).toBe('Invalid credentials')
})
```

**Integration Test** (`__tests__/int/LoginScreen.int.tsx`):
```typescript
import { render, fireEvent } from '@testing-library/react-native'
import LoginScreen from '../../app/(auth)/login'

it('disables button for invalid email', () => {
  const { getByA11yLabel, getByText } = render(<LoginScreen />)
  fireEvent.changeText(getByA11yLabel('Email'), 'bad')
  fireEvent.changeText(getByA11yLabel('Password'), '123456')
  expect(getByText('Log in').props.isDisabled).toBe(true)
})
```

### Coverage Requirements

- **Branches**: 80%
- **Functions**: 85% 
- **Lines**: 85%
- **Statements**: 85%

## 🚩 Feature Flags

### Usage

**Define flags** (`src/flags.ts`):
```typescript
export const flags = {
  auth_login_v1: true,
  new_dashboard: false,
  beta_feature: false
}
```

**Use in components**:
```typescript
import { flags } from '../../src/flags'

export default function NewFeature() {
  if (!flags.beta_feature) return null
  
  return <Text>Beta Feature Content</Text>
}
```

### Best Practices

- Use descriptive flag names: `feature_description_version`
- Start with `false` for new features
- Remove flags after feature is stable
- Test both flag states

## 🎨 Customization Guide

### Branding

1. **App Name**: Update `app.json` → `name` and `displayName`
2. **Bundle ID**: Update `app.json` → `expo.ios.bundleIdentifier` and `expo.android.package`
3. **Icons**: Replace files in `assets/images/`
4. **Colors**: Modify `constants/Colors.ts`

### Adding New Screens

1. **Create route file**: `app/(group)/screen-name.tsx`
2. **Add navigation**: Use `router.push('/screen-name')`
3. **Add tests**: Create corresponding test files
4. **Feature flag**: Wrap in feature flag if needed

### Adding New Components

1. **Create component**: `src/components/MyComponent.tsx`
2. **Add types**: Define props interface
3. **Add tests**: Unit and integration tests
4. **Export**: Add to index file if needed

### State Management

**For simple state**: Use React hooks
```typescript
const [state, setState] = useState(initialValue)
```

**For complex state**: Add Zustand
```bash
npm install zustand
```

**For server state**: Add React Query
```bash
npm install @tanstack/react-query
```

### API Integration

1. **Environment variables**: Add to `.env`
2. **Service layer**: Create in `src/services/`
3. **Error handling**: Implement consistent error patterns
4. **Testing**: Mock API calls in tests

## 🔧 Common Patterns

### Custom Hook Pattern

```typescript
// src/hooks/useApi.ts
import { useState, useEffect } from 'react'

export function useApi<T>(url: string) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(setData)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [url])

  return { data, loading, error }
}
```

### Screen Component Pattern

```typescript
// app/my-screen.tsx
import { VStack, Text, Button } from '@gluestack-ui/themed'
import { router } from 'expo-router'
import { flags } from '../src/flags'

export default function MyScreen() {
  if (!flags.my_screen_v1) return null

  return (
    <VStack space="md" p="$4">
      <Text size="lg">My Screen</Text>
      <Button onPress={() => router.back()}>
        Go Back
      </Button>
    </VStack>
  )
}
```

### Service Layer Pattern

```typescript
// src/services/api.ts
const API_BASE = process.env.EXPO_PUBLIC_API_URL

export class ApiService {
  static async post<T>(endpoint: string, data: any): Promise<T> {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`)
    }
    
    return response.json()
  }
}
```

## 🐛 Troubleshooting

### Common Issues

**Metro bundler cache issues**:
```bash
npm run dev  # Starts with --clear-cache
# or
npx expo start --clear
```

**TypeScript errors**:
```bash
npm run typecheck  # Check types without building
```

**Test failures**:
```bash
npm run test:changed  # Run only changed tests
npm run test -- --verbose  # Detailed test output
```

**Android build issues**:
```bash
cd android && ./gradlew clean  # Clean Android build
cd .. && npm run android
```

**iOS build issues**:
```bash
cd ios && rm -rf build  # Clean iOS build
cd .. && npx expo run:ios
```

### Performance Issues

**Slow navigation**:
- Check for unnecessary re-renders
- Use `React.memo()` for expensive components
- Optimize images (use WebP format)

**Memory leaks**:
- Clean up subscriptions in `useEffect`
- Avoid creating objects in render functions
- Use `useMemo` and `useCallback` appropriately

### Development Tips

1. **Always run QA before committing**: `npm run qa`
2. **Use feature flags for new features**
3. **Write tests first** (TDD approach)
4. **Keep components small and focused**
5. **Use TypeScript strictly** - don't use `any`
6. **Test on real devices**, not just simulators

## 📚 Additional Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [GlueStack UI Documentation](https://ui.gluestack.io/)
- [Expo Router Documentation](https://expo.github.io/router/)
- [Jest Documentation](https://jestjs.io/)
- [React Native Testing Library](https://callstack.github.io/react-native-testing-library/)

## 🤝 Contributing

When contributing to projects built with this template:

1. Follow the established patterns
2. Write tests for new features
3. Use feature flags for experimental features
4. Ensure `npm run qa` passes
5. Test on Android devices
6. Update documentation

---

**Happy coding! 🚀**