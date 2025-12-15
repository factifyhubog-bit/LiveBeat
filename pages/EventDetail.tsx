import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useStore } from '../services/store';
import { Icons, CATEGORY_IMAGES } from '../constants';
import { EventCategory } from '../types';

export const EventDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { events } = useStore();
  const event = events.find(e => e.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!event) return <div className="min-h-screen flex items-center justify-center text-white">Event not found</div>;

  const displayImage = event.imageUrl || CATEGORY_IMAGES[event.category] || CATEGORY_IMAGES[EventCategory.CONCERT];

  return (
    <div className="bg-[#0F0F0F] min-h-screen">
       {/* Hero Banner with Glass effect */}
       <div className="relative h-[400px] md:h-[500px] overflow-hidden">
          <img src={displayImage} className="absolute inset-0 w-full h-full object-cover blur-xl opacity-30 scale-110" alt="Background" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-[#0F0F0F]/80 to-transparent" />
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 h-full flex flex-col md:flex-row items-center md:items-end pb-12 gap-8">
             <div className="w-64 md:w-80 aspect-[2/3] rounded-lg overflow-hidden shadow-2xl border-2 border-white/10 shrink-0 hidden md:block">
                <img src={displayImage} className="w-full h-full object-cover" alt={event.title} />
             </div>
             <div className="flex-grow text-center md:text-left">
                <div className="inline-block bg-brand-red px-3 py-1 rounded text-xs font-bold mb-4">{event.category}</div>
                <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">{event.title}</h1>
                
                <div className="flex flex-col md:flex-row gap-6 text-gray-300 mb-6 items-center md:items-start">
                   <div className="flex items-center gap-2">
                      <Icons.Calendar className="w-5 h-5 text-brand-red" />
                      <span>{new Date(event.date).toDateString()} | {event.time}</span>
                   </div>
                   <div className="flex items-center gap-2">
                      <Icons.MapPin className="w-5 h-5 text-brand-red" />
                      <span>{event.venue}, {event.city}</span>
                   </div>
                   <div className="flex items-center gap-2">
                      <Icons.User className="w-5 h-5 text-brand-red" />
                      <span>{event.artist}</span>
                   </div>
                </div>

                <Link 
                   to={`/booking/${event.id}`} 
                   className={`inline-block px-12 py-4 rounded-lg font-bold text-lg shadow-lg shadow-brand-red/30 transition-transform hover:scale-105 active:scale-95 ${event.status === 'SOLD_OUT' ? 'bg-gray-600 cursor-not-allowed text-gray-300' : 'bg-brand-red text-white hover:bg-red-600'}`}
                   onClick={(e) => event.status === 'SOLD_OUT' && e.preventDefault()}
                >
                   {event.status === 'SOLD_OUT' ? 'Sold Out' : 'Book Tickets'}
                </Link>
             </div>
          </div>
       </div>

       {/* Content Tabs */}
       <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="md:col-span-2 space-y-12">
             <section>
                <h2 className="text-2xl font-bold mb-4 border-b border-gray-800 pb-2">About the Event</h2>
                <p className="text-gray-300 leading-relaxed text-lg">{event.description}</p>
             </section>

             <section>
                <h2 className="text-2xl font-bold mb-4 border-b border-gray-800 pb-2">Artist Lineup</h2>
                <div className="flex items-center gap-4 bg-[#1A1A1A] p-4 rounded-lg border border-gray-800">
                   <div className="w-16 h-16 rounded-full bg-gray-700 overflow-hidden">
                     <img src={`https://ui-avatars.com/api/?name=${event.artist}&background=random`} alt={event.artist} />
                   </div>
                   <div>
                      <h4 className="font-bold text-lg">{event.artist}</h4>
                      <p className="text-sm text-gray-400">Main Act</p>
                   </div>
                </div>
             </section>

             <section>
               <h2 className="text-2xl font-bold mb-4 border-b border-gray-800 pb-2">Terms & Conditions</h2>
               <ul className="list-disc list-inside text-gray-400 space-y-2 text-sm">
                 <li>Age Limit: 18+</li>
                 <li>Tickets once booked cannot be exchanged or refunded.</li>
                 <li>Entry permitted only with a valid ticket and ID proof.</li>
                 <li>Outside food and drinks are not allowed.</li>
               </ul>
             </section>
          </div>

          <div className="space-y-6">
             {/* Text Only Venue Info - Map Removed */}
             <div className="bg-[#1A1A1A] rounded-lg p-6 border border-gray-800 sticky top-24">
                <h3 className="font-bold mb-4 flex items-center gap-2"><Icons.MapPin className="w-4 h-4 text-brand-red"/> Venue Details</h3>
                <p className="text-white font-medium mb-1">{event.venue}</p>
                <p className="text-gray-400 mb-6 text-sm">{event.city}</p>
                <div className="text-xs text-gray-500 border-t border-gray-700 pt-4">
                  <p>Please arrive 30 minutes before the show starts. Parking availability is subject to the venue.</p>
                </div>
             </div>
          </div>
       </div>
    </div>
  );
};