import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import { TransactionProvider } from '@/context/TransactionContext';
import { FavoritesProvider } from '@/context/FavoritesContext';
import { LoadingScreen } from '@/components/LoadingScreen';

function RootStack() {
  const { isLoading } = useAuth();

  const [fontsLoaded] = useFonts({
    ...MaterialIcons.font,
    ...MaterialCommunityIcons.font,
  });

  if (isLoading || !fontsLoaded) return <LoadingScreen />;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="concert" />
      <Stack.Screen name="checkout" />
      <Stack.Screen name="order-success" />
      <Stack.Screen name="transaction" />
      <Stack.Screen name="eticket" />
      <Stack.Screen name="edit-profile" />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <FavoritesProvider>
        <CartProvider>
          <TransactionProvider>
            <RootStack />
            <StatusBar style="dark" />
          </TransactionProvider>
        </CartProvider>
      </FavoritesProvider>
    </AuthProvider>
  );
}
