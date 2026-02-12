import { Stack, useRouter, useSegments } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, Platform, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import "../assets/styles/global.css";
import { AuthProvider, useAuth } from '../context/AuthContext';

/**
 * NativeWind v4 Web Styles Injection
 * This ensures Tailwind's "Preflight" resets work on the web.
 */
if (Platform.OS === 'web' && typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `
    * { border-width: 0; border-style: solid; box-sizing: border-box; }
    html, body, #root { height: 100%; display: flex; flex-direction: column; }
  `;
  document.head.appendChild(style);
}

function RootLayoutNav() {
  const { session, isLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === '(auth)';

    if (!session && !inAuthGroup) {
      // Not logged in? Go to login
      router.replace('/(auth)/login'); 
    } else if (session && inAuthGroup) {
      // Logged in? Go to main dashboard
      router.replace('/(tabs)');
    }
  }, [session, isLoading, segments]);

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center bg-slate-50">
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="apply" options={{ presentation: 'modal' }} />
      <Stack.Screen name="contribute" options={{ presentation: 'modal' }} />
    </Stack>
  );
}

/**
 * Root Layout Component
 * Wrapped in SafeAreaProvider to fix the deprecation warning
 * and ensure proper layout on Android/iOS.
 */
export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <RootLayoutNav />
      </AuthProvider>
    </SafeAreaProvider>
  );
}