import { create } from 'zustand';
import { Event, User, UserRole, Booking, City, TicketType, EventStatus, OrganizerStatus, RefundRequest } from '../types';
import { MOCK_EVENTS as INITIAL_EVENTS, MOCK_USERS, MOCK_REFUNDS } from '../constants';

interface AppState {
  user: User | null;
  users: User[]; // All users (for admin)
  events: Event[];
  bookings: Booking[];
  refunds: RefundRequest[];
  selectedCity: City;
  isLoading: boolean;
  
  // Auth & General Actions
  login: (userData: Partial<User>) => Promise<boolean>;
  signup: (name: string, email: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  setCity: (city: City) => void;
  
  // Booking Action
  bookTicket: (eventId: string, tickets: {type: string, count: number, price: number}[]) => Promise<Booking | null>;
  
  // Organizer Actions
  addEvent: (event: Event) => void;
  
  // Admin & Event Management Actions
  updateEventStatus: (eventId: string, status: EventStatus) => void;
  deleteEvent: (eventId: string) => void;
  
  // Admin Specific Actions
  updateOrganizerStatus: (userId: string, status: OrganizerStatus) => void;
  toggleUserBlock: (userId: string) => void;
  processRefund: (refundId: string, status: 'APPROVED' | 'REJECTED') => void;
}

export const useStore = create<AppState>((set, get) => ({
  user: null,
  users: MOCK_USERS,
  events: INITIAL_EVENTS,
  bookings: [],
  refunds: MOCK_REFUNDS,
  selectedCity: 'Mumbai',
  isLoading: false,

  login: async (userData) => {
    set({ isLoading: true });
    // Simulate API Call
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Check against mock users for admin/organizer simulation
    const existingUser = get().users.find(u => u.email === userData.email);
    
    let userToSet: User;

    if (existingUser) {
        userToSet = existingUser;
    } else {
        // Fallback for demo if not in mock list
        userToSet = {
            id: 'u_demo',
            name: userData.name || 'Demo User',
            email: userData.email || 'user@example.com',
            role: userData.role || UserRole.USER,
            city: 'Mumbai',
            isBlocked: false
        };
    }
    
    if (userToSet.isBlocked) {
        set({ isLoading: false });
        alert("Your account has been blocked. Please contact support.");
        return false;
    }

    set({ user: userToSet, isLoading: false });
    return true;
  },

  signup: async (name, email, role) => {
    set({ isLoading: true });
    await new Promise(resolve => setTimeout(resolve, 1000));

    const newUser: User = {
      id: `u_${Date.now()}`,
      name,
      email,
      role,
      city: 'Mumbai',
      isBlocked: false,
      // If organizer, set initial details
      organizerDetails: role === UserRole.ORGANIZER ? {
          companyName: name + ' Events',
          status: OrganizerStatus.PENDING
      } : undefined
    };

    set(state => ({ 
        user: newUser, 
        users: [...state.users, newUser],
        isLoading: false 
    }));
    return true;
  },

  logout: () => set({ user: null }),

  setCity: (city: City) => set({ selectedCity: city }),

  bookTicket: async (eventId, tickets) => {
    set({ isLoading: true });
    await new Promise(resolve => setTimeout(resolve, 1500));

    const event = get().events.find(e => e.id === eventId);
    if (!event) {
      set({ isLoading: false });
      return null;
    }

    const totalAmount = tickets.reduce((acc, t) => acc + (t.price * t.count), 0);
    
    const newBooking: Booking = {
      id: `bk_${Date.now()}`,
      userId: get().user?.id || 'guest',
      eventId: event.id,
      eventTitle: event.title,
      eventDate: event.date,
      tickets,
      totalAmount,
      bookingDate: new Date().toISOString(),
      qrCodeData: `LIVEBEAT-${event.id}-${Date.now()}`,
      status: 'CONFIRMED'
    };

    // Update event stats (mock)
    const updatedEvents = get().events.map(e => {
        if (e.id === eventId) {
            const ticketCount = tickets.reduce((acc, t) => acc + t.count, 0);
            return {
                ...e,
                ticketsSold: (e.ticketsSold || 0) + ticketCount,
                revenue: (e.revenue || 0) + totalAmount
            };
        }
        return e;
    });

    set(state => ({
      bookings: [newBooking, ...state.bookings],
      events: updatedEvents,
      isLoading: false
    }));
    return newBooking;
  },

  addEvent: (event) => set(state => ({ events: [event, ...state.events] })),
  
  updateEventStatus: (eventId, status) => set(state => ({
    events: state.events.map(e => e.id === eventId ? { ...e, status } : e)
  })),

  deleteEvent: (eventId) => set(state => ({
    events: state.events.filter(e => e.id !== eventId)
  })),

  // Admin Actions
  updateOrganizerStatus: (userId, status) => set(state => ({
      users: state.users.map(u => 
          u.id === userId && u.organizerDetails 
          ? { ...u, organizerDetails: { ...u.organizerDetails, status } }
          : u
      )
  })),

  toggleUserBlock: (userId) => set(state => ({
      users: state.users.map(u => u.id === userId ? { ...u, isBlocked: !u.isBlocked } : u)
  })),

  processRefund: (refundId, status) => set(state => ({
      refunds: state.refunds.map(r => r.id === refundId ? { ...r, status } : r)
  }))

}));