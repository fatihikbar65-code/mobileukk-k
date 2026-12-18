import { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { ScreenHeader } from '@/components/ScreenHeader';
import { router } from 'expo-router';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { useTransactions } from '@/context/TransactionContext';
import { PrimaryButton } from '@/components/PrimaryButton';
import { Colors, PaymentMethods } from '@/theme/colors';
import { formatCurrency } from '@/utils/format';
import type { PaymentMethod } from '@/types';

export default function CheckoutScreen() {
  const { user } = useAuth();
  const { items, getTotal, clearCart } = useCart();
  const { addTransaction } = useTransactions();
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>('transfer_bank');
  const [loading, setLoading] = useState(false);

  function handlePay() {
    if (!user || items.length === 0) return;
    setLoading(true);
    const transaction = addTransaction(user.id, items, getTotal(), selectedPayment);
    clearCart();
    setLoading(false);
    router.replace({ pathname: '/order-success', params: { transactionId: transaction.id, total: String(transaction.totalAmount) } });
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Checkout" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 110 }}>
        {/* Order summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ringkasan Pesanan</Text>
          <View style={styles.card}>
            {items.map((item, i) => (
              <View key={item.id}>
                {i > 0 && <View style={styles.divider} />} 
                <View style={styles.orderRow}>
                  <Image source={{ uri: item.image }} style={styles.orderImg} resizeMode="cover" />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.orderTitle} numberOfLines={1}>{item.concertTitle}</Text>
                    <Text style={styles.orderSub}>{item.ticketCategory} · {item.quantity} tiket</Text>
                  </View>
                  <Text style={styles.orderPrice}>{formatCurrency(item.price * item.quantity)}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
        

        {/* Payment method */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Metode Pembayaran</Text>
          <View style={styles.card}>
            {PaymentMethods.map((m, i) => (
              <View key={m.id}>
                {i > 0 && <View style={styles.divider} />}
                <Pressable
                  onPress={() => setSelectedPayment(m.id)}
                  style={[styles.payRow, selectedPayment === m.id && styles.payRowActive]}
                >
                  <View style={styles.payIconBox}>
                    <MaterialCommunityIcons name={m.icon as any} size={20} color={Colors.primary} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.payName}>{m.name}</Text>
                    <Text style={styles.payDesc}>{m.description}</Text>
                  </View>
                  <View style={[styles.radio, selectedPayment === m.id && styles.radioActive]}>
                    {selectedPayment === m.id && <View style={styles.radioDot} />}
                  </View>
                </Pressable>
              </View>
            ))}
          </View>
        </View>

        {/* Total */}
        <View style={styles.section}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total Pembayaran</Text>
            <Text style={styles.totalVal}>{formatCurrency(getTotal())}</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bar}>
        <PrimaryButton title="Bayar Sekarang" onPress={handlePay} loading={loading} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  section: { paddingHorizontal: 16, marginBottom: 16 },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: Colors.text, marginBottom: 10 },
  card: { backgroundColor: Colors.surface, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: Colors.border },
  divider: { height: 1, backgroundColor: Colors.border, marginVertical: 10 },

  orderRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  orderImg: { width: 52, height: 52, borderRadius: 8 },
  orderTitle: { fontSize: 14, fontWeight: '600', color: Colors.text },
  orderSub: { fontSize: 12, color: Colors.textMuted, marginTop: 2 },
  orderPrice: { fontSize: 14, fontWeight: '700', color: Colors.primary },

  payRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 6, borderRadius: 10 },
  payRowActive: { backgroundColor: Colors.surfaceGray },
  payIconBox: { width: 38, height: 38, borderRadius: 10, backgroundColor: Colors.surfaceGray, alignItems: 'center', justifyContent: 'center' },
  payName: { fontSize: 14, fontWeight: '600', color: Colors.text },
  payDesc: { fontSize: 11, color: Colors.textMuted, marginTop: 1 },
  radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: Colors.border, alignItems: 'center', justifyContent: 'center' },
  radioActive: { borderColor: Colors.primary },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: Colors.primary },

  totalRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: Colors.surface, borderRadius: 14, padding: 16,
    borderWidth: 1, borderColor: Colors.border,
  },
  totalLabel: { fontSize: 15, fontWeight: '600', color: Colors.text },
  totalVal: { fontSize: 20, fontWeight: '700', color: Colors.primary },

  bar: { paddingHorizontal: 16, paddingVertical: 12, backgroundColor: Colors.surface, borderTopWidth: 1, borderTopColor: Colors.border },
});
