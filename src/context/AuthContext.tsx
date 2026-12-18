import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import type { User, StoredUser } from '@/types';
import { KEYS, storeData, getData, removeData, generateId } from '@/utils/storage';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  register: (name: string, email: string, phone: string, password: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => Promise<void>;
  updateProfile: (data: { name?: string; phone?: string }) => Promise<void>;
  changePassword: (oldPassword: string, newPassword: string) => Promise<{ success: boolean; message?: string }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadUser = useCallback(async () => {
    const saved = await getData<User>(KEYS.USER);
    if (saved) setUser(saved);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadUser();
  }, [loadUser]);

  const login = useCallback(async (email: string, password: string) => {
    const users = (await getData<StoredUser[]>(KEYS.USERS)) ?? [];

    if (email === 'demo@konserku.id' && password === 'demo123') {
      const demoUser: User = { id: 'demo', name: 'Demo User', email: 'demo@konserku.id', phone: '08123456789' };
      setUser(demoUser);
      await storeData(KEYS.USER, demoUser);
      return { success: true };
    }

    const found = users.find((u) => u.email === email && u.password === password);
    if (!found) return { success: false, message: 'Email atau password salah' };

    const loggedIn: User = { id: found.id, name: found.name, email: found.email, phone: found.phone };
    setUser(loggedIn);
    await storeData(KEYS.USER, loggedIn);
    return { success: true };
  }, []);

  const register = useCallback(async (name: string, email: string, phone: string, password: string) => {
    const users = (await getData<StoredUser[]>(KEYS.USERS)) ?? [];
    if (users.find((u) => u.email === email)) return { success: false, message: 'Email sudah terdaftar' };

    const newUser: StoredUser = { id: generateId(), name, email, phone, password };
    users.push(newUser);
    await storeData(KEYS.USERS, users);

    const loggedIn: User = { id: newUser.id, name, email, phone };
    setUser(loggedIn);
    await storeData(KEYS.USER, loggedIn);
    return { success: true };
  }, []);

  const logout = useCallback(async () => {
    setUser(null);
    await removeData(KEYS.USER);
  }, []);

  const updateProfile = useCallback(async (data: { name?: string; phone?: string }) => {
    if (!user) return;
    const updated: User = { ...user, ...data };
    setUser(updated);
    await storeData(KEYS.USER, updated);

    // Also update in users array (not demo)
    if (user.id !== 'demo') {
      const users = (await getData<StoredUser[]>(KEYS.USERS)) ?? [];
      const idx = users.findIndex((u) => u.id === user.id);
      if (idx >= 0) {
        users[idx] = { ...users[idx], ...data };
        await storeData(KEYS.USERS, users);
      }
    }
  }, [user]);

  const changePassword = useCallback(async (oldPassword: string, newPassword: string) => {
    if (!user) return { success: false, message: 'Tidak ada sesi aktif' };
    if (user.id === 'demo') return { success: false, message: 'Akun demo tidak bisa ubah password' };

    const users = (await getData<StoredUser[]>(KEYS.USERS)) ?? [];
    const idx = users.findIndex((u) => u.id === user.id);
    if (idx < 0) return { success: false, message: 'Akun tidak ditemukan' };
    if (users[idx].password !== oldPassword) return { success: false, message: 'Password lama salah' };

    users[idx].password = newPassword;
    await storeData(KEYS.USERS, users);
    return { success: true };
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout, updateProfile, changePassword }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
