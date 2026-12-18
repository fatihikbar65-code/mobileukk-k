import { View, Text, Pressable, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { EmptyState } from '@/components/EmptyState';
import { useAuth } from '@/context/AuthContext';
import { useTransactions } from '@/context/TransactionContext';
import { Colors } from '@/theme/colors';
import { formatCurrency, formatShortDate } from '@/utils/format';

const STATUS = {
  paid:      { label: 'Lunas',      color: Colors.success, bg: '#D1FAE5' },
  pending:   { label: 'Menunggu',   color: Colors.warning, bg: '#FEF3C7' },
  cancelled: { label: 'Dibatalkan', color: Colors.error,   bg: '#FEE2E2' },
};

export default function TransactionsScreen() {
  const { user } = useAuth();
  const { getUserTransactions } = useTransactions();
  const txs = user ? getUserTransactions(user.id) : [];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Tiket Saya</Text>
        <Text style={styles.subtitle}>{txs.length} transaksi</Text>
      </View>

      {txs.length === 0
        ? <EmptyState icon="ticket-outline" title="Belum Ada Tiket" message="Tiket pembelianmu akan muncul di sini." actionLabel="Cari Konser" onAction={() => router.navigate('/(tabs)')} />
        : (
          <FlatList
            data={txs}
            keyExtractor={(t) => t.id}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => {
              const s = STATUS[item.status] ?? STATUS.pending;
              return (
                <Pressable
                  onPress={() => router.push(`/transaction/${item.id}`)}
                  style={({ pressed }) => [styles.card, pressed && { opacity: 0.75 }]}
                >
                  <View style={styles.cardTop}>
                    <Text style={styles.cardTitle} numberOfLines={1}>
                      {item.items[0]?.concertTitle ?? '—'}
                      {item.items.length > 1 ? ` +${item.items.length - 1}` : ''}
                    </Text>
                    <View style={[styles.badge, { backgroundColor: s.bg }]}>
                      <Text style={[styles.badgeText, { color: s.color }]}>{s.label}</Text>
                    </View>
                  </View>
                  <Text style={styles.cardSub}>
                    {item.items.reduce((s, i) => s + i.quantity, 0)} tiket · {formatShortDate(item.date)}
                  </Text>
                  <View style={styles.cardBottom}>
                    <Text style={styles.payMethod}>
                      {item.paymentMethod === 'transfer_bank' ? 'Transfer Bank'
                        : item.paymentMethod === 'e_wallet' ? 'E-Wallet'
                        : item.paymentMethod === 'credit_card' ? 'Kartu Kredit' : 'QRIS'}
                    </Text>
                    <View style={styles.rightRow}>
                      <Text style={styles.amount}>{formatCurrency(item.totalAmount)}</Text>
                      <MaterialIcons name="chevron-right" size={18} color={Colors.textMuted} />
                    </View>
                  </View>
                </Pressable>
              );
            }}
          />
        )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  header: { paddingHorizontal: 16, paddingTop: 10, paddingBottom: 12, flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  title: { fontSize: 22, fontWeight: '700', color: Colors.text },
  subtitle: { fontSize: 13, color: Colors.textMuted },
  list: { paddingHorizontal: 16, paddingBottom: 24 },
  card: {
    backgroundColor: Colors.surface, borderRadius: 14,
    padding: 14, marginBottom: 10,
    borderWidth: 1, borderColor: Colors.border,
  },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  cardTitle: { fontSize: 15, fontWeight: '700', color: Colors.text, flex: 1, marginRight: 8 },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10 },
  badgeText: { fontSize: 11, fontWeight: '700' },
  cardSub: { fontSize: 12, color: Colors.textMuted, marginBottom: 10 },
  cardBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 10, borderTopWidth: 1, borderTopColor: Colors.border },
  payMethod: { fontSize: 13, color: Colors.textSecondary },
  rightRow: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  amount: { fontSize: 16, fontWeight: '700', color: Colors.primary },
});
