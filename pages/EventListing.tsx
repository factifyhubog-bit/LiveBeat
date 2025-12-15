import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useStore } from '../services/store';
import { Icons, CITIES, CATEGORY_IMAGES } from '../constants';
import { EventCategory, City } from '../types';

export const EventListing: React.FC = () => {
  const { events, selectedCity, setCity } = useStore();
  const [searchParams] = useSearchParams();
  const [filterCategory, setFilterCategory] = useState<string>(searchParams.get('category') || 'All');
  const [priceRange, setPriceRange] = useState<number>(5000);

  const filteredEvents = events.filter(e => {
    const matchCity = e.city === selectedCity;
    const matchCategory = filterCategory === 'All' || e.category === filterCategory;
    const matchPrice = e.priceStart <= priceRange;
    return matchCity && matchCategory && matchPrice;
  });

  return (
    <div className="bg-[#0F0F0F] min-h-screen">
      <div className="bg-[#1A1A1A] py-8 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4">
           <h1 className="text-3xl font-bold mb-2">Events in {selectedCity}</h1>
           <div className="flex gap-2 text-sm text-gray-400">
             <Link to="/" className="hover:text-white">Home</Link> / <span>Events</span>
           </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <aside className="lg:col-span-1 space-y-8 h-fit lg:sticky lg:top-24">
           {/* Date Filter (Mock) */}
           <div className="bg-[#1A1A1A] p-4 rounded-lg border border-gray-800">
              <h3 className="font-semibold mb-4 flex items-center gap-2"><Icons.Calendar className="w-4 h-4 text-brand-red"/> Date</h3>
              <div className="flex flex-wrap gap-2">
                 <button className="px-3 py-1 bg-brand-red text-white text-xs rounded">Today</button>
                 <button className="px-3 py-1 bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs rounded">Tomorrow</button>
                 <button className="px-3 py-1 bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs rounded">This Weekend</button>
              </div>
           </div>

           {/* Categories */}
           <div className="bg-[#1A1A1A] p-4 rounded-lg border border-gray-800">
              <h3 className="font-semibold mb-4">Categories</h3>
              <div className="space-y-2">
                 {['All', ...Object.values(EventCategory)].map(cat => (
                   <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                     <div className={`w-4 h-4 rounded border flex items-center justify-center ${filterCategory === cat ? 'bg-brand-red border-brand-red' : 'border-gray-600 group-hover:border-white'}`}>
                        {filterCategory === cat && <div className="w-2 h-2 bg-white rounded-full" />}
                     </div>
                     <input 
                        type="radio" 
                        name="category" 
                        className="hidden" 
                        checked={filterCategory === cat}
                        onChange={() => setFilterCategory(cat)} 
                     />
                     <span className={`text-sm ${filterCategory === cat ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}>{cat}</span>
                   </label>
                 ))}
              </div>
           </div>

           {/* Price Range */}
           <div className="bg-[#1A1A1A] p-4 rounded-lg border border-gray-800">
              <h3 className="font-semibold mb-4">Price Range</h3>
              <input 
                type="range" 
                min="0" 
                max="10000" 
                step="500" 
                value={priceRange} 
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full accent-brand-red h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between mt-2 text-xs text-gray-400">
                 <span>Free</span>
                 <span>Up to ₹{priceRange}</span>
              </div>
           </div>
        </aside>

        {/* Event Grid */}
        <div className="lg:col-span-3">
          <h2 className="text-xl font-bold mb-6">{filteredEvents.length} Events Found</h2>
          {filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map(event => (
                <Link to={`/event/${event.id}`} key={event.id} className="bg-[#1A1A1A] rounded-lg overflow-hidden border border-gray-800 hover:border-brand-red/50 transition-all group">
                   <div className="aspect-[3/2] overflow-hidden relative">
                      <img src={event.imageUrl || CATEGORY_IMAGES[event.category] || CATEGORY_IMAGES[EventCategory.CONCERT]} alt={event.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute bottom-2 left-2 bg-black/70 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium text-white">
                        {event.category}
                      </div>
                   </div>
                   <div className="p-4">
                      <h3 className="font-bold text-lg mb-1 truncate group-hover:text-brand-red transition-colors">{event.title}</h3>
                      <p className="text-gray-400 text-sm mb-2">{event.venue}</p>
                      <p className="text-xs text-gray-500 mb-4">{new Date(event.date).toLocaleDateString()} | {event.time}</p>
                      <div className="flex justify-between items-center border-t border-gray-800 pt-3">
                         <span className="font-semibold text-white">₹ {event.priceStart}</span>
                         {event.status === 'SOLD_OUT' ? (
                            <span className="text-xs font-bold text-gray-500 uppercase">Sold Out</span>
                         ) : (
                            <span className="text-xs font-bold text-brand-red uppercase">Buy Now</span>
                         )}
                      </div>
                   </div>
                </Link>
              ))}
            </div>
          ) : (
             <div className="bg-[#1A1A1A] p-12 rounded-lg text-center border border-gray-800">
                <Icons.Search className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-300">No events found</h3>
                <p className="text-gray-500 mt-2">Try adjusting your filters or changing the city.</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};