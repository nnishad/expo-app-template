import { useEffect, useState } from 'react';
import { router } from 'expo-router';
import { View, Text } from 'react-native';

export default function Index() {
  const [isNavigating, setIsNavigating] = useState(false);

  useEffect(() => {
    const navigate = async () => {
      setIsNavigating(true);
      // Small delay to ensure the component is mounted
      await new Promise(resolve => setTimeout(resolve, 100));
      router.replace('/(home)');
    };
    
    navigate();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Loading...</Text>
    </View>
  );
}
