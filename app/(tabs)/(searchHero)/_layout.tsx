import { Stack } from 'expo-router';
export default function SearchHeroLayout() {
  return (
    <Stack>
      <Stack.Screen name="SearchHeroComponent" options={{ headerShown: false }} />
    </Stack>
  );
}