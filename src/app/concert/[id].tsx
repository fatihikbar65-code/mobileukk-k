import { useState, useRef, useEffect } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet, Alert, Image, Animated } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { getConcertById } from '@/data/concerts';
import { useCart } from '@/context/CartContext';
import { useFavorites } from '@/context/FavoritesContext';
import { TicketCategoryCard } from '@/components/TicketCategoryCard';
import { PrimaryButton } from '@/components/PrimaryButton';
import { Colors } from '@/theme/colors';
import { formatCurrency, formatDate, formatTime } from '@/utils/format';

export default function ConcertDetailScreen() {
  const params = useLocalSearchParams<{ id: string }>();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const concert = getConcertById(id ?? '');
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const insets = useSafeAreaInsets();
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  // Bottom bar animation
  const barTranslate = useRef(new Animated.Value(100)).current;
  const prevQtyRef   = useRef(0);

  const totalQty = Object.values(quantities).reduce((s, q) => s + q, 0);
  const totalPrice = Object.entries(quantities).reduce((sum, [tid, qty]) => {
    const t = concert?.tickets.find((x) => x.id === tid);
    return sum + (t ? t.price * qty : 0);
  }, 0);

  useEffect(() => {
    if (totalQty > 0 && prevQtyRef.current === 0) {
      Animated.spring(barTranslate, { toValue: 0, speed: 14, bounciness: 8, useNativeDriver: true }).start();
    } else if (totalQty === 0 && prevQtyRef.current > 0) {
      Animated.timing(barTranslate, { toValue: 100, duration: 220, useNativeDriver: true }).start();
    }
    prevQtyRef.current = totalQty;
  }, [totalQty, barTranslate]);

  // Header fade-in
  const headerOpacity = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(headerOpacity, { toValue: 1, duration: 500, useNativeDriver: true }).start();
  }, [headerOpacity]);

  // Favorite heart pulse
  const heartScale = useRef(new Animated.Value(1)).current;
  function handleFavorite() {
    if (!concert) return;
    Animated.sequence([
      Animated.spring(heartScale, { toValue: 1.5, speed: 40, bounciness: 15, useNativeDriver: true }),
      Animated.spring(heartScale, { toValue: 1,   speed: 25, bounciness: 6,  useNativeDriver: true }),
    ]).start();
    toggleFavorite(concert.id);
  }

  if (!concert) {
    return (
      <View style={[styles.root, { alignItems: 'center', justifyContent: 'center' }]}>
        <Text style={{ color: Colors.textSecondary }}>Konser tidak ditemukan</Text>
      </View>
    );
  }

  function handleAddToCart() {
    let added = 0;
    Object.entries(quantities).forEach(([ticketId, qty]) => {
      if (qty > 0) {
        const ticket = concert!.tickets.find((t) => t.id === ticketId);
        if (ticket) {
          addToCart({
            concertId: concert!.id,
            concertTitle: concert!.title,
            concertArtist: concert!.artist,
            concertDate: concert!.date,
            concertVenue: concert!.venue,
            concertCity: concert!.city,
            ticketId: ticket.id,
            ticketCategory: ticket.category,
            price: ticket.price,
            quantity: qty,
            gradient: concert!.gradient,
            image: concert!.image,
          });
          added += qty;
        }
      }
    });
    Alert.alert('Berhasil!', `${added} tiket ditambahkan ke keranjang`, [
      { text: 'Lihat Keranjang', onPress: () => router.push('/(tabs)/cart') },
      { text: 'Lanjut', onPress: () => router.back() },
    ]);
  }

  const fav = isFavorite(concert.id);

  return (
    <View style={styles.root}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 110 }}>
        {/* Photo header */}
        <Animated.View style={[{ height: 280 }, { opacity: headerOpacity }]}>
          <Image source={{ uri: concert.image }} style={StyleSheet.absoluteFill} resizeMode="cover" />
          <View style={styles.photoOverlay} />

          <View style={[styles.navRow, { top: insets.top + 10 }]}>
            <Pressable onPress={() => router.back()} style={styles.navBtn} hitSlop={8}>
              <Text style={styles.navIcon}>←</Text>
            </Pressable>
            <Pressable onPress={handleFavorite} style={styles.navBtn} hitSlop={8}>
              <Animated.Text style={[styles.navIcon, fav && styles.navHeart, { transform: [{ scale: heartScale }] }]}>
                {fav ? '♥' : '♡'}
              </Animated.Text>
            </Pressable>
          </View>

          <View style={styles.photoFooter}>
            <View style={styles.genrePill}>
              <Text style={styles.genreText}>{concert.genre}</Text>
            </View>
            <Text style={styles.photoTitle}>{concert.title}</Text>
            <Text style={styles.photoArtist}>{concert.artist}</Text>
          </View>
        </Animated.View>

        <View style={styles.content}>
          {/* Info */}
          <View style={styles.infoRow}>
            <View style={styles.infoBox}>
              <Text style={styles.infoEmoji}>📅</Text>
              <Text style={styles.infoLabel}>Tanggal</Text>
              <Text style={styles.infoVal}>{formatDate(concert.date)}</Text>
              <Text style={styles.infoSub}>{formatTime(concert.date)}</Text>
            </View>
            <View style={styles.infoSep} />
            <View style={styles.infoBox}>
              <Text style={styles.infoEmoji}>📍</Text>
              <Text style={styles.infoLabel}>Lokasi</Text>
              <Text style={styles.infoVal}>{concert.venue}</Text>
              <Text style={styles.infoSub}>{concert.city}</Text>
            </View>
          </View>

          {/* Description */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Tentang Konser</Text>
            <Text style={styles.desc}>{concert.description}</Text>
          </View>

          {/* Tickets */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Pilih Tiket</Text>
            <Text style={styles.sectionSub}>Pilih kategori dan jumlah tiket</Text>
            {concert.tickets.map((t) => (
              <TicketCategoryCard
                key={t.id}
                ticket={t}
                quantity={quantities[t.id] ?? 0}
                onQuantityChange={(qty) =>
                  setQuantities((prev) => ({ ...prev, [t.id]: qty }))
                }
              />
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Bottom bar — animated slide-up */}
      <Animated.View style={[styles.bar, { transform: [{ translateY: barTranslate }] }]}>
        <View>
          <Text style={styles.barLabel}>{totalQty} tiket dipilih</Text>
          <Text style={styles.barPrice}>{formatCurrency(totalPrice)}</Text>
        </View>
        <View style={{ flex: 1, marginLeft: 16 }}>
          <PrimaryButton title="Tambah ke Keranjang" onPress={handleAddToCart} />
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  photoOverlay: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(0,0,0,0.35)' },
  navRow: {
    position: 'absolute', left: 16, right: 16,
    flexDirection: 'row', justifyContent: 'space-between',
  },
  navBtn: {
    width: 42, height: 42, borderRadius: 21,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center', justifyContent: 'center',
  },
  navIcon: { fontSize: 20, color: '#fff', fontWeight: '600', lineHeight: 24 },
  navHeart: { color: '#FCA5A5' },
  photoFooter: { position: 'absolute', bottom: 16, left: 16, right: 16 },
  genrePill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, marginBottom: 8,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.4)',
  },
  genreText: { fontSize: 11, fontWeight: '700', color: '#fff' },
  photoTitle: { fontSize: 22, fontWeight: '800', color: '#fff', marginBottom: 4 },
  photoArtist: { fontSize: 14, color: 'rgba(255,255,255,0.85)' },

  content: { padding: 16 },
  infoRow: {
    flexDirection: 'row', backgroundColor: Colors.surface,
    borderRadius: 14, borderWidth: 1, borderColor: Colors.border,
    padding: 16, marginBottom: 20,
  },
  infoBox: { flex: 1, gap: 3 },
  infoSep: { width: 1, backgroundColor: Colors.border, marginHorizontal: 16 },
  infoEmoji: { fontSize: 18, marginBottom: 4 },
  infoLabel: { fontSize: 11, color: Colors.textMuted, fontWeight: '600' },
  infoVal: { fontSize: 14, fontWeight: '700', color: Colors.text },
  infoSub: { fontSize: 12, color: Colors.textSecondary },

  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: Colors.text, marginBottom: 4 },
  sectionSub: { fontSize: 13, color: Colors.textMuted, marginBottom: 12 },
  desc: { fontSize: 14, color: Colors.textSecondary, lineHeight: 22 },

  bar: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 14,
    backgroundColor: Colors.surface,
    borderTopWidth: 1, borderTopColor: Colors.border,
  },
  barLabel: { fontSize: 12, color: Colors.textMuted },
  barPrice: { fontSize: 18, fontWeight: '700', color: Colors.primary, marginTop: 1 },
});
