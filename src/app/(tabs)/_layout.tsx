import { Tabs } from 'expo-router';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Colors } from '@/theme/colors';
import { useCart } from '@/context/CartContext';

type C = string;

export default function TabLayout() {
  const { getTotalItems } = useCart();
  const n = getTotalItems();

  return (
    <Tabs screenOptions={{
      tabBarActiveTintColor: Colors.primary,
      tabBarInactiveTintColor: Colors.textMuted,
      headerShown: false,
      tabBarStyle: {
        backgroundColor: Colors.surface,
        borderTopColor: Colors.border,
        borderTopWidth: 1,
        height: 60,
        paddingBottom: 6,
        paddingTop: 6,
      },
      tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
    }}>
      <Tabs.Screen name="index"        options={{ title: 'Beranda',   tabBarIcon: ({ color }) => <MaterialIcons name="home"                size={22} color={color as C} /> }} />
      <Tabs.Screen name="favorites"    options={{ title: 'Favorit',   tabBarIcon: ({ color }) => <MaterialIcons name="favorite-border"    size={22} color={color as C} /> }} />
      <Tabs.Screen name="cart"         options={{ title: 'Keranjang', tabBarIcon: ({ color }) => <MaterialIcons name="shopping-cart"      size={22} color={color as C} />, tabBarBadge: n > 0 ? n : undefined, tabBarBadgeStyle: { backgroundColor: Colors.accent, fontSize: 10 } }} />
      <Tabs.Screen name="transactions" options={{ title: 'Tiket',     tabBarIcon: ({ color }) => <MaterialIcons name="confirmation-number" size={22} color={color as C} /> }} />
      <Tabs.Screen name="profile"      options={{ title: 'Profil',    tabBarIcon: ({ color }) => <MaterialIcons name="person-outline"    size={22} color={color as C} /> }} />
    </Tabs>
  );
}
