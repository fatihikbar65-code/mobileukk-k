import { View, Text, ScrollView, StyleSheet, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useLocalSearchParams } from 'expo-router';
import { ScreenHeader } from '@/components/ScreenHeader';
import { useTransactions } from '@/context/TransactionContext';
import { Colors, Gradients } from '@/theme/colors';
import { formatDate, formatTime } from '@/utils/format';
import type { ETicket } from '@/types';

export default function ETicketScreen() {
  const params = useLocalSearchParams<{ txId: string }>();
  const txId = Array.isArray(params.txId) ? params.txId[0] : params.txId;
  const { getTransactionById } = useTransactions();
  const tx = txId ? getTransactionById(txId) : undefined;

  if (!tx) {
    return (
      <View style={[styles.root, { alignItems: 'center', justifyContent: 'center' }]}>
        <Text style={{ color: Colors.textSecondary }}>Tiket tidak ditemukan</Text>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <ScreenHeader title="E-Ticket" />
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          {tx.eTickets?.map((et, i) => {
            const item = tx.items.find((x) => et.qrData.includes(x.concertId));
            return (
              <TicketCard
                key={et.ticketNumber + i}
                eTicket={et}
                concertTitle={item?.concertTitle ?? ''}
                concertArtist={item?.concertArtist ?? ''}
                concertDate={item?.concertDate ?? ''}
                concertVenue={item?.concertVenue ?? ''}
                image={item?.image ?? ''}
                gradient={item?.gradient ?? Gradients.purple}
              />
            );
          })}
          {(!tx.eTickets || tx.eTickets.length === 0) && (
            <Text style={{ color: Colors.textSecondary, textAlign: 'center', marginTop: 40 }}>
              Tidak ada e-ticket
            </Text>
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

function TicketCard({
  eTicket, concertTitle, concertArtist, concertDate, concertVenue, image, gradient,
}: {
  eTicket: ETicket;
  concertTitle: string;
  concertArtist: string;
  concertDate: string;
  concertVenue: string;
  image: string;
  gradient: [string, string];
}) {
  const catColor: Record<string, [string, string]> = {
    VIP: ['#F59E0B', '#FCD34D'],
    Festival: Gradients.purple,
    Regular: Gradients.blue,
  };
  const colors = catColor[eTicket.category] ?? Gradients.purple;

  return (
    <View style={tcStyles.card}>
      {/* Photo header */}
      <View style={tcStyles.headerWrap}>
        {image ? (
          <Image source={{ uri: image }} style={tcStyles.headerImg} resizeMode="cover" />
        ) : (
          <LinearGradient colors={gradient} style={tcStyles.headerImg} />
        )}
        <View style={tcStyles.headerOverlay} />
        <View style={tcStyles.headerRow}>
          <View style={{ flex: 1, marginRight: 10 }}>
            <Text style={tcStyles.concertTitle} numberOfLines={2}>{concertTitle}</Text>
            <Text style={tcStyles.concertArtist}>{concertArtist}</Text>
          </View>
          <LinearGradient colors={colors} style={tcStyles.catBadge}>
            <Text style={tcStyles.catText}>{eTicket.category}</Text>
          </LinearGradient>
        </View>
      </View>

      {/* Dashed separator */}
      <View style={tcStyles.separator}>
        <View style={tcStyles.hole} />
        <View style={tcStyles.dash} />
        <View style={[tcStyles.hole, { right: -12 }]} />
      </View>

      {/* Body */}
      <View style={tcStyles.body}>
        <View style={tcStyles.infoGrid}>
          <View style={tcStyles.infoItem}>
            <Text style={tcStyles.infoLabel}>📅 Tanggal</Text>
            <Text style={tcStyles.infoVal}>{concertDate ? formatDate(concertDate) : '-'}</Text>
          </View>
          <View style={tcStyles.infoItem}>
            <Text style={tcStyles.infoLabel}>⏰ Waktu</Text>
            <Text style={tcStyles.infoVal}>{concertDate ? formatTime(concertDate) : '-'}</Text>
          </View>
          <View style={tcStyles.infoItem}>
            <Text style={tcStyles.infoLabel}>📍 Venue</Text>
            <Text style={tcStyles.infoVal}>{concertVenue}</Text>
          </View>
          <View style={tcStyles.infoItem}>
            <Text style={tcStyles.infoLabel}>🪑 Kursi</Text>
            <Text style={tcStyles.infoVal}>{eTicket.seat}</Text>
          </View>
        </View>

        {/* QR Code visual */}
        <View style={tcStyles.qrSection}>
          <View style={tcStyles.qrBox}>
            <View style={tcStyles.qrGrid}>
              {Array.from({ length: 49 }).map((_, idx) => (
                <View
                  key={idx}
                  style={[
                    tcStyles.qrCell,
                    { backgroundColor: (idx * 7 + idx) % 3 === 0 ? Colors.text : 'transparent' },
                  ]}
                />
              ))}
            </View>
            {/* Corner squares */}
            <View style={[tcStyles.qrCorner, { top: 4, left: 4 }]} />
            <View style={[tcStyles.qrCorner, { top: 4, right: 4 }]} />
            <View style={[tcStyles.qrCorner, { bottom: 4, left: 4 }]} />
          </View>
          <Text style={tcStyles.ticketNum}>{eTicket.ticketNumber}</Text>
          <Text style={tcStyles.qrHint}>Tunjukkan kode ini di pintu masuk</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  scroll: { paddingHorizontal: 20, paddingBottom: 32 },
});

const tcStyles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  headerWrap: { height: 100, position: 'relative', overflow: 'hidden' },
  headerImg: { ...StyleSheet.absoluteFill },
  headerOverlay: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(0,0,0,0.45)' },
  headerRow: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', alignItems: 'flex-end', padding: 14 },
  concertTitle: { fontSize: 15, fontWeight: '700', color: '#fff', marginBottom: 2 },
  concertArtist: { fontSize: 12, color: 'rgba(255,255,255,0.75)' },
  catBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10 },
  catText: { fontSize: 11, fontWeight: '800', color: '#fff' },
  separator: {
    height: 1,
    backgroundColor: Colors.border,
    marginHorizontal: 0,
    flexDirection: 'row',
    alignItems: 'center',
  },
  hole: {
    position: 'absolute',
    left: -12,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.background,
  },
  dash: { flex: 1, height: 1, borderStyle: 'dashed', borderWidth: 1, borderColor: Colors.border },
  body: { padding: 20 },
  infoGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 20 },
  infoItem: { width: '45%' },
  infoLabel: { fontSize: 11, color: Colors.textMuted, marginBottom: 3 },
  infoVal: { fontSize: 13, fontWeight: '600', color: Colors.text },
  qrSection: { alignItems: 'center' },
  qrBox: {
    width: 140,
    height: 140,
    backgroundColor: Colors.surfaceLight,
    borderRadius: 12,
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  qrGrid: { flexDirection: 'row', flexWrap: 'wrap', width: 98, height: 98 },
  qrCell: { width: 14, height: 14 },
  qrCorner: {
    position: 'absolute',
    width: 28,
    height: 28,
    borderRadius: 4,
    borderWidth: 3,
    borderColor: Colors.primary,
    backgroundColor: 'transparent',
  },
  ticketNum: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.text,
    letterSpacing: 2,
    marginBottom: 4,
    fontFamily: 'monospace',
  },
  qrHint: { fontSize: 12, color: Colors.textMuted, textAlign: 'center' },
});
