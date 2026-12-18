import { View, Text, Pressable, StyleSheet } from 'react-native';
import type { Ticket, TicketCategory } from '@/types';
import { Colors } from '@/theme/colors';
import { formatCurrency } from '@/utils/format';

interface TicketCategoryCardProps {
  ticket: Ticket;
  quantity: number;
  onQuantityChange: (quantity: number) => void;
}

const categoryConfig: Record<TicketCategory, { bg: string; text: string; border: string }> = {
  VIP: { bg: 'rgba(245, 158, 11, 0.15)', text: '#FCD34D', border: 'rgba(245,158,11,0.4)' },
  Festival: { bg: 'rgba(124, 58, 237, 0.15)', text: Colors.primaryLight, border: 'rgba(124,58,237,0.4)' },
  Regular: { bg: 'rgba(37, 99, 235, 0.15)', text: '#93C5FD', border: 'rgba(37,99,235,0.4)' },
};

export function TicketCategoryCard({ ticket, quantity, onQuantityChange }: TicketCategoryCardProps) {
  const cfg = categoryConfig[ticket.category];
  const isOut = ticket.stock <= 0;

  return (
    <View style={[styles.container, quantity > 0 && styles.containerActive]}>
      <View style={styles.header}>
        <View style={[styles.badge, { backgroundColor: cfg.bg, borderColor: cfg.border }]}>
          <Text style={[styles.badgeText, { color: cfg.text }]}>{ticket.category}</Text>
        </View>
        <Text style={styles.price}>{formatCurrency(ticket.price)}</Text>
      </View>

      <Text style={styles.desc}>{ticket.description}</Text>

      <View style={styles.footer}>
        <Text style={[styles.stock, isOut && styles.stockOut]}>
          {isOut ? '✗ Habis' : `✓ Sisa ${ticket.stock} tiket`}
        </Text>
        {!isOut && (
          <View style={styles.qtyRow}>
            <Pressable
              onPress={() => onQuantityChange(Math.max(0, quantity - 1))}
              style={[styles.qtyBtn, quantity === 0 && styles.qtyBtnDisabled]}
              disabled={quantity === 0}
            >
              <Text style={styles.qtyBtnText}>−</Text>
            </Pressable>
            <Text style={styles.qtyVal}>{quantity}</Text>
            <Pressable
              onPress={() => onQuantityChange(Math.min(ticket.stock, quantity + 1))}
              style={[styles.qtyBtn, quantity >= ticket.stock && styles.qtyBtnDisabled]}
              disabled={quantity >= ticket.stock}
            >
              <Text style={styles.qtyBtnText}>+</Text>
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  containerActive: {
    borderColor: Colors.primaryLight,
    backgroundColor: Colors.surfaceCard,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  price: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.text,
  },
  desc: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: 12,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stock: {
    fontSize: 12,
    color: Colors.success,
    fontWeight: '600',
  },
  stockOut: { color: Colors.error },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.surfaceLight,
    borderRadius: 12,
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  qtyBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.border,
  },
  qtyBtnDisabled: { opacity: 0.3 },
  qtyBtnText: {
    fontSize: 20,
    color: Colors.text,
    fontWeight: '600',
  },
  qtyVal: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.text,
    minWidth: 30,
    textAlign: 'center',
  },
});
