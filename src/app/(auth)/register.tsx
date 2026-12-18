import { useState } from 'react';
import {
  View, Text, Pressable, StyleSheet,
  KeyboardAvoidingView, Platform, ScrollView,
} from 'react-native';
import { Link, router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/context/AuthContext';
import { FormInput } from '@/components/FormInput';
import { PrimaryButton } from '@/components/PrimaryButton';
import { Colors } from '@/theme/colors';

export default function RegisterScreen() {
  const { register } = useAuth();
  const [name, setName]           = useState('');
  const [email, setEmail]         = useState('');
  const [phone, setPhone]         = useState('');
  const [password, setPassword]   = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [error, setError]         = useState('');
  const [loading, setLoading]     = useState(false);

  async function handleRegister() {
    if (!name || !email || !phone || !password) { setError('Mohon isi semua field'); return; }
    if (password.length < 6) { setError('Password minimal 6 karakter'); return; }
    if (password !== confirmPw) { setError('Password tidak cocok'); return; }
    setLoading(true); setError('');
    const res = await register(name, email, phone, password);
    setLoading(false);
    if (res.success) router.replace('/(tabs)');
    else setError(res.message ?? 'Gagal mendaftar');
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
          {/* Header */}
          <View style={styles.header}>
            <Pressable onPress={() => router.back()} style={styles.backBtn} hitSlop={8}>
              <Text style={styles.backIcon}>←</Text>
            </Pressable>
          </View>

          <Text style={styles.title}>Buat Akun Baru</Text>
          <Text style={styles.subtitle}>Daftar untuk mulai membeli tiket konser</Text>

          <View style={styles.card}>
            <FormInput
              label="Nama Lengkap"
              value={name}
              onChangeText={setName}
              placeholder="Masukkan nama lengkap"
              autoCapitalize="words"
            />
            <FormInput
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="Masukkan email kamu"
              keyboardType="email-address"
            />
            <FormInput
              label="No. Telepon"
              value={phone}
              onChangeText={setPhone}
              placeholder="08xxxxxxxxxx"
              keyboardType="phone-pad"
            />
            <FormInput
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Minimal 6 karakter"
              secureTextEntry
            />
            <FormInput
              label="Konfirmasi Password"
              value={confirmPw}
              onChangeText={setConfirmPw}
              placeholder="Ulangi password kamu"
              secureTextEntry
            />

            {error ? (
              <View style={styles.errorBox}>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            <PrimaryButton title="Daftar Sekarang" onPress={handleRegister} loading={loading} />
          </View>

          <View style={styles.loginRow}>
            <Text style={styles.loginText}>Sudah punya akun? </Text>
            <Link href="/(auth)/login" asChild>
              <Pressable>
                <Text style={styles.loginLink}>Masuk</Text>
              </Pressable>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: Colors.background },
  scroll: { flexGrow: 1, paddingHorizontal: 24, paddingBottom: 40 },

  header: { paddingTop: 16, marginBottom: 24 },
  backBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: Colors.surface,
    borderWidth: 1, borderColor: Colors.border,
    alignItems: 'center', justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  backIcon: { fontSize: 20, color: Colors.text, lineHeight: 24 },

  title:    { fontSize: 24, fontWeight: '800', color: Colors.text, marginBottom: 6 },
  subtitle: { fontSize: 14, color: Colors.textSecondary, marginBottom: 24 },

  card: {
    backgroundColor: Colors.surface,
    borderRadius: 20, padding: 24,
    borderWidth: 1, borderColor: Colors.border,
  },

  errorBox: {
    marginBottom: 12, padding: 10,
    backgroundColor: '#FEF2F2', borderRadius: 8,
    borderWidth: 1, borderColor: '#FECACA',
  },
  errorText: { fontSize: 13, color: Colors.error },

  loginRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 20 },
  loginText: { fontSize: 14, color: Colors.textSecondary },
  loginLink: { fontSize: 14, fontWeight: '700', color: Colors.primary },
});
