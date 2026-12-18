import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import type { CartItem } from '@/types';
import { KEYS, storeData, getData, generateId } from '@/utils/storage';

interface CartContextType {
  items: CartItem[];
  addToCart: (item: Omit<CartItem, 'id'>) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
  getTotalItems: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const loadCart = useCallback(async () => {
    const savedCart = await getData<CartItem[]>(KEYS.CART);
    if (savedCart) {
      setItems(savedCart);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadCart();
  }, [loadCart]);

  const persistCart = useCallback((newItems: CartItem[]) => {
    storeData(KEYS.CART, newItems);
  }, []);

  const addToCart = useCallback(
    (item: Omit<CartItem, 'id'>) => {
      setItems((prev) => {
        const existingIndex = prev.findIndex(
          (i) => i.concertId === item.concertId && i.ticketId === item.ticketId
        );

        let newItems: CartItem[];
        if (existingIndex >= 0) {
          newItems = [...prev];
          newItems[existingIndex] = {
            ...newItems[existingIndex],
            quantity: newItems[existingIndex].quantity + item.quantity,
          };
        } else {
          newItems = [...prev, { ...item, id: generateId() }];
        }

        persistCart(newItems);
        return newItems;
      });
    },
    [persistCart]
  );

  const removeFromCart = useCallback(
    (id: string) => {
      setItems((prev) => {
        const newItems = prev.filter((i) => i.id !== id);
        persistCart(newItems);
        return newItems;
      });
    },
    [persistCart]
  );

  const updateQuantity = useCallback(
    (id: string, quantity: number) => {
      if (quantity <= 0) {
        removeFromCart(id);
        return;
      }
      setItems((prev) => {
        const newItems = prev.map((i) => (i.id === id ? { ...i, quantity } : i));
        persistCart(newItems);
        return newItems;
      });
    },
    [persistCart, removeFromCart]
  );

  const clearCart = useCallback(() => {
    setItems([]);
    persistCart([]);
  }, [persistCart]);

  const getTotal = useCallback(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const getTotalItems = useCallback(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  return (
    <CartContext.Provider
      value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, getTotal, getTotalItems }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}
