import { useState, useRef, useEffect } from 'react';
import {
  View, Text, Pressable, StyleSheet,
  KeyboardAvoidingView, Platform, ScrollView,
  Animated, TextInput,
} from 'react-native';
import { Link, router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/context/AuthContext';
import { PrimaryButton } from '@/components/PrimaryButton';
import { Colors } from '@/theme/colors';

export default function LoginScreen() {
  const { login } = useAuth();
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw]     = useState(false);
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  const fadeAnim  = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim,  { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, speed: 10, bounciness: 4, useNativeDriver: true }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  async function handleLogin() {
    if (!email || !password) { setError('Isi email dan password terlebih dahulu'); return; }
    setLoading(true); setError('');
    const res = await login(email, password);
    setLoading(false);
    if (res.success) router.replace('/(tabs)');
    else setError(res.message ?? 'Email atau password salah');
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>

            {/* Logo area */}
            <View style={styles.logoArea}>
              <View style={styles.logoBox}>
                <Text style={styles.logoText}>TW</Text>
              </View>
              <Text style={styles.appName}>TicketWave</Text>
              <Text style={styles.tagline}>Pesan tiket konser dengan mudah</Text>
            </View>

            {/* Card */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Masuk ke Akun</Text>

              {/* Email field */}
              <View style={styles.fieldWrap}>
                <Text style={styles.fieldLabel}>Email</Text>
                <View style={styles.fieldRow}>
                  <TextInput
                    value={email}
                    onChangeText={setEmail}
                    placeholder="Masukkan email kamu"
                    placeholderTextColor={Colors.textMuted}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    style={styles.fieldInput}
                  />
                </View>
              </View>

              {/* Password field */}
              <View style={styles.fieldWrap}>
                <Text style={styles.fieldLabel}>Password</Text>
                <View style={styles.fieldRow}>
                  <TextInput
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Masukkan password kamu"
                    placeholderTextColor={Colors.textMuted}
                    secureTextEntry={!showPw}
                    autoCapitalize="none"
                    style={styles.fieldInput}
                  />
                  <Pressable onPress={() => setShowPw(p => !p)} hitSlop={10}>
                    <Text style={styles.showPwText}>{showPw ? 'Sembunyikan' : 'Tampilkan'}</Text>
                  </Pressable>
                </View>
              </View>

              {error ? (
                <View style={styles.errorBox}>
                  <Text style={styles.errorText}>{error}</Text>
                </View>
              ) : null}

              <View style={{ marginTop: 8 }}>
                <PrimaryButton title="Masuk" onPress={handleLogin} loading={loading} />
              </View>
            </View>

            {/* Register link */}
            <View style={styles.registerRow}>
              <Text style={styles.registerText}>Belum punya akun? </Text>
              <Link href="/(auth)/register" asChild>
                <Pressable>
                  <Text style={styles.registerLink}>Daftar sekarang</Text>
                </Pressable>
              </Link>
            </View>

            {/* Demo info */}
            <View style={styles.demoCard}>
              <Text style={styles.demoLabel}>Akun Demo</Text>
              <Text style={styles.demoValue}>demo@konserku.id</Text>
              <Text style={styles.demoValue}>demo123</Text>
            </View>

          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: Colors.background },
  scroll: { flexGrow: 1, paddingHorizontal: 24, paddingBottom: 40 },

  logoArea: { alignItems: 'center', paddingTop: 60, paddingBottom: 40 },
  logoBox: {
    width: 56, height: 56, borderRadius: 16,
    backgroundColor: Colors.primary,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 16,
  },
  logoText: { fontSize: 20, fontWeight: '900', color: '#fff', letterSpacing: 1 },
  appName:  { fontSize: 24, fontWeight: '800', color: Colors.text, marginBottom: 6 },
  tagline:  { fontSize: 14, color: Colors.textSecondary },

  card: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardTitle: { fontSize: 18, fontWeight: '700', color: Colors.text, marginBottom: 20 },

  fieldWrap: { marginBottom: 16 },
  fieldLabel: { fontSize: 13, fontWeight: '600', color: Colors.textSecondary, marginBottom: 8 },
  fieldRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceGray,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 14,
    height: 48,
  },
  fieldInput: { flex: 1, fontSize: 15, color: Colors.text },
  showPwText: { fontSize: 12, color: Colors.primary, fontWeight: '600' },

  errorBox: {
    backgroundColor: '#FEF2F2',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  errorText: { fontSize: 13, color: Colors.error },

  registerRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 20 },
  registerText: { fontSize: 14, color: Colors.textSecondary },
  registerLink: { fontSize: 14, fontWeight: '700', color: Colors.primary },

  demoCard: {
    marginTop: 16,
    padding: 14,
    backgroundColor: Colors.surfaceGray,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    gap: 2,
  },
  demoLabel: { fontSize: 11, fontWeight: '700', color: Colors.textMuted, marginBottom: 4, textTransform: 'uppercase', letterSpacing: 1 },
  demoValue: { fontSize: 13, color: Colors.textSecondary, fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace' },
});
