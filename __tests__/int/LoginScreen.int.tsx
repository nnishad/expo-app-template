import { render, fireEvent } from '@testing-library/react-native';
import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import LoginScreen from '../../app/(auth)/login';

// Mock the useLogin hook
jest.mock('../../src/auth/useLogin', () => ({
  useLogin: () => ({
    login: jest.fn(),
    loading: false,
    error: null
  })
}));

// Mock expo-router
jest.mock('expo-router', () => ({
  router: {
    replace: jest.fn()
  }
}));

// Mock nativewind useColorScheme, vars, and cssInterop
jest.mock('nativewind', () => ({
  useColorScheme: () => ({
    colorScheme: 'light',
    setColorScheme: jest.fn()
  }),
  vars: (config: any) => config,
  cssInterop: jest.fn()
}));

const renderWithProvider = (component: React.ReactElement) => {
  return render(
    <GluestackUIProvider mode="light">
      {component}
    </GluestackUIProvider>
  );
};

it('shows login form with inputs and button', () => {
  const { getByPlaceholderText, getByText } = renderWithProvider(<LoginScreen />);
  expect(getByPlaceholderText('Email')).toBeTruthy();
  expect(getByPlaceholderText('Password')).toBeTruthy();
  expect(getByText('Log in')).toBeTruthy();
});

it('allows text input in email and password fields', () => {
  const { getByPlaceholderText } = renderWithProvider(<LoginScreen />);
  const emailInput = getByPlaceholderText('Email');
  const passwordInput = getByPlaceholderText('Password');
  
  fireEvent.changeText(emailInput, 'test@example.com');
  fireEvent.changeText(passwordInput, '123456');
  
  expect(emailInput.props.value).toBe('test@example.com');
  expect(passwordInput.props.value).toBe('123456');
});

it('renders login button that can be pressed', () => {
  const { getByText } = renderWithProvider(<LoginScreen />);
  const loginButton = getByText('Log in');
  expect(loginButton).toBeTruthy();
  
  // Test that the button can be found and is rendered
  fireEvent.press(loginButton.parent!);
  // If no error is thrown, the button is pressable
});