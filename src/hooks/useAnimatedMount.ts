import { useEffect, useRef } from 'react';
import { Animated } from 'react-native';

/** Fade + slide-up on mount */
export function useAnimatedMount(delay = 0) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(24)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 400,
        delay,
        useNativeDriver: true,
      }),
      Animated.spring(translateY, {
        toValue: 0,
        delay,
        speed: 14,
        bounciness: 4,
        useNativeDriver: true,
      }),
    ]).start();
  }, [opacity, translateY, delay]);

  return { opacity, translateY };
}

/** Fade-in only */
export function useFadeIn(delay = 0, duration = 350) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration,
      delay,
      useNativeDriver: true,
    }).start();
  }, [opacity, delay, duration]);

  return opacity;
}

/** Scale pulse on value change */
export function usePulse(trigger: boolean) {
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.spring(scale, { toValue: 1.3, speed: 30, bounciness: 12, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1,   speed: 20, bounciness: 6,  useNativeDriver: true }),
    ]).start();
  }, [trigger, scale]);

  return scale;
}
