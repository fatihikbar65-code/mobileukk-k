import { useEffect, useRef } from 'react';
import { View, Text, Pressable, StyleSheet, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { Colors, Gradients } from '@/theme/colors';
import { formatCurrency } from '@/utils/format';

export default function OrderSuccessScreen() {
  const params = useLocalSearchParams<{ transactionId: string; total: string }>();
  const transactionId = Array.isArray(params.transactionId) ? params.transactionId[0] : params.transactionId;
  const total = Array.isArray(params.total) ? params.total[0] : params.total;

  // Check bounce
  const checkScale   = useRef(new Animated.Value(0)).current;
  const checkOpacity = useRef(new Animated.Value(0)).current;
  const contentAnim  = useRef(new Animated.Value(0)).current;
  const contentSlide = useRef(new Animated.Value(20)).current;
  const btnAnim      = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      // 1. Check icon bounces in
      Animated.parallel([
        Animated.spring(checkScale,   { toValue: 1, speed: 8, bounciness: 18, useNativeDriver: true }),
        Animated.timing(checkOpacity, { toValue: 1, duration: 200, useNativeDriver: true }),
      ]),
      // 2. Content fades up
      Animated.parallel([
        Animated.timing(contentAnim,  { toValue: 1, duration: 350, useNativeDriver: true }),
        Animated.spring(contentSlide, { toValue: 0, speed: 14, bounciness: 4, useNativeDriver: true }),
      ]),
      // 3. Buttons fade in
      Animated.timing(btnAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
    ]).start();
  }, [checkScale, checkOpacity, contentAnim, contentSlide, btnAnim]);

  return (
    <View style={styles.root}>
      <LinearGradient colors={['#F0FDF4', Colors.background, Colors.background]} style={StyleSheet.absoluteFill} />
      <SafeAreaView style={styles.safe}>
        <View style={styles.content}>
          {/* Bouncing check */}
          <Animated.View style={{ transform: [{ scale: checkScale }], opacity: checkOpacity }}>
            <LinearGradient colors={Gradients.green} style={styles.checkCircle}>
              <Text style={styles.checkText}>✓</Text>
            </LinearGradient>
          </Animated.View>

          {/* Text content */}
          <Animated.View style={{
            opacity: contentAnim,
            transform: [{ translateY: contentSlide }],
            alignItems: 'center',
          }}>
            <Text style={styles.title}>Pembayaran Berhasil!</Text>
            <Text style={styles.subtitle}>Tiketmu sudah siap. Selamat menikmati konsernya! 🎉</Text>

            {total && (
              <View style={styles.totalBox}>
                <Text style={styles.totalLabel}>Total Dibayar</Text>
                <Text style={styles.totalValue}>{formatCurrency(Number(total))}</Text>
              </View>
            )}
          </Animated.View>
        </View>

        {/* Buttons */}
        <Animated.View style={[styles.actions, { opacity: btnAnim }]}>
          <Pressable
            style={styles.primaryAction}
            onPress={() => router.replace(`/transaction/${transactionId}`)}
          >
            <LinearGradient colors={Gradients.purple} style={styles.primaryGrad}>
              <Text style={styles.primaryText}>Lihat E-Ticket</Text>
            </LinearGradient>
          </Pressable>

          <Pressable style={styles.secondaryAction} onPress={() => router.replace('/(tabs)')}>
            <Text style={styles.secondaryText}>Kembali ke Beranda</Text>
          </Pressable>
        </Animated.View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  safe: { flex: 1, paddingHorizontal: 24 },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 20 },

  checkCircle: {
    width: 100, height: 100, borderRadius: 50,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: Colors.success, shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35, shadowRadius: 16, elevation: 8,
  },
  checkText: { fontSize: 50, color: '#fff', fontWeight: '700', lineHeight: 58 },

  title: { fontSize: 26, fontWeight: '800', color: Colors.text, textAlign: 'center' },
  subtitle: { fontSize: 15, color: Colors.textSecondary, textAlign: 'center', lineHeight: 22, paddingHorizontal: 16 },

  totalBox: {
    backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border,
    borderRadius: 16, paddingHorizontal: 32, paddingVertical: 16, alignItems: 'center', marginTop: 4,
  },
  totalLabel: { fontSize: 13, color: Colors.textSecondary, marginBottom: 4 },
  totalValue: { fontSize: 24, fontWeight: '800', color: Colors.primary },

  actions: { paddingBottom: 24, gap: 10 },
  primaryAction: { borderRadius: 14, overflow: 'hidden' },
  primaryGrad: { height: 52, alignItems: 'center', justifyContent: 'center' },
  primaryText: { fontSize: 16, fontWeight: '700', color: '#fff' },
  secondaryAction: {
    height: 50, borderRadius: 14, borderWidth: 1, borderColor: Colors.border,
    alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.surface,
  },
  secondaryText: { fontSize: 15, fontWeight: '600', color: Colors.textSecondary },
});
