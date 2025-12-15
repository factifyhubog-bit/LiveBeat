import React from 'react';
import { Event, EventCategory, TicketType, City, EventStatus, User, UserRole, OrganizerStatus, RefundRequest } from './types';

// --- Icons ---
export const Icons = {
  MapPin: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
  ),
  Search: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
  ),
  User: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
  ),
  Menu: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
  ),
  Calendar: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
  ),
  Star: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
  ),
  Sparkles: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L12 3Z"></path></svg>
  ),
  ChevronRight: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="9 18 15 12 9 6"></polyline></svg>
  ),
  Ticket: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/></svg>
  ),
  Trash: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
  ),
  Edit: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
  ),
  Mail: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
  ),
  Lock: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
  ),
  Check: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="20 6 9 17 4 12"></polyline></svg>
  ),
  X: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
  ),
  BarChart: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="12" y1="20" x2="12" y2="10"></line><line x1="18" y1="20" x2="18" y2="4"></line><line x1="6" y1="20" x2="6" y2="16"></line></svg>
  ),
  Briefcase: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
  )
};

export const CITIES: City[] = ['Mumbai', 'Delhi', 'Bengaluru', 'Hyderabad', 'Pune', 'Chennai'];

export const CATEGORY_IMAGES: Record<EventCategory, string> = {
  [EventCategory.CONCERT]: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&q=80&w=1000',
  [EventCategory.COMEDY]: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?auto=format&fit=crop&q=80&w=1000',
  [EventCategory.FESTIVAL]: 'https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9?auto=format&fit=crop&q=80&w=1000',
  [EventCategory.DJ]: 'https://images.unsplash.com/photo-1571266028243-3716f02d2d2e?auto=format&fit=crop&q=80&w=1000',
  [EventCategory.LIVE_EVENT]: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=1000',
  [EventCategory.WORKSHOP]: 'https://images.unsplash.com/photo-1544531586-fde5298cdd40?auto=format&fit=crop&q=80&w=1000',
  [EventCategory.THEATRE]: 'https://images.unsplash.com/photo-1507676184212-d03ab07a11d0?auto=format&fit=crop&q=80&w=1000',
  [EventCategory.SPORTS]: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=1000',
};

const standardTicketTypes: TicketType[] = [
  { name: 'Silver', price: 999, available: 500, description: 'General Admission - Rear' },
  { name: 'Gold', price: 2499, available: 200, description: 'Closer to Stage - Standing' },
  { name: 'Platinum', price: 3999, available: 100, description: 'Premium Seating' },
  { name: 'VIP', price: 7999, available: 50, description: 'VIP Lounge + F&B' },
];

const budgetTicketTypes: TicketType[] = [
  { name: 'Early Bird', price: 499, available: 100, description: 'Limited Entry' },
  { name: 'General', price: 799, available: 300, description: 'General Access' },
];

const comedyTicketTypes: TicketType[] = [
  { name: 'Balcony', price: 499, available: 50, description: 'Rear view' },
  { name: 'Stalls', price: 999, available: 150, description: 'Ground floor' },
  { name: 'Front Row', price: 1499, available: 20, description: 'Best view' },
];

// Mock Users for Admin Panel
export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Rahul Sharma', email: 'rahul@example.com', role: UserRole.USER, city: 'Mumbai', isBlocked: false },
  { id: 'u2', name: 'Priya Singh', email: 'priya@example.com', role: UserRole.USER, city: 'Delhi', isBlocked: false },
  { 
    id: 'org1', 
    name: 'Live Nation India', 
    email: 'events@livenation.in', 
    role: UserRole.ORGANIZER, 
    city: 'Mumbai',
    organizerDetails: { companyName: 'Live Nation', status: OrganizerStatus.VERIFIED, gst: 'GST12345', bankAccount: 'HDFC000123' }
  },
  { 
    id: 'org2', 
    name: 'OML Entertainment', 
    email: 'partners@oml.in', 
    role: UserRole.ORGANIZER, 
    city: 'Mumbai',
    organizerDetails: { companyName: 'OML', status: OrganizerStatus.VERIFIED, gst: 'GST98765', bankAccount: 'ICICI99999' }
  },
  { 
    id: 'org3', 
    name: 'Indie Vibes', 
    email: 'hello@indievibes.com', 
    role: UserRole.ORGANIZER, 
    city: 'Bengaluru',
    organizerDetails: { companyName: 'Indie Vibes Inc.', status: OrganizerStatus.PENDING, gst: 'GST55555' } // Pending approval
  },
  { id: 'admin1', name: 'Super Admin', email: 'admin@livebeat.com', role: UserRole.ADMIN, city: 'Mumbai' }
];

export const MOCK_REFUNDS: RefundRequest[] = [
  { id: 'r1', bookingId: 'bk_1701234', userId: 'u2', amount: 2500, reason: 'Duplicate Booking', status: 'PENDING', date: '2023-11-01' },
  { id: 'r2', bookingId: 'bk_1705678', userId: 'u1', amount: 999, reason: 'Event Postponed', status: 'APPROVED', date: '2023-10-28' },
];

export const MOCK_EVENTS: Event[] = [
  // 1. Diljit Dosanjh (Concert - Premium)
  {
    id: 'e1',
    title: 'Diljit Dosanjh: Born to Shine Tour',
    description: 'The global sensation is back! Diljit Dosanjh brings his electrifying energy to Mumbai.',
    artist: 'Diljit Dosanjh',
    date: '2023-12-24T19:00:00',
    time: '7:00 PM',
    venue: 'DY Patil Stadium',
    city: 'Mumbai',
    imageUrl: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&q=80&w=1000',
    category: EventCategory.CONCERT,
    priceStart: 2500,
    ticketTypes: standardTicketTypes,
    organizerId: 'org1',
    isSponsored: true,
    status: EventStatus.PUBLISHED,
    ticketsSold: 12500,
    revenue: 35000000
  },
  // 2. Sidhu Tribute (Concert)
  {
    id: 'e2',
    title: 'Legends Never Die: Sidhu Moosewala Tribute',
    description: 'A soulful evening celebrating the music and legacy of Sidhu Moosewala.',
    artist: 'Various Artists',
    date: '2023-11-20T18:00:00',
    time: '6:00 PM',
    venue: 'Jawaharlal Nehru Stadium',
    city: 'Delhi',
    imageUrl: 'https://images.unsplash.com/photo-1459749411177-0473ef48ee23?auto=format&fit=crop&q=80&w=1000',
    category: EventCategory.CONCERT,
    priceStart: 999,
    ticketTypes: standardTicketTypes.slice(0, 3),
    organizerId: 'org2',
    status: EventStatus.PUBLISHED,
    ticketsSold: 5000,
    revenue: 5000000
  },
  // 3. Sunburn (DJ - Premium/Festival)
  {
    id: 'e3',
    title: 'Sunburn Arena: Martin Garrix',
    description: 'The world\'s #1 DJ returns to Pune! Get ready for the biggest EDM night of the year.',
    artist: 'Martin Garrix',
    date: '2023-12-15T16:00:00',
    time: '4:00 PM',
    venue: 'Mahalakshmi Lawns',
    city: 'Pune',
    imageUrl: 'https://images.unsplash.com/photo-1571266028243-3716f02d2d2e?auto=format&fit=crop&q=80&w=1000',
    category: EventCategory.DJ,
    priceStart: 1500,
    ticketTypes: standardTicketTypes,
    organizerId: 'org1',
    status: EventStatus.PUBLISHED,
    ticketsSold: 8000,
    revenue: 12000000
  },
  // 4. Zakir Khan (Comedy)
  {
    id: 'e4',
    title: 'Zakir Khan: Tathastu',
    description: 'Catch the Sakht Launda live as he navigates through life, relationships, and the struggles.',
    artist: 'Zakir Khan',
    date: '2023-11-25T20:00:00',
    time: '8:00 PM',
    venue: 'Siri Fort Auditorium',
    city: 'Delhi',
    imageUrl: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?auto=format&fit=crop&q=80&w=1000',
    category: EventCategory.COMEDY,
    priceStart: 999,
    ticketTypes: comedyTicketTypes,
    organizerId: 'org2',
    status: EventStatus.SOLD_OUT,
    ticketsSold: 2000,
    revenue: 2500000
  },
  // 5. NH7 Weekender (Festival)
  {
    id: 'e5',
    title: 'NH7 Weekender 2023',
    description: 'India\'s happiest music festival! 3 days of multi-genre music, art installations.',
    artist: 'Various Artists',
    date: '2023-12-01T14:00:00',
    time: '2:00 PM',
    venue: 'Mahalakshmi Lawns',
    city: 'Pune',
    imageUrl: 'https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9?auto=format&fit=crop&q=80&w=1000',
    category: EventCategory.FESTIVAL,
    priceStart: 3000,
    ticketTypes: standardTicketTypes,
    organizerId: 'org1',
    status: EventStatus.PUBLISHED,
    ticketsSold: 3000,
    revenue: 10000000
  },
  // 6. Arijit Singh (Concert)
  {
    id: 'e6',
    title: 'Arijit Singh: One Night Only',
    description: 'Experience the soulful voice of Arijit Singh in an intimate stadium setting.',
    artist: 'Arijit Singh',
    date: '2023-12-10T19:00:00',
    time: '7:00 PM',
    venue: 'Palace Grounds',
    city: 'Bengaluru',
    imageUrl: 'https://images.unsplash.com/photo-1516280440614-6697288d5d38?auto=format&fit=crop&q=80&w=1000',
    category: EventCategory.CONCERT,
    priceStart: 3500,
    ticketTypes: standardTicketTypes,
    organizerId: 'org1',
    status: EventStatus.PUBLISHED,
    ticketsSold: 7000,
    revenue: 28000000
  },
  // 7. Generic EDM (DJ - Affordable)
  {
    id: 'e7',
    title: 'Electric Friday Night',
    description: 'Kickstart your weekend with the best techno and house beats by DJ Shaan.',
    artist: 'DJ Shaan',
    date: '2023-11-17T21:00:00',
    time: '9:00 PM',
    venue: 'Kitty Su',
    city: 'Mumbai',
    imageUrl: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?auto=format&fit=crop&q=80&w=1000',
    category: EventCategory.DJ,
    priceStart: 499,
    ticketTypes: budgetTicketTypes,
    organizerId: 'org3',
    status: EventStatus.PENDING_APPROVAL, // Pending Event
    ticketsSold: 0,
    revenue: 0
  },
  // 8. Standup Comedy (Affordable)
  {
    id: 'e8',
    title: 'Comedy Open Mic',
    description: 'Fresh jokes, new talent. Come support the local comedy scene.',
    artist: 'Local Comics',
    date: '2023-11-18T20:30:00',
    time: '8:30 PM',
    venue: 'The Habitat',
    city: 'Mumbai',
    imageUrl: 'https://images.unsplash.com/photo-1527224857830-43a7acc85260?auto=format&fit=crop&q=80&w=1000',
    category: EventCategory.COMEDY,
    priceStart: 299,
    ticketTypes: [{name: 'Entry', price: 299, available: 50, description: 'Free seating'}],
    organizerId: 'org3',
    status: EventStatus.PUBLISHED,
    ticketsSold: 40,
    revenue: 12000
  },
  // 9. Theatre
  {
    id: 'e9',
    title: 'Mughal-e-Azam: The Musical',
    description: 'The grandeur of the Mughal era comes alive on stage.',
    artist: 'Feroz Abbas Khan',
    date: '2023-12-05T19:30:00',
    time: '7:30 PM',
    venue: 'Jawaharlal Nehru Stadium',
    city: 'Delhi',
    imageUrl: 'https://images.unsplash.com/photo-1507676184212-d03ab07a11d0?auto=format&fit=crop&q=80&w=1000',
    category: EventCategory.THEATRE,
    priceStart: 1500,
    ticketTypes: comedyTicketTypes,
    organizerId: 'org2',
    status: EventStatus.PUBLISHED,
    ticketsSold: 800,
    revenue: 1500000
  },
  // 10. IPL (Sports)
  {
    id: 'e10',
    title: 'IPL 2024: MI vs CSK',
    description: 'The El Clasico of IPL! Mumbai Indians take on Chennai Super Kings.',
    artist: 'Mumbai Indians',
    date: '2024-04-14T19:30:00',
    time: '7:30 PM',
    venue: 'Wankhede Stadium',
    city: 'Mumbai',
    imageUrl: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=1000',
    category: EventCategory.SPORTS,
    priceStart: 2000,
    ticketTypes: standardTicketTypes,
    organizerId: 'org1',
    status: EventStatus.SOLD_OUT,
    ticketsSold: 30000,
    revenue: 80000000
  },
];