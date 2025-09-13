# Expo React Native TypeScript Template

A comprehensive starter template for Expo React Native applications with TypeScript, following strict development practices and test-driven development.

## Stack

- **App**: Expo (SDK 51+), React Native, TypeScript, expo-router
- **UI**: GlueStack UI v3 with Tailwind CSS
- **Testing**: Jest (`jest-expo`) + `@testing-library/react-native`
- **State Management**: Ready for React Query or Zustand (optional)
- **Navigation**: expo-router with file-based routing

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm run qa

# Type checking
npm run typecheck
```

## Project Structure

```
app/                    # File-based routing (expo-router)
  _layout.tsx          # Root layout with GlueStack provider
  index.tsx            # Entry point (redirects to home)
  (auth)/
    login.tsx          # Login screen
  (home)/
    index.tsx          # Home screen

src/                    # Source code
  components/          # Reusable components
  hooks/              # Custom hooks
  services/           # API calls and side effects
  state/              # State management
  utils/              # Utility functions
  auth/
    useLogin.ts        # Authentication hook
  flags.ts            # Feature flags

__tests__/             # Test files
  unit/               # Unit tests
  int/                # Integration tests

components/ui/         # GlueStack UI components
```

## Available Scripts

- `npm run dev` - Start Expo development server with cache cleared
- `npm run android` - Run on Android device/emulator
- `npm run typecheck` - Run TypeScript type checking
- `npm run test` - Run all tests
- `npm run test:unit` - Run unit tests only
- `npm run test:int` - Run integration tests only
- `npm run test:changed` - Run tests for changed files
- `npm run qa` - Run type checking and tests (quality assurance)

## Development Workflow

### Feature Development Loop

1. Write one-line story and acceptance criteria
2. Write failing unit and integration tests
3. Implement behind a feature flag
4. Run `npm run qa` - fix any failures immediately
5. Manually test on device
6. Update documentation and toggle feature flag

### Testing Strategy

- **Unit Tests**: Test individual functions, hooks, and utilities
- **Integration Tests**: Test component behavior with providers
- **Coverage Thresholds**: 80% branches, 85% functions/lines/statements

### Feature Flags

All new features should be implemented behind feature flags in `src/flags.ts`:

```typescript
export const flags = {
  auth_login_v1: true,
  new_feature_v1: false  // Toggle when ready
}
```

## Configuration Files

### TypeScript (`tsconfig.json`)
- Strict mode enabled
- ES2020 target
- Unchecked indexed access prevention

### Jest (`jest.config.js`)
- Separate unit and integration test projects
- Coverage thresholds enforced
- React Native Testing Library setup

### Package.json
- All required dependencies included
- Scripts for development workflow
- Proper Expo and React Native versions

## Example Components

### Login Screen
- Email/password validation
- Loading states
- Error handling
- Accessibility labels
- Feature flag controlled

### Home Screen
- Simple welcome screen
- Navigation example
- Feature flag controlled

## Best Practices

1. **Contract First**: Define props, events, schemas before implementation
2. **Test-Driven**: Write tests before implementation
3. **Feature Flags**: Gate all new features
4. **Type Safety**: Strict TypeScript configuration
5. **Performance**: Aim for 60fps, memoize when needed
6. **Accessibility**: Include accessibility labels on interactive elements
7. **Local-First**: No CI/CD dependencies, safety through tests

## Customization

### Adding New Screens
1. Create file in `app/` directory following expo-router conventions
2. Add feature flag in `src/flags.ts`
3. Write tests in `__tests__/`
4. Implement component with feature flag check

### Adding New Hooks
1. Create hook in `src/hooks/`
2. Write unit tests in `__tests__/unit/`
3. Export from appropriate index file

### Adding State Management
1. Install React Query or Zustand
2. Create state files in `src/state/`
3. Add provider to `app/_layout.tsx` if needed

## Environment Variables

Create `.env` file for environment-specific configuration:

```
EXPO_PUBLIC_API=https://your-api-endpoint.com
```

## Deployment

This template is designed for local development. For deployment:

1. Configure app.json for your app
2. Set up proper environment variables
3. Build with `expo build` or EAS Build
4. Test thoroughly on physical devices

## Quality Assurance

Before any commit or deployment:

```bash
npm run qa
```

This runs type checking and all tests. All must pass before proceeding.

## Support

This template follows the project rules defined in `.trae/rules/project_rules.md`. Refer to that document for detailed development guidelines and best practices.