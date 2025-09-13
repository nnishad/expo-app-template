import { renderHook, act } from '@testing-library/react-native';
import { useLogin } from '../../src/auth/useLogin';

global.fetch = jest.fn();

beforeEach(() => {
  jest.clearAllMocks();
});

it('sets error on 401', async () => {
  (fetch as jest.Mock).mockResolvedValue({ ok: false });
  const { result } = renderHook(() => useLogin());
  await act(async () => {
    await result.current.login('a@b.com', 'x');
  });
  expect(result.current.error).toBe('Invalid credentials');
});

it('sets network error on fetch failure', async () => {
  (fetch as jest.Mock).mockRejectedValue(new Error('Network error'));
  const { result } = renderHook(() => useLogin());
  await act(async () => {
    await result.current.login('a@b.com', 'password123');
  });
  expect(result.current.error).toBe('Network error');
});

it('returns true on successful login', async () => {
  (fetch as jest.Mock).mockResolvedValue({ ok: true });
  const { result } = renderHook(() => useLogin());
  let loginResult: boolean;
  await act(async () => {
    loginResult = await result.current.login('a@b.com', 'password123');
  });
  expect(loginResult!).toBe(true);
  expect(result.current.error).toBe(null);
});