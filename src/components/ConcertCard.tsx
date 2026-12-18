import { useRef, useEffect, useState } from 'react';
import { Pressable, View, Text, StyleSheet, Image, Animated } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import type { Concert } from '@/types';
import { Colors } from '@/theme/colors';
import { formatCurrency, formatShortDate, formatTime } from '@/utils/format';

interface Props {
  concert: Concert;
  onPress: () => void;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
  index?: number; // untuk stagger delay
}

export function ConcertCard({ concert, onPress, isFavorite = false, onToggleFavorite, index = 0 }: Props) {
  const minPrice = Math.min(...concert.tickets.map((t) => t.price));

  // Slide-up + fade on mount
  const opacity    = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(32)).current;

  useEffect(() => {
    const delay = Math.min(index * 80, 400); // max 400ms stagger
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1, duration: 380, delay, useNativeDriver: true,
      }),
      Animated.spring(translateY, {
        toValue: 0, delay, speed: 14, bounciness: 4, useNativeDriver: true,
      }),
    ]).start();
  }, [opacity, translateY, index]);

  // Heart pulse
  const heartScale = useRef(new Animated.Value(1)).current;
  function handleFavorite() {
    if (!onToggleFavorite) return;
    Animated.sequence([
      Animated.spring(heartScale, { toValue: 1.5, speed: 40, bounciness: 15, useNativeDriver: true }),
      Animated.spring(heartScale, { toValue: 1,   speed: 25, bounciness: 6,  useNativeDriver: true }),
    ]).start();
    onToggleFavorite();
  }

  // Press scale
  const pressScale = useRef(new Animated.Value(1)).current;
  function onPressIn()  { Animated.spring(pressScale, { toValue: 0.97, speed: 30, bounciness: 0, useNativeDriver: true }).start(); }
  function onPressOut() { Animated.spring(pressScale, { toValue: 1,    speed: 20, bounciness: 4, useNativeDriver: true }).start(); }

  return (
    <Animated.View style={{ opacity, transform: [{ translateY }, { scale: pressScale }] }}>
      <Pressable
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        style={styles.card}
      >
        {/* Photo */}
        <View style={styles.imgWrap}>
          <Image source={{ uri: concert.image }} style={styles.img} resizeMode="cover" />
          <View style={styles.imgOverlay} />
          <View style={styles.genrePill}>
            <Text style={styles.genreText}>{concert.genre}</Text>
          </View>
          {onToggleFavorite && (
            <Pressable onPress={handleFavorite} hitSlop={8} style={styles.heartBtn}>
              <Animated.Text style={[styles.heartIcon, { transform: [{ scale: heartScale }] }, isFavorite && styles.heartActive]}>
                {isFavorite ? '♥' : '♡'}
              </Animated.Text>
            </Pressable>
          )}
        </View>

        {/* Info */}
        <View style={styles.body}>
          <Text style={styles.title} numberOfLines={1}>{concert.title}</Text>
          <Text style={styles.artist} numberOfLines={1}>{concert.artist}</Text>

          <View style={styles.metaRow}>
            <MaterialIcons name="calendar-today" size={12} color={Colors.textMuted} />
            <Text style={styles.meta}> {formatShortDate(concert.date)} · {formatTime(concert.date)}</Text>
          </View>
          <View style={styles.metaRow}>
            <MaterialIcons name="location-on" size={12} color={Colors.textMuted} />
            <Text style={styles.meta} numberOfLines={1}> {concert.venue}, {concert.city}</Text>
          </View>

          <View style={styles.footer}>
            <View>
              <Text style={styles.priceLabel}>Mulai dari</Text>
              <Text style={styles.price}>{formatCurrency(minPrice)}</Text>
            </View>
            <View style={styles.buyBtn}>
              <Text style={styles.buyText}>Beli Tiket</Text>
              <Text style={styles.buyArrow}> →</Text>
            </View>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },
  imgWrap: { height: 170, position: 'relative' },
  img: { width: '100%', height: '100%' },
  imgOverlay: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(0,0,0,0.18)' },
  genrePill: {
    position: 'absolute', bottom: 10, left: 12,
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20,
  },
  genreText: { fontSize: 11, fontWeight: '700', color: '#fff' },
  heartBtn: {
    position: 'absolute', top: 10, right: 12,
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.35)',
    alignItems: 'center', justifyContent: 'center',
  },
  heartIcon: { fontSize: 18, color: '#fff' },
  heartActive: { color: '#FCA5A5' },
  body: { padding: 14 },
  title: { fontSize: 16, fontWeight: '700', color: Colors.text, marginBottom: 2 },
  artist: { fontSize: 13, color: Colors.textSecondary, marginBottom: 10 },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  meta: { fontSize: 12, color: Colors.textMuted, flex: 1 },
  footer: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: Colors.border,
  },
  priceLabel: { fontSize: 11, color: Colors.textMuted, marginBottom: 2 },
  price: { fontSize: 17, fontWeight: '700', color: Colors.primary },
  buyBtn: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: Colors.surfaceGray,
    paddingHorizontal: 12, paddingVertical: 7, borderRadius: 10,
  },
  buyText: { fontSize: 13, fontWeight: '600', color: Colors.primary },
  buyArrow: { fontSize: 13, color: Colors.primary },
});
