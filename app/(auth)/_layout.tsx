import { Stack } from 'expo-router';

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="buyer/login" />
      <Stack.Screen name="buyer/signup" />
      <Stack.Screen name="seller/login" />
      <Stack.Screen name="seller/signup" />
    </Stack>
  );
}
