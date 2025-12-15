export enum UserRole {
  GUEST = 'GUEST',
  USER = 'USER',
  ORGANIZER = 'ORGANIZER',
  ADMIN = 'ADMIN'
}

export enum OrganizerStatus {
  PENDING = 'PENDING',
  VERIFIED = 'VERIFIED',
  REJECTED = 'REJECTED',
  BLOCKED = 'BLOCKED'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  city?: string;
  isBlocked?: boolean;
  organizerDetails?: {
    companyName: string;
    gst?: string;
    bankAccount?: string;
    status: OrganizerStatus;
  };
}

export enum EventCategory {
  CONCERT = 'Concert',
  COMEDY = 'Comedy',
  FESTIVAL = 'Festival',
  DJ = 'DJ Night',
  LIVE_EVENT = 'Live Event',
  WORKSHOP = 'Workshop',
  THEATRE = 'Theatre',
  SPORTS = 'Sports'
}

export enum EventStatus {
  DRAFT = 'DRAFT',
  PENDING_APPROVAL = 'PENDING_APPROVAL',
  PUBLISHED = 'PUBLISHED',
  REJECTED = 'REJECTED',
  CANCELLED = 'CANCELLED',
  SOLD_OUT = 'SOLD_OUT'
}

export interface TicketType {
  name: string;
  price: number;
  available: number;
  description: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  artist: string;
  date: string; // ISO String
  time: string;
  venue: string;
  city: string;
  imageUrl: string;
  category: EventCategory;
  priceStart: number;
  ticketTypes: TicketType[];
  organizerId: string;
  isSponsored?: boolean;
  status: EventStatus;
  ticketsSold?: number;
  revenue?: number;
}

export interface Booking {
  id: string;
  userId: string;
  eventId: string;
  eventTitle: string;
  eventDate: string;
  tickets: { type: string; count: number; price: number }[];
  totalAmount: number;
  bookingDate: string;
  qrCodeData: string;
  status: 'CONFIRMED' | 'CANCELLED';
}

export interface RefundRequest {
  id: string;
  bookingId: string;
  userId: string;
  amount: number;
  reason: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  date: string;
}

export type City = 'Mumbai' | 'Delhi' | 'Bengaluru' | 'Hyderabad' | 'Pune' | 'Chennai';