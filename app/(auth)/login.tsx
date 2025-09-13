import { Button, ButtonText } from '@/components/ui/button';
import { Input, InputField } from '@/components/ui/input';
import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { useState } from 'react';
import { router } from 'expo-router';
import { useLogin } from '../../src/auth/useLogin';
import { flags } from '../../src/flags';

export default function LoginScreen() {
  if (!flags.auth_login_v1) return null;
  const { login, loading, error } = useLogin();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && password.length >= 6;

  return (
    <VStack space="md" className="p-4">
      <Text size="lg">Login</Text>
      <Input>
        <InputField
          accessibilityLabel="Email"
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
        />
      </Input>
      <Input>
        <InputField
          accessibilityLabel="Password"
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
      </Input>
      {error ? <Text accessibilityLabel="Error">{error}</Text> : null}
      <Button
        isDisabled={!valid || loading}
        onPress={async () => {
          const ok = await login(email, password);
          if (ok) router.replace('/(home)');
        }}
      >
        <ButtonText>Log in</ButtonText>
      </Button>
    </VStack>
  );
}