import { View, Text, Pressable, StyleSheet, Alert, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { router } from 'expo-router';
import { useAuth } from '@/context/AuthContext';
import { useTransactions } from '@/context/TransactionContext';
import { Colors } from '@/theme/colors';
import { formatCurrency } from '@/utils/format';

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { getUserTransactions } = useTransactions();
  const txs = user ? getUserTransactions(user.id) : [];
  const totalSpent = txs.reduce((s, t) => s + t.totalAmount, 0);

  async function handleLogout() {
    Alert.alert('Keluar', 'Yakin ingin keluar?', [
      { text: 'Batal', style: 'cancel' },
      { text: 'Keluar', style: 'destructive', onPress: async () => { await logout(); router.replace('/(auth)/login'); } },
    ]);
  }

  const menu = [
    { icon: 'edit' as const,            label: 'Edit Profil',          onPress: () => router.push('/edit-profile') },
    { icon: 'confirmation-number' as const, label: 'Riwayat Transaksi', onPress: () => router.push('/(tabs)/transactions') },
    { icon: 'help-outline' as const,    label: 'Bantuan',              onPress: () => Alert.alert('Bantuan', 'Email: support@ticketwave.id') },
    { icon: 'info-outline' as const,    label: 'Tentang Aplikasi',     onPress: () => Alert.alert('TicketWave', 'Versi 1.0.0') },
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Profil</Text>
        </View>

        {/* Avatar */}
        <View style={styles.avatarCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{(user?.name ?? 'U')[0].toUpperCase()}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{user?.name}</Text>
            <Text style={styles.email}>{user?.email}</Text>
            {user?.phone ? <Text style={styles.phone}>{user.phone}</Text> : null}
          </View>
          <Pressable onPress={() => router.push('/edit-profile')} hitSlop={8}>
            <MaterialIcons name="edit" size={20} color={Colors.primary} />
          </Pressable>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>{txs.length}</Text>
            <Text style={styles.statLabel}>Transaksi</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={[styles.statVal, { fontSize: 15 }]}>{formatCurrency(totalSpent)}</Text>
            <Text style={styles.statLabel}>Total Belanja</Text>
          </View>
        </View>

        {/* Menu */}
        <View style={styles.menuCard}>
          {menu.map((item, i) => (
            <View key={item.label}>
              {i > 0 && <View style={styles.divider} />}
              <Pressable onPress={item.onPress} style={({ pressed }) => [styles.menuItem, pressed && { backgroundColor: Colors.surfaceGray }]}>
                <View style={styles.menuIconBox}>
                  <MaterialIcons name={item.icon} size={18} color={Colors.primary} />
                </View>
                <Text style={styles.menuLabel}>{item.label}</Text>
                <MaterialIcons name="chevron-right" size={18} color={Colors.textMuted} />
              </Pressable>
            </View>
          ))}
        </View>

        {/* Logout */}
        <Pressable onPress={handleLogout} style={styles.logoutBtn}>
          <MaterialIcons name="logout" size={18} color={Colors.error} />
          <Text style={styles.logoutText}>Keluar</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  scroll: { paddingHorizontal: 16, paddingBottom: 32 },
  header: { paddingTop: 10, marginBottom: 16 },
  title: { fontSize: 22, fontWeight: '700', color: Colors.text },

  avatarCard: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: Colors.surface, borderRadius: 16, padding: 16,
    borderWidth: 1, borderColor: Colors.border, marginBottom: 12,
  },
  avatar: {
    width: 52, height: 52, borderRadius: 26,
    backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center',
  },
  avatarText: { fontSize: 22, fontWeight: '700', color: '#fff' },
  name: { fontSize: 16, fontWeight: '700', color: Colors.text },
  email: { fontSize: 13, color: Colors.textSecondary, marginTop: 2 },
  phone: { fontSize: 12, color: Colors.textMuted, marginTop: 1 },

  statsRow: {
    flexDirection: 'row', backgroundColor: Colors.surface,
    borderRadius: 16, borderWidth: 1, borderColor: Colors.border,
    paddingVertical: 16, marginBottom: 12,
  },
  statBox: { flex: 1, alignItems: 'center' },
  statDivider: { width: 1, backgroundColor: Colors.border },
  statVal: { fontSize: 18, fontWeight: '700', color: Colors.primary, marginBottom: 2 },
  statLabel: { fontSize: 12, color: Colors.textMuted },

  menuCard: {
    backgroundColor: Colors.surface, borderRadius: 16,
    borderWidth: 1, borderColor: Colors.border, overflow: 'hidden', marginBottom: 12,
  },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, gap: 12 },
  menuIconBox: {
    width: 34, height: 34, borderRadius: 10,
    backgroundColor: Colors.surfaceGray, alignItems: 'center', justifyContent: 'center',
  },
  menuLabel: { flex: 1, fontSize: 14, color: Colors.text, fontWeight: '500' },
  divider: { height: 1, backgroundColor: Colors.border, marginHorizontal: 16 },

  logoutBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    backgroundColor: Colors.surface, borderRadius: 14, padding: 14,
    borderWidth: 1, borderColor: '#FEE2E2',
  },
  logoutText: { fontSize: 15, fontWeight: '600', color: Colors.error },
});
