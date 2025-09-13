# PROJECT_RULES.md

## 0) Stack
- App: Expo (SDK 51+), React Native, TypeScript, expo-router.
- UI: gluestack UI. Scaffold via `npm create gluestack@latest`.
- Tests: Jest (`jest-expo`) + `@testing-library/react-native` for unit and integration.
- Optional state: React Query or Zustand. Side effects live in `src/services`.

---

## 1) Setup

```bash
# Scaffold
npm create gluestack@latest

# Router and deps
npm i expo-router
npx expo install react-native-safe-area-context react-native-svg

# Testing
npm i -D typescript jest jest-expo ts-jest @types/jest \
  @testing-library/react-native @testing-library/jest-native
```

`tsconfig.json` (strict, fast feedback):
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM"],
    "jsx": "react-jsx",
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "skipLibCheck": true,
    "types": ["jest", "react"]
  },
  "include": ["app", "src", "**/*.ts", "**/*.tsx"]
}
```

`package.json` scripts (local only):
```json
{
  "scripts": {
    "dev": "expo start -c",
    "android": "expo run:android",
    "typecheck": "tsc --noEmit",
    "test": "jest --passWithNoTests",
    "test:unit": "jest --selectProjects unit",
    "test:int": "jest --selectProjects int",
    "test:changed": "jest -o",
    "qa": "npm run typecheck && npm run test"
  }
}
```

`jest.config.js`:
```js
module.exports = {
  projects: [
    {
      displayName: 'unit',
      preset: 'jest-expo',
      testMatch: ['<rootDir>/**/__tests__/**/*.unit.(ts|tsx)'],
      setupFilesAfterEnv: ['@testing-library/jest-native/extend-expect']
    },
    {
      displayName: 'int',
      preset: 'jest-expo',
      testMatch: ['<rootDir>/**/__tests__/**/*.int.(ts|tsx)'],
      setupFilesAfterEnv: ['@testing-library/jest-native/extend-expect']
    }
  ],
  collectCoverageFrom: ['app/**/*.{ts,tsx}', 'src/**/*.{ts,tsx}'],
  coverageDirectory: 'coverage',
  coverageThreshold: {
    global: { branches: 80, functions: 85, lines: 85, statements: 85 }
  },
  testPathIgnorePatterns: ['/node_modules/', '/android/', '/ios/']
}
```

Suggested folders:
```
app/
  _layout.tsx
  (auth)/login.tsx
  (home)/index.tsx
src/
  components/
  hooks/
  services/
  state/
  utils/
__tests__/
  unit/
  int/
```

Feature flags:
```ts
// src/flags.ts
export const flags = { auth_login_v1: true }
```

---

## 2) Execution loop per feature
1. Write one-line story and acceptance criteria.  
2. Write failing unit and integration tests.  
3. Implement behind a feature flag.  
4. `npm run qa`. If any test fails, fix now. Do not continue.  
5. Manually probe on Android.  
6. Update docs. Toggle flag on only when green.  

---

## 3) Change safety
- Contract first. Define props, events, schemas.  
- Do not change shared contracts without contract tests.  
- Keep UI pure. Mock IO in unit tests.  
- Every bug gets a regression test.  
- If old tests break, update acceptance or provide a compatibility layer gated by a flag.

---

## 4) Branching (local-first)
- `main` always runnable.  
- Work on `feat/<slug>` or `fix/<slug>`.  
- Merge only after local green tests.  

---

## 5) Definition of Ready
- Inputs, outputs, errors listed.  
- Test plan (unit + integration).  
- Flag name chosen.  

## 6) Definition of Done
- All tests pass locally.  
- Coverage meets thresholds.  
- Flag wired.  
- Screenshots recorded for UI changes.  

---

## 7) Performance and UX
- Aim 60 fps. Memoize lists. Avoid unnecessary re-renders.  
- First meaningful paint < 2 s on mid-range Android.  
- A11y labels on touch targets.  

---

## 8) Agent SOP (top-tier behavior)
- State invariants that must never regress.  
- Pick the simplest design that satisfies acceptance.  
- Surface risks early: navigation, async, platform quirks.  
- Keep slices independent and demoable.  

Execution cycle:
1) Write tests for happy path and key edges.  
2) Implement minimal code to pass.  
3) `npm run qa`. Fix red immediately.  
4) Probe on device. If drift, encode as tests, then refactor.  

When tests fail:
- Stop. Read failure. Expand tests if case is valid.  
- For breaking changes, add compatibility or version the contract behind a flag.  
- Commit only on green.  

Regression shield:
- Prefer explicit assertions over snapshots for shared utilities and hooks.  
- Maintain route existence tests for navigation.  

---

## 9) Big-task decomposition
Rule:
- Slice by user outcomes, not layers.  
- Each slice ≤ 2 hours and ends with tests.  
- Order by dependency.  
- After each slice: run QA. Fix red.  

Example slices for “Profile with edit and avatar”:
1) Read-only profile view.  
2) Edit form validation.  
3) Submit mutation with optimistic UI.  
4) Avatar picker with Android permissions.  
5) Offline retry.  

Each slice includes:
- Unit tests for hooks/utils.  
- Integration test for the screen with providers.  
- Flag toggled locally after green.  

---

## 10) GlueStack + Router scaffold

`app/_layout.tsx`
```tsx
import { Stack } from 'expo-router'
export default function Root() {
  return <Stack screenOptions={{ headerShown: false }} />
}
```

`app/(auth)/login.tsx`
```tsx
import { Button, Input, VStack, Text } from '@gluestack-ui/themed'
import { useState } from 'react'
import { router } from 'expo-router'
import { useLogin } from '../../src/auth/useLogin'
import { flags } from '../../src/flags'

export default function LoginScreen() {
  if (!flags.auth_login_v1) return null
  const { login, loading, error } = useLogin()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && password.length >= 6

  return (
    <VStack space="md" p="$4">
      <Text size="lg">Login</Text>
      <Input accessibilityLabel="Email" placeholder="Email" value={email} onChangeText={setEmail} />
      <Input accessibilityLabel="Password" placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
      {error ? <Text accessibilityLabel="Error">{error}</Text> : null}
      <Button isDisabled={!valid || loading} onPress={async () => {
        const ok = await login(email, password)
        if (ok) router.replace('/home')
      }}>
        Log in
      </Button>
    </VStack>
  )
}
```

`src/auth/useLogin.ts`
```ts
import { useState } from 'react'

export function useLogin() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  return {
    loading,
    error,
    async login(email: string, password: string) {
      setLoading(true); setError(null)
      try {
        const res = await fetch(`${process.env.EXPO_PUBLIC_API}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        })
        if (!res.ok) { setError('Invalid credentials'); return false }
        return true
      } catch {
        setError('Network error'); return false
      } finally {
        setLoading(false)
      }
    }
  }
}
```

---

## 11) Test templates

Unit (`__tests__/auth/useLogin.unit.ts`):
```tsx
import { renderHook, act } from '@testing-library/react-native'
import { useLogin } from '../../src/auth/useLogin'

global.fetch = jest.fn()

it('sets error on 401', async () => {
  ;(fetch as jest.Mock).mockResolvedValue({ ok: false })
  const { result } = renderHook(() => useLogin())
  await act(async () => { await result.current.login('a@b.com', 'x') })
  expect(result.current.error).toBe('Invalid credentials')
})
```

Integration (`__tests__/auth/LoginScreen.int.tsx`):
```tsx
import { render, fireEvent } from '@testing-library/react-native'
import LoginScreen from '../../app/(auth)/login'

it('disables button for invalid email', () => {
  const { getByA11yLabel, getByText } = render(<LoginScreen />)
  fireEvent.changeText(getByA11yLabel('Email'), 'bad')
  fireEvent.changeText(getByA11yLabel('Password'), '123456')
  expect(getByText('Log in').props.isDisabled).toBe(true)
})
```

---

## 12) Local-only policy
- No CI/CD. No external gates.  
- Safety comes from tests, flags, and disciplined slicing.  
- If tests fail, fix before any further change.
