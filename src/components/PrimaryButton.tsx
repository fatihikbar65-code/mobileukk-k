import { useRef } from 'react';
import { Pressable, Text, ActivityIndicator, StyleSheet, Animated } from 'react-native';
import { Colors } from '@/theme/colors';

interface Props {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'outline' | 'ghost';
  disabled?: boolean;
  loading?: boolean;
}

export function PrimaryButton({ title, onPress, variant = 'primary', disabled = false, loading = false }: Props) {
  const scale = useRef(new Animated.Value(1)).current;

  function onPressIn() {
    Animated.spring(scale, { toValue: 0.96, speed: 40, bounciness: 0, useNativeDriver: true }).start();
  }
  function onPressOut() {
    Animated.spring(scale, { toValue: 1, speed: 20, bounciness: 5, useNativeDriver: true }).start();
  }

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        disabled={disabled || loading}
        style={[
          styles.btn,
          variant === 'primary' && styles.primary,
          variant === 'outline' && styles.outline,
          variant === 'ghost'   && styles.ghost,
          (disabled || loading) && styles.disabled,
        ]}
      >
        {loading
          ? <ActivityIndicator color={variant === 'primary' ? '#fff' : Colors.primary} />
          : <Text style={[styles.label, variant !== 'primary' && styles.labelAlt]}>{title}</Text>
        }
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  btn: { height: 50, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  primary: { backgroundColor: Colors.primary },
  outline: { borderWidth: 1.5, borderColor: Colors.primary, backgroundColor: 'transparent' },
  ghost:   { backgroundColor: Colors.surfaceGray },
  disabled: { opacity: 0.45 },
  label:    { fontSize: 15, fontWeight: '700', color: '#fff' },
  labelAlt: { color: Colors.primary },
});
