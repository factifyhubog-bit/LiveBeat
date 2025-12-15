import React, { useState } from 'react';
import { useStore } from '../services/store';
import { UserRole, Event, EventCategory, City, EventStatus, OrganizerStatus, TicketType } from '../types';
import { Link, Navigate } from 'react-router-dom';
import { Icons, CITIES, CATEGORY_IMAGES } from '../constants';

// --- Shared Components ---

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
  let colorClass = 'bg-gray-700 text-gray-300';
  if (['APPROVED', 'PUBLISHED', 'VERIFIED', 'CONFIRMED', 'OPEN'].includes(status)) colorClass = 'bg-green-900/50 text-green-400 border border-green-800';
  if (['PENDING', 'PENDING_APPROVAL'].includes(status)) colorClass = 'bg-yellow-900/50 text-yellow-400 border border-yellow-800';
  if (['REJECTED', 'CANCELLED', 'BLOCKED'].includes(status)) colorClass = 'bg-red-900/50 text-red-400 border border-red-800';
  if (['SOLD_OUT'].includes(status)) colorClass = 'bg-orange-900/50 text-orange-400 border border-orange-800';

  return (
    <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${colorClass}`}>
      {status.replace('_', ' ')}
    </span>
  );
};

// --- User Dashboard ---
const UserDashboard: React.FC = () => {
  const { bookings, user } = useStore();
  const myBookings = bookings.filter(b => b.userId === user?.id);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Account</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
         <div className="bg-[#1A1A1A] p-6 rounded-lg h-fit border border-gray-800">
           <div className="text-center mb-6">
             <div className="w-20 h-20 bg-brand-red rounded-full mx-auto flex items-center justify-center text-2xl font-bold mb-3">
               {user?.name.charAt(0)}
             </div>
             <h3 className="font-bold text-lg">{user?.name}</h3>
             <p className="text-gray-400 text-sm">{user?.email}</p>
           </div>
           <nav className="space-y-2">
             <button className="w-full text-left p-2 rounded bg-gray-800 text-white font-medium">My Bookings</button>
             <button className="w-full text-left p-2 rounded text-gray-400 hover:text-white hover:bg-gray-800">Profile Settings</button>
             <button className="w-full text-left p-2 rounded text-gray-400 hover:text-white hover:bg-gray-800">Saved Events</button>
           </nav>
         </div>

         <div className="md:col-span-3">
           <h2 className="text-xl font-bold mb-4">Your Bookings</h2>
           <div className="space-y-4">
             {myBookings.length > 0 ? myBookings.map(booking => (
               <div key={booking.id} className="bg-[#1A1A1A] border border-gray-800 rounded-lg p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                 <div className="flex-grow">
                   <h3 className="text-xl font-bold text-brand-red">{booking.eventTitle}</h3>
                   <p className="text-gray-300 text-sm mt-1">{new Date(booking.eventDate).toDateString()}</p>
                   <div className="flex gap-2 mt-2 text-xs text-gray-500">
                      {booking.tickets.map((t, idx) => (
                        <span key={idx} className="bg-gray-800 px-2 py-1 rounded">{t.count} x {t.type}</span>
                      ))}
                   </div>
                 </div>
                 <div className="flex flex-col items-end gap-2 shrink-0">
                    <div className="bg-white p-2 rounded">
                       <img src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${booking.qrCodeData}`} alt="QR" className="w-20 h-20" />
                    </div>
                    <StatusBadge status={booking.status} />
                 </div>
               </div>
             )) : (
               <div className="text-center py-12 bg-[#1A1A1A] rounded-lg border border-gray-800">
                 <p className="text-gray-500">No bookings yet.</p>
                 <Link to="/" className="text-brand-red mt-2 inline-block font-medium hover:underline">Browse Events</Link>
               </div>
             )}
           </div>
         </div>
      </div>
    </div>
  );
};

// --- Organizer Dashboard ---
const OrganizerDashboard: React.FC = () => {
  const { events, addEvent, user, updateEventStatus } = useStore();
  const myEvents = events.filter(e => e.organizerId === user?.id);
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'EVENTS' | 'CREATE' | 'PAYOUTS'>('OVERVIEW');
  
  // Organizer Stats
  const totalRevenue = myEvents.reduce((acc, e) => acc + (e.revenue || 0), 0);
  const totalTickets = myEvents.reduce((acc, e) => acc + (e.ticketsSold || 0), 0);
  const pendingPayouts = totalRevenue * 0.9; // 10% commission

  // Event Creation State
  const [newEvent, setNewEvent] = useState<Partial<Event>>({
    title: '', artist: '', city: 'Mumbai', venue: '', date: '', time: '', priceStart: 0, category: EventCategory.CONCERT,
    description: '', imageUrl: ''
  });
  const [ticketTypes, setTicketTypes] = useState<TicketType[]>([{ name: 'General', price: 0, available: 100, description: 'Standard Entry' }]);

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    // Use category placeholder if image URL is empty
    const finalImageUrl = newEvent.imageUrl || CATEGORY_IMAGES[newEvent.category as EventCategory] || CATEGORY_IMAGES[EventCategory.CONCERT];

    const eventToAdd: Event = {
      id: `e_${Date.now()}`,
      title: newEvent.title!,
      description: newEvent.description || 'No description',
      artist: newEvent.artist || 'TBA',
      date: newEvent.date!,
      time: newEvent.time || '7:00 PM',
      venue: newEvent.venue || 'TBA',
      city: newEvent.city as City,
      imageUrl: finalImageUrl,
      category: newEvent.category as EventCategory,
      priceStart: ticketTypes.length > 0 ? Math.min(...ticketTypes.map(t => t.price)) : 0,
      ticketTypes: ticketTypes,
      organizerId: user.id,
      status: EventStatus.PENDING_APPROVAL, // Default to pending
      ticketsSold: 0,
      revenue: 0
    };
    addEvent(eventToAdd);
    setActiveTab('EVENTS');
    // Reset form
    setNewEvent({
        title: '', artist: '', city: 'Mumbai', venue: '', date: '', time: '', priceStart: 0, category: EventCategory.CONCERT,
        description: '', imageUrl: ''
    });
    setTicketTypes([{ name: 'General', price: 0, available: 100, description: 'Standard Entry' }]);
    
    alert("Event created successfully! It is now pending admin approval.");
  };

  const addTicketType = () => setTicketTypes([...ticketTypes, { name: '', price: 0, available: 0, description: '' }]);
  const updateTicketType = (index: number, field: keyof TicketType, value: any) => {
      const updated = [...ticketTypes];
      updated[index] = { ...updated[index], [field]: value };
      setTicketTypes(updated);
  };
  const removeTicketType = (index: number) => setTicketTypes(ticketTypes.filter((_, i) => i !== index));

  if (user?.organizerDetails?.status === OrganizerStatus.PENDING) {
      return (
          <div className="max-w-4xl mx-auto px-4 py-12 text-center">
              <div className="bg-yellow-900/20 border border-yellow-800 p-8 rounded-lg">
                  <Icons.Lock className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-yellow-500 mb-2">Account Verification Pending</h2>
                  <p className="text-gray-400">Your organizer profile is currently under review by our admin team. You will be able to create events once verified.</p>
              </div>
          </div>
      );
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-[#151515] border-r border-gray-800 p-6 flex flex-col gap-2">
        <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Organizer Panel</h2>
        <button onClick={() => setActiveTab('OVERVIEW')} className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'OVERVIEW' ? 'bg-brand-red text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
           <Icons.BarChart className="w-4 h-4" /> Overview
        </button>
        <button onClick={() => setActiveTab('EVENTS')} className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'EVENTS' ? 'bg-brand-red text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
           <Icons.Calendar className="w-4 h-4" /> My Events
        </button>
        <button onClick={() => setActiveTab('CREATE')} className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'CREATE' ? 'bg-brand-red text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
           <Icons.Edit className="w-4 h-4" /> Create Event
        </button>
        <button onClick={() => setActiveTab('PAYOUTS')} className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'PAYOUTS' ? 'bg-brand-red text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
           <Icons.Briefcase className="w-4 h-4" /> Settlements
        </button>
      </aside>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-y-auto">
        {activeTab === 'OVERVIEW' && (
           <div className="space-y-8 animate-fade-in">
              <h1 className="text-3xl font-bold">Dashboard Overview</h1>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div className="bg-[#1A1A1A] p-6 rounded-xl border border-gray-800">
                    <p className="text-gray-400 text-sm">Total Sales</p>
                    <p className="text-3xl font-bold mt-2">₹ {totalRevenue.toLocaleString()}</p>
                 </div>
                 <div className="bg-[#1A1A1A] p-6 rounded-xl border border-gray-800">
                    <p className="text-gray-400 text-sm">Tickets Sold</p>
                    <p className="text-3xl font-bold mt-2">{totalTickets}</p>
                 </div>
                 <div className="bg-[#1A1A1A] p-6 rounded-xl border border-gray-800">
                    <p className="text-gray-400 text-sm">Pending Payout</p>
                    <p className="text-3xl font-bold mt-2 text-green-400">₹ {pendingPayouts.toLocaleString()}</p>
                 </div>
              </div>
              <div className="bg-[#1A1A1A] rounded-xl border border-gray-800 p-6">
                 <h3 className="font-bold mb-4">Recent Activity</h3>
                 <div className="text-gray-500 text-sm">No recent bookings in the last hour.</div>
              </div>
           </div>
        )}

        {activeTab === 'EVENTS' && (
           <div className="space-y-6 animate-fade-in">
              <div className="flex justify-between items-center">
                 <h1 className="text-2xl font-bold">My Events</h1>
                 <button onClick={() => setActiveTab('CREATE')} className="bg-brand-red px-4 py-2 rounded text-sm font-bold hover:bg-red-600">New Event</button>
              </div>
              <div className="bg-[#1A1A1A] rounded-xl border border-gray-800 overflow-hidden">
                 <table className="w-full text-left">
                    <thead className="bg-gray-900/50 text-xs text-gray-400 uppercase">
                       <tr>
                          <th className="px-6 py-4">Event</th>
                          <th className="px-6 py-4">Date</th>
                          <th className="px-6 py-4">Status</th>
                          <th className="px-6 py-4">Sales</th>
                          <th className="px-6 py-4 text-right">Actions</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                       {myEvents.map(e => (
                          <tr key={e.id} className="hover:bg-gray-800/30">
                             <td className="px-6 py-4 font-medium">{e.title}</td>
                             <td className="px-6 py-4 text-sm text-gray-400">{new Date(e.date).toLocaleDateString()}</td>
                             <td className="px-6 py-4"><StatusBadge status={e.status} /></td>
                             <td className="px-6 py-4 text-sm">₹ {e.revenue?.toLocaleString() || 0}</td>
                             <td className="px-6 py-4 text-right">
                                {e.status === EventStatus.PUBLISHED && (
                                   <button onClick={() => updateEventStatus(e.id, EventStatus.CANCELLED)} className="text-red-400 hover:text-red-300 text-xs underline">Cancel Event</button>
                                )}
                             </td>
                          </tr>
                       ))}
                       {myEvents.length === 0 && <tr><td colSpan={5} className="px-6 py-8 text-center text-gray-500">No events found. Create one!</td></tr>}
                    </tbody>
                 </table>
              </div>
           </div>
        )}

        {activeTab === 'CREATE' && (
           <div className="max-w-3xl animate-fade-in">
              <h1 className="text-2xl font-bold mb-6">Create New Event</h1>
              <form onSubmit={handleCreateEvent} className="bg-[#1A1A1A] p-8 rounded-xl border border-gray-800 space-y-6">
                 {/* Basic Info */}
                 <div className="grid grid-cols-2 gap-6">
                    <div className="col-span-2">
                       <label className="block text-xs text-gray-500 font-bold mb-1">Event Title</label>
                       <input required type="text" className="w-full bg-[#111] border border-gray-700 rounded p-2 text-white" value={newEvent.title} onChange={e => setNewEvent({...newEvent, title: e.target.value})} />
                    </div>
                    <div>
                       <label className="block text-xs text-gray-500 font-bold mb-1">Date</label>
                       <input required type="datetime-local" className="w-full bg-[#111] border border-gray-700 rounded p-2 text-white" value={newEvent.date} onChange={e => setNewEvent({...newEvent, date: e.target.value})} />
                    </div>
                    <div>
                       <label className="block text-xs text-gray-500 font-bold mb-1">Category</label>
                       <select className="w-full bg-[#111] border border-gray-700 rounded p-2 text-white" value={newEvent.category} onChange={e => setNewEvent({...newEvent, category: e.target.value as EventCategory})}>
                          {Object.values(EventCategory).map(c => <option key={c} value={c}>{c}</option>)}
                       </select>
                    </div>
                    <div>
                       <label className="block text-xs text-gray-500 font-bold mb-1">Venue</label>
                       <input required type="text" className="w-full bg-[#111] border border-gray-700 rounded p-2 text-white" value={newEvent.venue} onChange={e => setNewEvent({...newEvent, venue: e.target.value})} />
                    </div>
                    <div>
                       <label className="block text-xs text-gray-500 font-bold mb-1">City</label>
                       <select className="w-full bg-[#111] border border-gray-700 rounded p-2 text-white" value={newEvent.city} onChange={e => setNewEvent({...newEvent, city: e.target.value as City})}>
                          {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                       </select>
                    </div>
                    <div className="col-span-2">
                       <label className="block text-xs text-gray-500 font-bold mb-1">Poster Image URL (Optional)</label>
                       <input type="text" className="w-full bg-[#111] border border-gray-700 rounded p-2 text-white" placeholder="Leave empty for category default" value={newEvent.imageUrl} onChange={e => setNewEvent({...newEvent, imageUrl: e.target.value})} />
                    </div>
                 </div>

                 {/* Ticket Configuration */}
                 <div className="border-t border-gray-800 pt-6">
                    <h3 className="font-bold mb-4">Ticket Configuration</h3>
                    {ticketTypes.map((ticket, idx) => (
                       <div key={idx} className="flex gap-4 mb-3 items-end">
                          <div className="flex-grow">
                             <label className="block text-[10px] text-gray-500 mb-1">Name</label>
                             <input type="text" className="w-full bg-[#111] border border-gray-700 rounded p-2 text-sm" value={ticket.name} onChange={e => updateTicketType(idx, 'name', e.target.value)} placeholder="e.g. VIP" />
                          </div>
                          <div className="w-24">
                             <label className="block text-[10px] text-gray-500 mb-1">Price (₹)</label>
                             <input type="number" className="w-full bg-[#111] border border-gray-700 rounded p-2 text-sm" value={ticket.price} onChange={e => updateTicketType(idx, 'price', Number(e.target.value))} />
                          </div>
                          <div className="w-24">
                             <label className="block text-[10px] text-gray-500 mb-1">Qty</label>
                             <input type="number" className="w-full bg-[#111] border border-gray-700 rounded p-2 text-sm" value={ticket.available} onChange={e => updateTicketType(idx, 'available', Number(e.target.value))} />
                          </div>
                          <button type="button" onClick={() => removeTicketType(idx)} className="p-2 text-red-500 hover:bg-gray-800 rounded mb-0.5"><Icons.Trash className="w-4 h-4" /></button>
                       </div>
                    ))}
                    <button type="button" onClick={addTicketType} className="text-xs text-brand-red font-bold hover:underline">+ Add Another Ticket Type</button>
                 </div>

                 <div className="flex justify-end gap-4 pt-4 border-t border-gray-800">
                    <button type="button" onClick={() => setActiveTab('OVERVIEW')} className="px-6 py-2 text-gray-400 hover:text-white">Cancel</button>
                    <button type="submit" className="bg-brand-red px-8 py-2 rounded font-bold hover:bg-red-600">Submit for Approval</button>
                 </div>
              </form>
           </div>
        )}

        {activeTab === 'PAYOUTS' && (
            <div className="space-y-6 animate-fade-in">
                <h1 className="text-2xl font-bold">Settlements & Payouts</h1>
                <div className="bg-[#1A1A1A] rounded-xl border border-gray-800 p-6">
                    <h3 className="font-bold mb-4 text-gray-300">Bank Details</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm mb-6">
                        <div>
                            <span className="block text-gray-500 text-xs">Account Holder</span>
                            <span className="font-medium">{user?.organizerDetails?.companyName}</span>
                        </div>
                        <div>
                            <span className="block text-gray-500 text-xs">Bank Name</span>
                            <span className="font-medium">HDFC Bank</span>
                        </div>
                        <div>
                            <span className="block text-gray-500 text-xs">Account Number</span>
                            <span className="font-medium">•••• •••• 1234</span>
                        </div>
                        <div>
                            <span className="block text-gray-500 text-xs">Status</span>
                            <StatusBadge status={user?.organizerDetails?.status || 'PENDING'} />
                        </div>
                    </div>
                </div>

                <div className="bg-[#1A1A1A] rounded-xl border border-gray-800 overflow-hidden">
                    <div className="p-4 border-b border-gray-800 font-bold">Payout History</div>
                    <table className="w-full text-left text-sm">
                        <thead className="text-gray-500 bg-gray-900/30">
                            <tr>
                                <th className="px-6 py-3">Date</th>
                                <th className="px-6 py-3">Reference ID</th>
                                <th className="px-6 py-3">Amount</th>
                                <th className="px-6 py-3">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800">
                            <tr>
                                <td className="px-6 py-4">Oct 15, 2023</td>
                                <td className="px-6 py-4 text-gray-400">TXN_882910</td>
                                <td className="px-6 py-4">₹ 45,000</td>
                                <td className="px-6 py-4"><span className="text-green-500">Processed</span></td>
                            </tr>
                             <tr>
                                <td className="px-6 py-4">Sep 15, 2023</td>
                                <td className="px-6 py-4 text-gray-400">TXN_112002</td>
                                <td className="px-6 py-4">₹ 1,20,000</td>
                                <td className="px-6 py-4"><span className="text-green-500">Processed</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        )}
      </div>
    </div>
   );
};

// --- Admin Dashboard ---
const AdminDashboard: React.FC = () => {
  const { users, events, refunds, toggleUserBlock, updateOrganizerStatus, updateEventStatus, processRefund } = useStore();
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'USERS' | 'ORGANIZERS' | 'EVENTS' | 'REFUNDS'>('OVERVIEW');

  const pendingOrganizers = users.filter(u => u.role === UserRole.ORGANIZER && u.organizerDetails?.status === OrganizerStatus.PENDING);
  const pendingEvents = events.filter(e => e.status === EventStatus.PENDING_APPROVAL);
  const pendingRefunds = refunds.filter(r => r.status === 'PENDING');

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
       {/* Sidebar */}
       <aside className="w-full md:w-64 bg-[#151515] border-r border-gray-800 p-6 flex flex-col gap-2">
        <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Admin Panel</h2>
        <button onClick={() => setActiveTab('OVERVIEW')} className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'OVERVIEW' ? 'bg-brand-red text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
           <Icons.BarChart className="w-4 h-4" /> Overview
        </button>
        <button onClick={() => setActiveTab('USERS')} className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'USERS' ? 'bg-brand-red text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
           <Icons.User className="w-4 h-4" /> Users
        </button>
        <button onClick={() => setActiveTab('ORGANIZERS')} className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'ORGANIZERS' ? 'bg-brand-red text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
           <Icons.Briefcase className="w-4 h-4" /> Organizers {pendingOrganizers.length > 0 && <span className="bg-red-500 text-white text-[10px] px-1.5 rounded-full">{pendingOrganizers.length}</span>}
        </button>
        <button onClick={() => setActiveTab('EVENTS')} className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'EVENTS' ? 'bg-brand-red text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
           <Icons.Calendar className="w-4 h-4" /> Events {pendingEvents.length > 0 && <span className="bg-red-500 text-white text-[10px] px-1.5 rounded-full">{pendingEvents.length}</span>}
        </button>
         <button onClick={() => setActiveTab('REFUNDS')} className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'REFUNDS' ? 'bg-brand-red text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
           <Icons.Ticket className="w-4 h-4" /> Refunds {pendingRefunds.length > 0 && <span className="bg-red-500 text-white text-[10px] px-1.5 rounded-full">{pendingRefunds.length}</span>}
        </button>
      </aside>

      <div className="flex-1 p-8 overflow-y-auto">
         {activeTab === 'OVERVIEW' && (
             <div className="space-y-8 animate-fade-in">
                 <h1 className="text-3xl font-bold">System Overview</h1>
                 <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                     <div className="bg-[#1A1A1A] p-6 rounded-xl border border-gray-800">
                         <p className="text-gray-400 text-sm">Total Users</p>
                         <p className="text-3xl font-bold mt-2">{users.length}</p>
                     </div>
                     <div className="bg-[#1A1A1A] p-6 rounded-xl border border-gray-800">
                         <p className="text-gray-400 text-sm">Total Events</p>
                         <p className="text-3xl font-bold mt-2">{events.length}</p>
                     </div>
                     <div className="bg-[#1A1A1A] p-6 rounded-xl border border-gray-800">
                         <p className="text-gray-400 text-sm">Pending Approvals</p>
                         <p className="text-3xl font-bold mt-2 text-yellow-500">{pendingEvents.length + pendingOrganizers.length}</p>
                     </div>
                     <div className="bg-[#1A1A1A] p-6 rounded-xl border border-gray-800">
                         <p className="text-gray-400 text-sm">Revenue (Platform)</p>
                         <p className="text-3xl font-bold mt-2 text-green-500">₹ {(events.reduce((acc, e) => acc + (e.revenue || 0), 0) * 0.1).toLocaleString()}</p>
                     </div>
                 </div>
             </div>
         )}

         {activeTab === 'USERS' && (
             <div className="space-y-6 animate-fade-in">
                 <h1 className="text-2xl font-bold">User Management</h1>
                 <div className="bg-[#1A1A1A] rounded-xl border border-gray-800 overflow-hidden">
                     <table className="w-full text-left text-sm">
                         <thead className="bg-gray-900/50 text-gray-400 uppercase">
                             <tr>
                                 <th className="px-6 py-4">Name</th>
                                 <th className="px-6 py-4">Email</th>
                                 <th className="px-6 py-4">Role</th>
                                 <th className="px-6 py-4">Status</th>
                                 <th className="px-6 py-4 text-right">Action</th>
                             </tr>
                         </thead>
                         <tbody className="divide-y divide-gray-800">
                             {users.map(u => (
                                 <tr key={u.id} className="hover:bg-gray-800/30">
                                     <td className="px-6 py-4 font-medium">{u.name}</td>
                                     <td className="px-6 py-4 text-gray-400">{u.email}</td>
                                     <td className="px-6 py-4"><span className="bg-gray-800 px-2 py-1 rounded text-xs">{u.role}</span></td>
                                     <td className="px-6 py-4">
                                         {u.isBlocked ? <span className="text-red-500 font-bold">Blocked</span> : <span className="text-green-500">Active</span>}
                                     </td>
                                     <td className="px-6 py-4 text-right">
                                         {u.role !== UserRole.ADMIN && (
                                             <button onClick={() => toggleUserBlock(u.id)} className={`text-xs font-bold px-3 py-1 rounded ${u.isBlocked ? 'bg-green-900/30 text-green-400 border border-green-900' : 'bg-red-900/30 text-red-400 border border-red-900'}`}>
                                                 {u.isBlocked ? 'Unblock' : 'Block'}
                                             </button>
                                         )}
                                     </td>
                                 </tr>
                             ))}
                         </tbody>
                     </table>
                 </div>
             </div>
         )}

         {activeTab === 'ORGANIZERS' && (
             <div className="space-y-6 animate-fade-in">
                 <h1 className="text-2xl font-bold">Organizer Requests</h1>
                 <div className="space-y-4">
                     {pendingOrganizers.length > 0 ? pendingOrganizers.map(u => (
                         <div key={u.id} className="bg-[#1A1A1A] border border-gray-800 rounded-lg p-6 flex justify-between items-center">
                             <div>
                                 <h3 className="font-bold text-lg">{u.organizerDetails?.companyName}</h3>
                                 <p className="text-gray-400 text-sm">Contact: {u.name} ({u.email})</p>
                                 <p className="text-gray-500 text-xs mt-1">GST: {u.organizerDetails?.gst || 'N/A'}</p>
                             </div>
                             <div className="flex gap-2">
                                 <button onClick={() => updateOrganizerStatus(u.id, OrganizerStatus.VERIFIED)} className="bg-green-600 text-white px-4 py-2 rounded text-sm font-bold hover:bg-green-700">Approve</button>
                                 <button onClick={() => updateOrganizerStatus(u.id, OrganizerStatus.REJECTED)} className="bg-red-600 text-white px-4 py-2 rounded text-sm font-bold hover:bg-red-700">Reject</button>
                             </div>
                         </div>
                     )) : (
                         <div className="text-gray-500 text-center py-8">No pending organizer requests.</div>
                     )}
                 </div>
             </div>
         )}

         {activeTab === 'EVENTS' && (
             <div className="space-y-6 animate-fade-in">
                 <h1 className="text-2xl font-bold">Event Approvals</h1>
                 <div className="space-y-4">
                     {pendingEvents.length > 0 ? pendingEvents.map(e => (
                         <div key={e.id} className="bg-[#1A1A1A] border border-gray-800 rounded-lg p-6 flex justify-between items-center">
                             <div className="flex gap-4">
                                 <img src={e.imageUrl || CATEGORY_IMAGES[e.category] || CATEGORY_IMAGES[EventCategory.CONCERT]} className="w-16 h-16 object-cover rounded" alt={e.title}/>
                                 <div>
                                     <h3 className="font-bold text-lg">{e.title}</h3>
                                     <p className="text-gray-400 text-sm">{e.category} • {e.city}</p>
                                     <p className="text-gray-500 text-xs mt-1">By: {users.find(u => u.id === e.organizerId)?.name || 'Unknown'}</p>
                                 </div>
                             </div>
                             <div className="flex gap-2">
                                 <button onClick={() => updateEventStatus(e.id, EventStatus.PUBLISHED)} className="bg-green-600 text-white px-4 py-2 rounded text-sm font-bold hover:bg-green-700">Publish</button>
                                 <button onClick={() => updateEventStatus(e.id, EventStatus.REJECTED)} className="bg-red-600 text-white px-4 py-2 rounded text-sm font-bold hover:bg-red-700">Reject</button>
                             </div>
                         </div>
                     )) : (
                         <div className="text-gray-500 text-center py-8">No pending event approvals.</div>
                     )}
                 </div>
             </div>
         )}

         {activeTab === 'REFUNDS' && (
            <div className="space-y-6 animate-fade-in">
                 <h1 className="text-2xl font-bold">Refund Requests</h1>
                  <div className="space-y-4">
                     {pendingRefunds.length > 0 ? pendingRefunds.map(r => (
                         <div key={r.id} className="bg-[#1A1A1A] border border-gray-800 rounded-lg p-6 flex justify-between items-center">
                             <div>
                                 <h3 className="font-bold text-lg">Booking ID: {r.bookingId}</h3>
                                 <p className="text-gray-400 text-sm">Reason: {r.reason}</p>
                                 <p className="text-brand-red font-bold mt-1">Amount: ₹ {r.amount}</p>
                             </div>
                             <div className="flex gap-2">
                                 <button onClick={() => processRefund(r.id, 'APPROVED')} className="bg-green-600 text-white px-4 py-2 rounded text-sm font-bold hover:bg-green-700">Approve</button>
                                 <button onClick={() => processRefund(r.id, 'REJECTED')} className="bg-red-600 text-white px-4 py-2 rounded text-sm font-bold hover:bg-red-700">Reject</button>
                             </div>
                         </div>
                     )) : (
                         <div className="text-gray-500 text-center py-8">No pending refund requests.</div>
                     )}
                 </div>
            </div>
         )}
      </div>
    </div>
  );
};

export const DashboardSwitcher: React.FC = () => {
  const { user } = useStore();
  
  if (!user) return <Navigate to="/login" />;
  
  if (user.role === UserRole.ORGANIZER) return <OrganizerDashboard />;
  if (user.role === UserRole.ADMIN) return <AdminDashboard />;
  return <UserDashboard />;
};