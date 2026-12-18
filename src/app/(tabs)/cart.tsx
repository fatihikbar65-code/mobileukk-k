import { View, Text, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { CartItemCard } from '@/components/CartItemCard';
import { EmptyState } from '@/components/EmptyState';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useCart } from '@/context/CartContext';
import { Colors } from '@/theme/colors';
import { formatCurrency } from '@/utils/format';

export default function CartScreen() {
  const { items, updateQuantity, removeFromCart, getTotal, getTotalItems } = useCart();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Keranjang</Text>
        <Text style={styles.subtitle}>{getTotalItems()} tiket</Text>
      </View>

      {items.length === 0
        ? <EmptyState icon="cart-outline" title="Keranjang Kosong" message="Tambahkan tiket konser favoritmu." actionLabel="Cari Konser" onAction={() => router.navigate('/(tabs)')} />
        : (
          <FlatList
            data={items}
            keyExtractor={(i) => i.id}
            renderItem={({ item }) => (
              <CartItemCard
                item={item}
                onQuantityChange={(q) => updateQuantity(item.id, q)}
                onRemove={() => removeFromCart(item.id)}
              />
            )}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
          />
        )}

      {items.length > 0 && (
        <View style={styles.bar}>
          <View>
            <Text style={styles.barLabel}>Total</Text>
            <Text style={styles.barTotal}>{formatCurrency(getTotal())}</Text>
          </View>
          <View style={{ width: 150 }}>
            <PrimaryButton title="Checkout" onPress={() => router.push('/checkout')} />
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  header: { paddingHorizontal: 16, paddingTop: 10, paddingBottom: 12, flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  title: { fontSize: 22, fontWeight: '700', color: Colors.text },
  subtitle: { fontSize: 13, color: Colors.textMuted },
  list: { paddingHorizontal: 16, paddingBottom: 100 },
  bar: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 14,
    backgroundColor: Colors.surface, borderTopWidth: 1, borderTopColor: Colors.border,
  },
  barLabel: { fontSize: 12, color: Colors.textMuted },
  barTotal: { fontSize: 20, fontWeight: '700', color: Colors.primary },
});
