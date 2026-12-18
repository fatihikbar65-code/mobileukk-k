import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import type { Transaction, CartItem, PaymentMethod, ETicket } from '@/types';
import { KEYS, storeData, getData, generateId, generateTicketNumber } from '@/utils/storage';

interface TransactionContextType {
  transactions: Transaction[];
  isLoading: boolean;
  addTransaction: (userId: string, items: CartItem[], totalAmount: number, paymentMethod: PaymentMethod) => Transaction;
  getUserTransactions: (userId: string) => Transaction[];
  getTransactionById: (id: string) => Transaction | undefined;
}

const TransactionContext = createContext<TransactionContextType | undefined>(undefined);

export function TransactionProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadTransactions = useCallback(async () => {
    const saved = await getData<Transaction[]>(KEYS.TRANSACTIONS);
    if (saved) {
      saved.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      setTransactions(saved);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadTransactions();
  }, [loadTransactions]);

  const addTransaction = useCallback((
    userId: string,
    items: CartItem[],
    totalAmount: number,
    paymentMethod: PaymentMethod,
  ): Transaction => {
    // Generate e-tickets for every ticket quantity
    const eTickets: ETicket[] = items.flatMap((item) =>
      Array.from({ length: item.quantity }, (_, i) => {
        const tNum = generateTicketNumber();
        return {
          ticketNumber: tNum,
          category: item.ticketCategory,
          seat: `${item.ticketCategory[0]}${Math.floor(Math.random() * 999 + 1).toString().padStart(3, '0')}`,
          qrData: `TW:${tNum}:${item.concertId}:${item.ticketId}:${i + 1}`,
        };
      })
    );

    const transaction: Transaction = {
      id: generateId(),
      userId,
      items,
      totalAmount,
      paymentMethod,
      status: 'paid',
      date: new Date().toISOString(),
      eTickets,
    };

    setTransactions((prev) => {
      const next = [transaction, ...prev];
      storeData(KEYS.TRANSACTIONS, next);
      return next;
    });

    return transaction;
  }, []);

  const getUserTransactions = useCallback(
    (userId: string) => transactions.filter((t) => t.userId === userId),
    [transactions]
  );

  const getTransactionById = useCallback(
    (id: string) => transactions.find((t) => t.id === id),
    [transactions]
  );

  return (
    <TransactionContext.Provider value={{ transactions, isLoading, addTransaction, getUserTransactions, getTransactionById }}>
      {children}
    </TransactionContext.Provider>
  );
}

export function useTransactions() {
  const ctx = useContext(TransactionContext);
  if (!ctx) throw new Error('useTransactions must be used within TransactionProvider');
  return ctx;
}
