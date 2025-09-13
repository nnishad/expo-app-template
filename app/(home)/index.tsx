import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { router } from 'expo-router';
import { flags } from '../../src/flags';

export default function HomeScreen() {
  if (!flags.home_screen_v1) return null;

  return (
    <VStack space="md" className="p-4 flex-1 justify-center items-center">
      <Text size="2xl">Welcome Home!</Text>
      <Text>This is your home screen.</Text>
      <Button
        onPress={() => {
          router.push('/login');
        }}
      >
        <Text>Go to Login</Text>
      </Button>
    </VStack>
  );
}