import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useStore } from '../services/store';
import { CITIES, Icons } from '../constants';
import { City, UserRole } from '../types';
import { recommendEvents } from '../services/geminiService';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, selectedCity, setCity, logout, events } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [aiResults, setAiResults] = useState<string[]>([]);
  const [isAiSearching, setIsAiSearching] = useState(false);
  const navigate = useNavigate();

  const handleAiSearch = async () => {
    if (!searchQuery.trim()) return;
    setIsAiSearching(true);
    const results = await recommendEvents(searchQuery, events);
    setAiResults(results);
    setIsAiSearching(false);
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-white font-sans flex flex-col">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-[#1A1A1A] border-b border-gray-800 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Logo */}
            <div className="flex items-center gap-6">
              <Link to="/" className="text-2xl font-bold tracking-tight">
                <span className="text-white">Live</span><span className="text-brand-red">Beat</span>
              </Link>
              
              {/* Search Bar - Desktop */}
              <div className="hidden md:flex items-center bg-[#2A2A2A] rounded-md px-3 py-1.5 w-80 border border-transparent focus-within:border-brand-red transition-all">
                <Icons.Search className="w-4 h-4 text-gray-400 mr-2" />
                <input 
                  type="text" 
                  placeholder="Search for events, artists, venues..." 
                  className="bg-transparent border-none outline-none text-sm text-white placeholder-gray-400 w-full"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAiSearch()}
                />
                <button 
                  onClick={handleAiSearch}
                  className="ml-2 text-xs bg-brand-red/20 text-brand-red px-2 py-0.5 rounded hover:bg-brand-red hover:text-white transition-colors flex items-center gap-1"
                >
                  <Icons.Sparkles className="w-3 h-3" />
                  AI
                </button>
              </div>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-4">
              {/* City Selector */}
              <div className="relative group hidden sm:block">
                <button className="flex items-center text-sm font-medium text-gray-300 hover:text-white">
                  {selectedCity} <Icons.ChevronRight className="w-4 h-4 rotate-90 ml-1" />
                </button>
                <div className="absolute right-0 mt-2 w-40 bg-gray-800 rounded-md shadow-xl py-1 hidden group-hover:block border border-gray-700">
                  {CITIES.map(city => (
                    <button 
                      key={city}
                      onClick={() => setCity(city as City)}
                      className={`block w-full text-left px-4 py-2 text-sm ${selectedCity === city ? 'text-brand-red bg-gray-700' : 'text-gray-300 hover:bg-gray-700'}`}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              </div>

              {/* Login/Profile */}
              {user ? (
                <div className="flex items-center gap-4">
                  <div className="text-sm text-right hidden md:block">
                    <div className="font-medium">{user.name}</div>
                    <Link to={user.role === UserRole.ORGANIZER ? "/organizer" : user.role === UserRole.ADMIN ? "/admin" : "/profile"} className="text-xs text-brand-red hover:underline">
                      Dashboard
                    </Link>
                  </div>
                  <button onClick={logout} className="text-sm text-gray-400 hover:text-white">Logout</button>
                </div>
              ) : (
                <button 
                  onClick={() => navigate('/login')}
                  className="bg-brand-red hover:bg-red-600 text-white px-5 py-1.5 rounded text-sm font-medium transition-colors"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
        </div>
        
        {/* AI Search Results Dropdown */}
        {(aiResults.length > 0 || isAiSearching) && (
           <div className="absolute left-1/2 -translate-x-1/2 top-16 w-full max-w-2xl bg-[#1A1A1A] border border-gray-700 rounded-b-lg shadow-2xl p-4 z-50">
             {isAiSearching ? (
               <div className="flex items-center justify-center gap-2 text-brand-red py-4">
                 <Icons.Sparkles className="animate-spin w-5 h-5" /> Searching with Gemini...
               </div>
             ) : (
               <div>
                 <div className="flex justify-between items-center mb-2">
                   <h3 className="text-sm font-semibold text-gray-400">AI Recommendations</h3>
                   <button onClick={() => setAiResults([])} className="text-xs text-gray-500 hover:text-white">Close</button>
                 </div>
                 <div className="space-y-2">
                    {events.filter(e => aiResults.includes(e.id)).map(e => (
                      <Link to={`/event/${e.id}`} key={e.id} onClick={() => setAiResults([])} className="flex gap-3 p-2 hover:bg-gray-800 rounded cursor-pointer group">
                        <img src={e.imageUrl} alt={e.title} className="w-12 h-12 object-cover rounded" />
                        <div>
                          <p className="font-medium group-hover:text-brand-red transition-colors">{e.title}</p>
                          <p className="text-xs text-gray-400">{e.date.split('T')[0]} • {e.city}</p>
                        </div>
                      </Link>
                    ))}
                    {aiResults.length === 0 && !isAiSearching && <p className="text-sm text-gray-500">No AI matches found.</p>}
                 </div>
               </div>
             )}
           </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#111111] border-t border-gray-800 pt-12 pb-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-1">
              <Link to="/" className="text-2xl font-bold tracking-tight mb-4 block">
                <span className="text-white">Live</span><span className="text-brand-red">Beat</span>
              </Link>
              <p className="text-gray-500 text-sm">
                India's biggest entertainment platform. Book tickets for concerts, sports, comedy, and more.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-white">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-white">Help</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">Terms of Use</a></li>
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Sitemap</a></li>
              </ul>
            </div>
             <div>
              <h4 className="font-semibold mb-4 text-white">Experience App</h4>
               <div className="flex gap-2">
                 <button className="bg-gray-800 px-3 py-2 rounded text-xs hover:bg-gray-700">App Store</button>
                 <button className="bg-gray-800 px-3 py-2 rounded text-xs hover:bg-gray-700">Google Play</button>
               </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-xs text-gray-600">© 2024 LiveBeat Entertainment Pvt. Ltd. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
               {/* Social Icons would go here */}
               <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center text-gray-400">fb</div>
               <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center text-gray-400">in</div>
               <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center text-gray-400">tw</div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};