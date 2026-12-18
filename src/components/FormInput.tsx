import { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Platform } from 'react-native';
import { Colors } from '@/theme/colors';

interface Props {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  error?: string;
  keyboardType?: 'default' | 'email-address' | 'phone-pad' | 'number-pad';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  // icon prop still accepted but ignored — we don't render emoji icons
  icon?: string;
}

export function FormInput({
  label, value, onChangeText, placeholder, secureTextEntry,
  error, keyboardType = 'default', autoCapitalize = 'none',
}: Props) {
  const [show, setShow] = useState(false);
  const isPassword = !!secureTextEntry;

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.row, error ? styles.rowError : null]}>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={Colors.textMuted}
          secureTextEntry={isPassword && !show}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
          style={styles.input}
        />
        {isPassword && (
          <Pressable onPress={() => setShow(p => !p)} hitSlop={10} style={styles.eyeBtn}>
            <Text style={styles.eyeText}>{show ? 'Sembunyikan' : 'Tampilkan'}</Text>
          </Pressable>
        )}
      </View>
      {error ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 16 },
  label: { fontSize: 13, fontWeight: '600', color: Colors.textSecondary, marginBottom: 8 },
  row: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: Colors.surfaceGray,
    borderRadius: 10, paddingHorizontal: 14, height: 48,
    borderWidth: 1, borderColor: Colors.border,
  },
  rowError: { borderColor: Colors.error },
  input: { flex: 1, fontSize: 15, color: Colors.text },
  eyeBtn: { paddingLeft: 8 },
  eyeText: { fontSize: 12, color: Colors.primary, fontWeight: '600' },
  errorBox: {
    marginTop: 6, padding: 8, backgroundColor: '#FEF2F2',
    borderRadius: 8, borderWidth: 1, borderColor: '#FECACA',
  },
  errorText: { fontSize: 12, color: Colors.error },
});
