import { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useAuth } from '@/context/AuthContext';
import { ScreenHeader } from '@/components/ScreenHeader';
import { FormInput } from '@/components/FormInput';
import { PrimaryButton } from '@/components/PrimaryButton';
import { Colors, Gradients } from '@/theme/colors';

export default function EditProfileScreen() {
  const { user, updateProfile, changePassword } = useAuth();
  const [name, setName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [loading, setLoading] = useState(false);

  const [oldPw, setOldPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [pwLoading, setPwLoading] = useState(false);

  async function handleSaveProfile() {
    if (!name.trim()) { Alert.alert('Error', 'Nama tidak boleh kosong'); return; }
    setLoading(true);
    await updateProfile({ name: name.trim(), phone: phone.trim() });
    setLoading(false);
    Alert.alert('Berhasil', 'Profil berhasil diperbarui');
  }

  async function handleChangePassword() {
    if (!oldPw || !newPw) { Alert.alert('Error', 'Mohon isi semua field password'); return; }
    if (newPw.length < 6) { Alert.alert('Error', 'Password baru minimal 6 karakter'); return; }
    if (newPw !== confirmPw) { Alert.alert('Error', 'Konfirmasi password tidak sesuai'); return; }
    setPwLoading(true);
    const result = await changePassword(oldPw, newPw);
    setPwLoading(false);
    if (result.success) {
      setOldPw(''); setNewPw(''); setConfirmPw('');
      Alert.alert('Berhasil', 'Password berhasil diubah');
    } else {
      Alert.alert('Gagal', result.message ?? 'Terjadi kesalahan');
    }
  }

  return (
    <View style={styles.root}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <ScreenHeader title="Edit Profil" />
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">

          {/* Avatar */}
          <View style={styles.avatarSection}>
            <LinearGradient colors={Gradients.purplePink} style={styles.avatar}>
              <Text style={styles.avatarText}>{(name[0] ?? '?').toUpperCase()}</Text>
            </LinearGradient>
            <Text style={styles.avatarName}>{name || 'Nama Kamu'}</Text>
            <Text style={styles.avatarEmail}>{user?.email}</Text>
          </View>

          {/* Profile info */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Informasi Akun</Text>
            <FormInput label="Nama Lengkap" value={name} onChangeText={setName}
              placeholder="Nama lengkap" icon="👤" autoCapitalize="words" />
            <FormInput label="Nomor Telepon" value={phone} onChangeText={setPhone}
              placeholder="08xxxxxxxxxx" icon="📱" keyboardType="phone-pad" />
            <FormInput label="Email" value={user?.email ?? ''} onChangeText={() => {}}
              placeholder="" icon="📧" />
            <Text style={styles.emailNote}>Email tidak dapat diubah</Text>
            <PrimaryButton title="Simpan Perubahan" onPress={handleSaveProfile} loading={loading} />
          </View>

          {/* Change password */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Ubah Password</Text>
            <FormInput label="Password Lama" value={oldPw} onChangeText={setOldPw}
              placeholder="Masukkan password lama" icon="🔒" secureTextEntry />
            <FormInput label="Password Baru" value={newPw} onChangeText={setNewPw}
              placeholder="Minimal 6 karakter" icon="🔒" secureTextEntry />
            <FormInput label="Konfirmasi Password Baru" value={confirmPw} onChangeText={setConfirmPw}
              placeholder="Ulangi password baru" icon="🔒" secureTextEntry />
            <PrimaryButton title="Ubah Password" onPress={handleChangePassword} loading={pwLoading} variant="outline" />
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  scroll: { paddingHorizontal: 20, paddingBottom: 32 },
  avatarSection: { alignItems: 'center', paddingVertical: 24 },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: { fontSize: 34, fontWeight: '700', color: '#fff' },
  avatarName: { fontSize: 18, fontWeight: '700', color: Colors.text, marginBottom: 4 },
  avatarEmail: { fontSize: 13, color: Colors.textSecondary },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardTitle: { fontSize: 16, fontWeight: '700', color: Colors.text, marginBottom: 16 },
  emailNote: { fontSize: 12, color: Colors.textMuted, marginBottom: 16, marginTop: -10, marginLeft: 2 },
});
