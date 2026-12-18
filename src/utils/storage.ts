import AsyncStorage from '@react-native-async-storage/async-storage';

export const KEYS = {
  USER: '@konserku:user',
  USERS: '@konserku:users',
  CART: '@konserku:cart',
  TRANSACTIONS: '@konserku:transactions',
  FAVORITES: '@konserku:favorites',
} as const;

export async function storeData<T>(key: string, value: T): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('storeData error:', e);
  }
}

export async function getData<T>(key: string): Promise<T | null> {
  try {
    const v = await AsyncStorage.getItem(key);
    return v != null ? (JSON.parse(v) as T) : null;
  } catch (e) {
    console.error('getData error:', e);
    return null;
  }
}

export async function removeData(key: string): Promise<void> {
  try {
    await AsyncStorage.removeItem(key);
  } catch (e) {
    console.error('removeData error:', e);
  }
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
}

export function generateTicketNumber(): string {
  const prefix = 'TW';
  const num = Math.floor(Math.random() * 999999).toString().padStart(6, '0');
  return `${prefix}${num}`;
}
