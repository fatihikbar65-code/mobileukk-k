export type TicketCategory = 'VIP' | 'Festival' | 'Regular';
export type TransactionStatus = 'pending' | 'paid' | 'cancelled';
export type PaymentMethod = 'transfer_bank' | 'e_wallet' | 'credit_card' | 'qris';

export interface Ticket {
  id: string;
  category: TicketCategory;
  price: number;
  stock: number;
  description: string;
}

export interface Concert {
  id: string;
  title: string;
  artist: string;
  date: string;
  venue: string;
  city: string;
  description: string;
  image: string; // URL foto konser
  gradient: [string, string];
  genre: string;
  tickets: Ticket[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export interface StoredUser extends User {
  password: string;
}

export interface CartItem {
  id: string;
  concertId: string;
  concertTitle: string;
  concertArtist: string;
  concertDate: string;
  concertVenue: string;
  concertCity: string;
  ticketId: string;
  ticketCategory: TicketCategory;
  price: number;
  quantity: number;
  gradient: [string, string];
  image: string;
}

export interface ETicket {
  ticketNumber: string;
  category: TicketCategory;
  seat: string;
  qrData: string;
}

export interface Transaction {
  id: string;
  userId: string;
  items: CartItem[];
  totalAmount: number;
  paymentMethod: PaymentMethod;
  status: TransactionStatus;
  date: string;
  eTickets?: ETicket[];
}
