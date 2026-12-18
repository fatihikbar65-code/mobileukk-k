import { View, Text, Pressable, StyleSheet, Image } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import type { CartItem } from '@/types';
import { Colors } from '@/theme/colors';
import { formatCurrency, formatShortDate } from '@/utils/format';

interface Props { item: CartItem; onQuantityChange: (q: number) => void; onRemove: () => void; }

export function CartItemCard({ item, onQuantityChange, onRemove }: Props) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.img} resizeMode="cover" />

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>{item.concertTitle}</Text>
        <Text style={styles.artist} numberOfLines={1}>{item.concertArtist}</Text>
        <View style={styles.metaRow}>
          <View style={styles.catPill}><Text style={styles.catText}>{item.ticketCategory}</Text></View>
          <Text style={styles.meta}>{formatShortDate(item.concertDate)}</Text>
        </View>

        <View style={styles.bottom}>
          <Text style={styles.price}>{formatCurrency(item.price)}/tiket</Text>
          <View style={styles.qtyRow}>
            <Pressable onPress={() => onQuantityChange(item.quantity - 1)} style={styles.qBtn}>
              <MaterialIcons name="remove" size={14} color={Colors.text} />
            </Pressable>
            <Text style={styles.qty}>{item.quantity}</Text>
            <Pressable onPress={() => onQuantityChange(item.quantity + 1)} style={styles.qBtn}>
              <MaterialIcons name="add" size={14} color={Colors.text} />
            </Pressable>
          </View>
        </View>

        <View style={styles.footerRow}>
          <Pressable onPress={onRemove} hitSlop={8} style={styles.removeBtn}>
            <MaterialIcons name="delete-outline" size={16} color={Colors.error} />
            <Text style={styles.removeText}>Hapus</Text>
          </Pressable>
          <Text style={styles.total}>{formatCurrency(item.price * item.quantity)}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row', gap: 12,
    backgroundColor: Colors.surface, borderRadius: 14,
    padding: 12, marginBottom: 10,
    borderWidth: 1, borderColor: Colors.border,
  },
  img: { width: 80, height: 90, borderRadius: 10, flexShrink: 0 },
  info: { flex: 1 },
  title: { fontSize: 14, fontWeight: '700', color: Colors.text, marginBottom: 2 },
  artist: { fontSize: 12, color: Colors.textSecondary, marginBottom: 8 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  catPill: { backgroundColor: Colors.surfaceGray, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  catText: { fontSize: 11, fontWeight: '600', color: Colors.textSecondary },
  meta: { fontSize: 11, color: Colors.textMuted },
  bottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  price: { fontSize: 12, color: Colors.textMuted },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: Colors.surfaceGray, borderRadius: 8, paddingHorizontal: 4, paddingVertical: 2 },
  qBtn: { width: 24, height: 24, borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  qty: { fontSize: 14, fontWeight: '700', color: Colors.text, minWidth: 18, textAlign: 'center' },
  footerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 8, borderTopWidth: 1, borderTopColor: Colors.border },
  removeBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  removeText: { fontSize: 12, color: Colors.error },
  total: { fontSize: 15, fontWeight: '700', color: Colors.primary },
});
