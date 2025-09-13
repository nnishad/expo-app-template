import { useState } from 'react';

export function useLogin() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return {
    loading,
    error,
    async login(email: string, password: string) {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${process.env.EXPO_PUBLIC_API}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });
        if (!res.ok) {
          setError('Invalid credentials');
          return false;
        }
        return true;
      } catch {
        setError('Network error');
        return false;
      } finally {
        setLoading(false);
      }
    }
  };
}