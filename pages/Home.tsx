import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../services/store';
import { Icons, CATEGORY_IMAGES } from '../constants';
import { Event, EventCategory, EventStatus } from '../types';

const EventCard: React.FC<{ event: Event }> = ({ event }) => (
  <Link to={`/event/${event.id}`} className="block group">
    <div className="relative rounded-lg overflow-hidden aspect-[2/3] mb-3">
      <img 
        src={event.imageUrl || CATEGORY_IMAGES[event.category] || CATEGORY_IMAGES[EventCategory.CONCERT]} 
        alt={event.title} 
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
      />
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-3 pt-12">
        <p className="text-white font-bold text-lg leading-tight line-clamp-2">{event.title}</p>
        <p className="text-gray-300 text-xs mt-1">{event.category} • {event.city}</p>
      </div>
      {event.status !== EventStatus.PUBLISHED && (
        <div className="absolute top-2 right-2 bg-brand-red text-white text-[10px] font-bold px-2 py-1 rounded">
          {event.status.replace('_', ' ')}
        </div>
      )}
    </div>
    <div className="flex justify-between items-center">
       <span className="text-sm font-medium text-gray-300">₹ {event.priceStart} onwards</span>
       <button className="text-xs bg-gray-800 hover:bg-brand-red text-white px-3 py-1 rounded transition-colors">Book</button>
    </div>
  </Link>
);

export const Home: React.FC = () => {
  const { events, selectedCity } = useStore();
  
  const cityEvents = events.filter(e => e.city === selectedCity);
  const recommendedEvents = events.filter(e => e.category === EventCategory.CONCERT || e.isSponsored).slice(0, 4);

  // Simplified categories list based on the new Enum
  const categories = [
    { label: 'Concerts', value: EventCategory.CONCERT },
    { label: 'Comedy', value: EventCategory.COMEDY },
    { label: 'Festivals', value: EventCategory.FESTIVAL },
    { label: 'DJ Night', value: EventCategory.DJ },
    { label: 'Live Events', value: EventCategory.LIVE_EVENT },
    { label: 'Sports', value: EventCategory.SPORTS },
  ];

  return (
    <div className="space-y-12 pb-12">
      {/* Hero Slider */}
      <section className="relative h-[400px] w-full bg-gray-900 overflow-hidden">
         {/* Hero Image */}
         <div className="absolute inset-0">
           <img src="https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&q=80&w=1600" alt="Hero" className="w-full h-full object-cover opacity-60" />
           <div className="absolute inset-0 bg-gradient-to-r from-[#0F0F0F] via-transparent to-transparent" />
         </div>
         <div className="relative max-w-7xl mx-auto px-4 h-full flex items-center">
            <div className="max-w-2xl">
              <h1 className="text-5xl font-extrabold text-white mb-4 leading-tight">
                Music that Moves You.<br />
                <span className="text-brand-red">Live in {selectedCity}.</span>
              </h1>
              <p className="text-gray-300 text-lg mb-8">Get tickets to the hottest concerts and festivals happening this weekend.</p>
              <Link to="/events" className="bg-brand-red text-white px-8 py-3 rounded font-semibold hover:bg-red-600 transition-all shadow-lg shadow-red-900/50">
                Explore Events
              </Link>
            </div>
         </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4">
        <h2 className="text-xl font-bold mb-6 text-white">Browse by Category</h2>
        <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
          {categories.map(cat => (
            <Link to={`/events?category=${cat.value}`} key={cat.value} className="flex-shrink-0 w-32 h-32 bg-gray-800 rounded-xl flex flex-col items-center justify-center gap-3 hover:bg-gray-700 hover:scale-105 transition-all border border-gray-700 group cursor-pointer">
              <Icons.Sparkles className="w-8 h-8 text-brand-red group-hover:text-white transition-colors" />
              <span className="font-medium text-sm text-gray-300 group-hover:text-white text-center px-2">{cat.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Recommended */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-2xl font-bold text-white">Recommended for You</h2>
          <Link to="/events" className="text-brand-red text-sm font-medium hover:underline flex items-center">
            See All <Icons.ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {recommendedEvents.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      {/* Popular in City */}
      <section className="bg-[#151515] py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-6">
            <h2 className="text-2xl font-bold text-white">Popular in {selectedCity}</h2>
             <Link to="/events" className="text-brand-red text-sm font-medium hover:underline flex items-center">
              View All <Icons.ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          {cityEvents.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {cityEvents.map(event => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
             <div className="text-center py-10 text-gray-500">
               <p>No events listed in {selectedCity} yet.</p>
               <button className="mt-4 text-brand-red hover:underline">View all cities</button>
             </div>
          )}
        </div>
      </section>
      
      {/* Banner */}
      <section className="max-w-7xl mx-auto px-4">
         <div className="rounded-2xl bg-gradient-to-r from-purple-900 to-indigo-900 p-8 flex flex-col md:flex-row items-center justify-between relative overflow-hidden">
            <div className="relative z-10 max-w-xl">
               <h3 className="text-3xl font-bold mb-2">List your own event</h3>
               <p className="text-indigo-200 mb-6">Got a show, event, activity or a great experience? Partner with us & get listed on LiveBeat.</p>
               <Link to="/organizer" className="bg-white text-indigo-900 px-6 py-2 rounded font-semibold hover:bg-gray-100 transition-colors">Contact us today</Link>
            </div>
            {/* Abstract shapes */}
            <div className="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
         </div>
      </section>
    </div>
  );
};