import { View, Text, ScrollView, Pressable, StyleSheet, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { ScreenHeader } from '@/components/ScreenHeader';
import { useTransactions } from '@/context/TransactionContext';
import { Colors } from '@/theme/colors';
import { formatCurrency, formatDateTime } from '@/utils/format';

const STATUS = {
  paid:      { text: 'Pembayaran Berhasil', color: Colors.success, bg: '#D1FAE5', icon: 'check-circle' as const },
  pending:   { text: 'Menunggu Pembayaran', color: Colors.warning, bg: '#FEF3C7', icon: 'clock-outline' as const },
  cancelled: { text: 'Dibatalkan',          color: Colors.error,   bg: '#FEE2E2', icon: 'close-circle' as const },
};

const PAY_NAME: Record<string, string> = {
  transfer_bank: 'Transfer Bank',
  e_wallet: 'E-Wallet',
  credit_card: 'Kartu Kredit',
  qris: 'QRIS',
};

export default function TransactionDetailScreen() {
  const params = useLocalSearchParams<{ id: string }>();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const { getTransactionById } = useTransactions();
  const tx = id ? getTransactionById(id) : undefined;

  if (!tx) {
    return (
      <View style={[styles.root, { alignItems: 'center', justifyContent: 'center' }]}>
        <Text style={{ color: Colors.textSecondary }}>Transaksi tidak ditemukan</Text>
      </View>
    );
  }

  const s = STATUS[tx.status] ?? STATUS.pending;

  return (
    <View style={styles.root}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <ScreenHeader
          title="Detail Transaksi"
          right={
            tx.status === 'paid' ? (
              <Pressable onPress={() => router.push(`/eticket/${tx.id}`)} style={styles.eticketBtn} hitSlop={8}>
                <MaterialCommunityIcons name="ticket" size={16} color={Colors.primary} />
                <Text style={styles.eticketText}>E-Ticket</Text>
              </Pressable>
            ) : undefined
          }
        />

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 32 }}>
          {/* Status */}
          <View style={styles.section}>
            <View style={[styles.statusCard, { backgroundColor: s.bg }]}>
              <MaterialCommunityIcons name={s.icon} size={28} color={s.color} />
              <View style={{ flex: 1 }}>
                <Text style={[styles.statusText, { color: s.color }]}>{s.text}</Text>
                <Text style={styles.txDate}>{formatDateTime(tx.date)}</Text>
              </View>
            </View>
            <Text style={styles.txId}>ID Transaksi: {tx.id.slice(0, 16).toUpperCase()}</Text>
          </View>

          {/* Items */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Tiket yang Dibeli</Text>
            <View style={styles.card}>
              {tx.items.map((item, i) => (
                <View key={item.id}>
                  {i > 0 && <View style={styles.divider} />}
                  <View style={styles.itemRow}>
                    <Image source={{ uri: item.image }} style={styles.itemImg} resizeMode="cover" />
                    <View style={{ flex: 1 }}>
                      <Text style={styles.itemTitle} numberOfLines={1}>{item.concertTitle}</Text>
                      <Text style={styles.itemArtist}>{item.concertArtist}</Text>
                      <View style={styles.metaRow}>
                        <View style={styles.catPill}>
                          <Text style={styles.catText}>{item.ticketCategory}</Text>
                        </View>
                        <Text style={styles.itemQty}>{item.quantity} tiket</Text>
                      </View>
                    </View>
                    <Text style={styles.itemPrice}>{formatCurrency(item.price * item.quantity)}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          {/* Payment */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Info Pembayaran</Text>
            <View style={styles.card}>
              <View style={styles.payRow}>
                <Text style={styles.payLabel}>Metode</Text>
                <Text style={styles.payVal}>{PAY_NAME[tx.paymentMethod] ?? tx.paymentMethod}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.payRow}>
                <Text style={styles.payLabel}>Subtotal</Text>
                <Text style={styles.payVal}>{formatCurrency(tx.totalAmount)}</Text>
              </View>
              <View style={styles.payRow}>
                <Text style={styles.payLabel}>Biaya Layanan</Text>
                <Text style={[styles.payVal, { color: Colors.success }]}>Gratis</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.payRow}>
                <Text style={[styles.payLabel, { fontWeight: '700', color: Colors.text }]}>Total</Text>
                <Text style={[styles.payVal, { fontSize: 17, color: Colors.primary }]}>{formatCurrency(tx.totalAmount)}</Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  section: { paddingHorizontal: 16, marginBottom: 16 },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: Colors.text, marginBottom: 10 },
  card: { backgroundColor: Colors.surface, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: Colors.border },
  divider: { height: 1, backgroundColor: Colors.border, marginVertical: 10 },

  statusCard: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 14, marginBottom: 8 },
  statusText: { fontSize: 15, fontWeight: '700' },
  txDate: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  txId: { fontSize: 12, color: Colors.textMuted },

  itemRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  itemImg: { width: 56, height: 56, borderRadius: 10 },
  itemTitle: { fontSize: 14, fontWeight: '600', color: Colors.text },
  itemArtist: { fontSize: 12, color: Colors.textSecondary, marginTop: 1 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 6 },
  catPill: { backgroundColor: Colors.surfaceGray, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  catText: { fontSize: 11, fontWeight: '600', color: Colors.textSecondary },
  itemQty: { fontSize: 11, color: Colors.textMuted },
  itemPrice: { fontSize: 14, fontWeight: '700', color: Colors.primary },

  payRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 4 },
  payLabel: { fontSize: 14, color: Colors.textSecondary },
  payVal: { fontSize: 14, fontWeight: '600', color: Colors.text },

  eticketBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: Colors.surfaceGray, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10 },
  eticketText: { fontSize: 12, fontWeight: '700', color: Colors.primary },
});
