import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../services/store';
import { Icons } from '../constants';
import { UserRole, Booking } from '../types';

export const BookingFlow: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { events, bookTicket, user, login } = useStore();
  const event = events.find(e => e.id === id);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedTicketType, setSelectedTicketType] = useState<string | null>(null);
  const [ticketCount, setTicketCount] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  if (!event) return <div>Event not found</div>;

  const currentType = event.ticketTypes.find(t => t.name === selectedTicketType);
  const totalPrice = currentType ? currentType.price * ticketCount : 0;

  const handleSeatClick = (seatIndex: number) => {
    // Basic seat selection logic
    if (selectedSeats.includes(seatIndex)) {
      setSelectedSeats(prev => prev.filter(s => s !== seatIndex));
      setTicketCount(prev => Math.max(1, prev - 1));
    } else {
      if (selectedSeats.length < 10) {
         setSelectedSeats(prev => [...prev, seatIndex]);
         setTicketCount(prev => prev + 1);
      }
    }
  };
  
  const handleTicketCountChange = (newCount: number) => {
    setTicketCount(newCount);
    if (selectedSeats.length > newCount) {
       setSelectedSeats(selectedSeats.slice(0, newCount));
    }
  };

  const handleNext = () => {
    if (step === 1 && selectedTicketType) setStep(2);
    else if (step === 2) {
       if(!user) {
         const shouldLogin = window.confirm("You need to login to complete booking. Login as User?");
         if(shouldLogin) login({ role: UserRole.USER });
         else return;
       }
       setStep(3);
    }
  };

  const handlePayment = async () => {
    if (!currentType) return;
    setIsProcessing(true);
    const booking = await bookTicket(event.id, [{ type: currentType.name, price: currentType.price, count: ticketCount }]);
    
    setTimeout(() => {
        setIsProcessing(false);
        if (booking) {
          setConfirmedBooking(booking);
          setStep(4);
        } else {
          alert("Booking Failed.");
        }
    }, 2000);
  };

  // Mock Seat Layout
  const SeatGrid = () => (
    <div className="flex flex-col items-center my-8">
        <div className="grid grid-cols-10 gap-2 mb-4">
          {Array.from({ length: 60 }).map((_, i) => {
            const isTaken = i % 14 === 0 || i === 42 || i === 7;
            const isSelected = selectedSeats.includes(i);
            
            return (
                <button 
                  key={i} 
                  onClick={() => !isTaken && handleSeatClick(i)}
                  disabled={isTaken}
                  className={`w-6 h-6 md:w-8 md:h-8 rounded-t-lg text-[8px] flex items-center justify-center transition-all
                    ${isTaken ? 'bg-gray-700 cursor-not-allowed opacity-50' : isSelected ? 'bg-green-500 scale-110 shadow-lg shadow-green-500/50' : 'bg-gray-500 hover:bg-green-400'}
                  `}
                  title={isTaken ? 'Sold' : `Seat ${i+1}`}
                >
                </button>
            )
          })}
        </div>
        <div className="w-64 h-2 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-full mb-2"></div>
        <div className="text-xs text-gray-500 uppercase tracking-widest">Stage</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-white pt-8 pb-32">
       <div className="max-w-4xl mx-auto px-4">
         {/* Steps Indicator */}
         <div className="flex justify-between items-center mb-8 text-sm text-gray-500 border-b border-gray-800 pb-4">
            <div className={`flex items-center gap-2 ${step >= 1 ? "text-brand-red font-bold" : ""}`}>
               <div className={`w-6 h-6 rounded-full flex items-center justify-center border ${step >= 1 ? 'border-brand-red bg-brand-red text-white' : 'border-gray-600'}`}>1</div>
               <span>Tickets</span>
            </div>
            <div className={`w-12 h-px bg-gray-800`}></div>
            <div className={`flex items-center gap-2 ${step >= 2 ? "text-brand-red font-bold" : ""}`}>
               <div className={`w-6 h-6 rounded-full flex items-center justify-center border ${step >= 2 ? 'border-brand-red bg-brand-red text-white' : 'border-gray-600'}`}>2</div>
               <span>Review</span>
            </div>
            <div className={`w-12 h-px bg-gray-800`}></div>
            <div className={`flex items-center gap-2 ${step >= 3 ? "text-brand-red font-bold" : ""}`}>
               <div className={`w-6 h-6 rounded-full flex items-center justify-center border ${step >= 3 ? 'border-brand-red bg-brand-red text-white' : 'border-gray-600'}`}>3</div>
               <span>Payment</span>
            </div>
             <div className={`w-12 h-px bg-gray-800`}></div>
             <div className={`flex items-center gap-2 ${step >= 4 ? "text-green-500 font-bold" : ""}`}>
                 <div className={`w-6 h-6 rounded-full flex items-center justify-center border ${step >= 4 ? 'border-green-500 bg-green-500 text-white' : 'border-gray-600'}`}>
                     {step === 4 ? <Icons.Check className="w-4 h-4" /> : '4'}
                 </div>
                 <span>Confirmed</span>
             </div>
         </div>

         {/* Step 1: Selection */}
         {step === 1 && (
           <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
             <div className="space-y-6">
                 <h2 className="text-2xl font-bold">Select Category</h2>
                 <div className="space-y-3">
                    {event.ticketTypes.map(type => (
                      <div 
                        key={type.name}
                        onClick={() => { setSelectedTicketType(type.name); setTicketCount(1); setSelectedSeats([]); }}
                        className={`p-4 rounded-lg border cursor-pointer flex justify-between items-center transition-all ${selectedTicketType === type.name ? 'border-brand-red bg-brand-red/10 ring-1 ring-brand-red' : 'border-gray-700 bg-[#1A1A1A] hover:bg-gray-800'}`}
                      >
                        <div>
                          <h3 className="font-bold text-white">{type.name}</h3>
                          <p className="text-gray-400 text-xs mt-1">{type.description}</p>
                        </div>
                        <div className="text-right">
                           <p className="font-bold text-lg text-white">₹ {type.price}</p>
                           <p className={`text-[10px] uppercase font-bold ${type.available < 20 ? 'text-red-400' : 'text-green-400'}`}>{type.available > 0 ? 'Available' : 'Sold Out'}</p>
                        </div>
                      </div>
                    ))}
                 </div>
             </div>

             <div className={`transition-opacity duration-300 ${selectedTicketType ? 'opacity-100' : 'opacity-30 pointer-events-none'}`}>
                 <h2 className="text-2xl font-bold mb-6">Select Seats</h2>
                 <div className="bg-[#1A1A1A] p-6 rounded-lg border border-gray-800 text-center">
                    <div className="flex justify-center items-center gap-6 mb-8">
                      <button onClick={() => handleTicketCountChange(Math.max(1, ticketCount - 1))} className="w-10 h-10 rounded-full bg-gray-700 text-xl font-bold hover:bg-gray-600 transition-colors">-</button>
                      <div>
                         <span className="text-4xl font-bold block">{ticketCount}</span>
                         <span className="text-xs text-gray-500">Tickets</span>
                      </div>
                      <button onClick={() => handleTicketCountChange(Math.min(10, ticketCount + 1))} className="w-10 h-10 rounded-full bg-gray-700 text-xl font-bold hover:bg-gray-600 transition-colors">+</button>
                    </div>
                    
                    <div className="border-t border-gray-700 pt-6">
                        <p className="text-gray-400 text-xs mb-2">Tap seats to select (Optional)</p>
                        <SeatGrid />
                        <div className="flex justify-center gap-4 text-[10px] text-gray-400">
                           <div className="flex items-center gap-1"><div className="w-3 h-3 bg-gray-500 rounded-sm"></div> Available</div>
                           <div className="flex items-center gap-1"><div className="w-3 h-3 bg-green-500 rounded-sm"></div> Selected</div>
                           <div className="flex items-center gap-1"><div className="w-3 h-3 bg-gray-700 rounded-sm"></div> Sold</div>
                        </div>
                    </div>
                 </div>
             </div>
           </div>
         )}

         {/* Step 2: Review */}
         {step === 2 && currentType && (
           <div className="max-w-2xl mx-auto">
              <div className="bg-[#1A1A1A] rounded-xl border border-gray-800 overflow-hidden mb-6">
                 <div className="p-6 border-b border-gray-800 flex gap-4">
                    <img src={event.imageUrl} className="w-20 h-28 object-cover rounded" alt={event.title} />
                    <div>
                       <h2 className="font-bold text-xl mb-1">{event.title}</h2>
                       <p className="text-gray-400 text-sm mb-2">{new Date(event.date).toDateString()} | {event.time}</p>
                       <p className="text-xs text-gray-500 flex items-center gap-1"><Icons.MapPin className="w-3 h-3"/> {event.venue}, {event.city}</p>
                    </div>
                 </div>
                 <div className="p-6 space-y-3">
                    <div className="flex justify-between items-center">
                       <span className="text-gray-400">{currentType.name} Ticket x {ticketCount}</span>
                       <span className="font-medium">₹ {totalPrice}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                       <span className="text-gray-500">Booking Fee</span>
                       <span className="text-gray-500">₹ 50.00</span>
                    </div>
                    <div className="border-t border-gray-800 pt-3 mt-3 flex justify-between items-center text-xl font-bold text-white">
                       <span>Total Payable</span>
                       <span>₹ {totalPrice + 50}</span>
                    </div>
                 </div>
              </div>

              <div className="bg-yellow-900/20 border border-yellow-900/50 p-4 rounded-lg flex gap-3 items-start">
                 <Icons.Ticket className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                 <div>
                    <h4 className="text-sm font-bold text-yellow-500 mb-1">Cancellation Policy</h4>
                    <p className="text-xs text-yellow-200/70">Tickets once booked cannot be cancelled or refunded. However, in case of event cancellation, full refund will be initiated within 7 working days.</p>
                 </div>
              </div>
           </div>
         )}

         {/* Step 3: Payment */}
         {step === 3 && (
           <div className="max-w-md mx-auto text-center space-y-8 animate-fade-in">
              <h2 className="text-2xl font-bold">Secure Payment Gateway</h2>
              
              <div className="bg-blue-900/20 border border-blue-900/50 p-4 rounded-lg text-left">
                  <p className="text-blue-200 text-sm flex gap-3">
                      <Icons.Check className="w-5 h-5 text-blue-400 shrink-0" />
                      After successful payment, your booking will be confirmed and the ticket will be sent to your registered mobile number and email.
                  </p>
              </div>

              <div className="bg-[#1A1A1A] p-8 rounded-xl border border-gray-800 space-y-4">
                 <div className="text-left mb-6">
                    <p className="text-sm text-gray-500 mb-1">Total Amount</p>
                    <p className="text-3xl font-bold">₹ {totalPrice + 50}</p>
                 </div>
                 
                 <button onClick={handlePayment} disabled={isProcessing} className="w-full bg-[#222] border border-gray-700 text-white py-4 rounded-lg font-medium hover:bg-gray-800 hover:border-gray-600 transition-all flex items-center justify-between px-4 group">
                    <span className="flex items-center gap-3"><span className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-[10px] font-bold">UPI</span> Pay via UPI</span>
                    {isProcessing ? <Icons.Sparkles className="animate-spin text-gray-400" /> : <Icons.ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-white" />}
                 </button>
                 
                 <button onClick={handlePayment} disabled={isProcessing} className="w-full bg-[#222] border border-gray-700 text-white py-4 rounded-lg font-medium hover:bg-gray-800 hover:border-gray-600 transition-all flex items-center justify-between px-4 group">
                    <span className="flex items-center gap-3"><span className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-[10px] font-bold">C</span> Credit / Debit Card</span>
                    {isProcessing ? <Icons.Sparkles className="animate-spin text-gray-400" /> : <Icons.ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-white" />}
                 </button>

                 <div className="flex items-center justify-center gap-2 text-[10px] text-gray-500 mt-4">
                    <Icons.Lock className="w-3 h-3" /> 100% Secure Transaction
                 </div>
              </div>
           </div>
         )}
         
         {/* Step 4: Booking Confirmed */}
         {step === 4 && confirmedBooking && (
             <div className="max-w-xl mx-auto animate-fade-in">
                 <div className="bg-[#1A1A1A] rounded-xl border border-gray-800 overflow-hidden relative">
                     {/* Success Header */}
                     <div className="bg-green-600 p-6 text-center">
                         <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                             <Icons.Check className="w-8 h-8 text-green-600 stroke-[3]" />
                         </div>
                         <h2 className="text-2xl font-bold text-white">Booking Confirmed!</h2>
                         <p className="text-green-100 text-sm mt-1">Booking ID: <span className="font-mono">{confirmedBooking.id}</span></p>
                     </div>

                     {/* Ticket Details */}
                     <div className="p-8 space-y-6">
                         <div className="text-center border-b border-gray-800 pb-6">
                             <h3 className="text-xl font-bold mb-1">{event.title}</h3>
                             <p className="text-gray-400">{new Date(event.date).toDateString()} | {event.time}</p>
                             <p className="text-gray-500 text-sm mt-1">{event.venue}, {event.city}</p>
                         </div>
                         
                         <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                             <div className="space-y-2 text-center md:text-left">
                                 <div>
                                     <p className="text-xs text-gray-500 uppercase tracking-widest">Tickets</p>
                                     <p className="font-bold text-lg">{ticketCount} x {currentType?.name}</p>
                                 </div>
                                 <div>
                                     <p className="text-xs text-gray-500 uppercase tracking-widest">Total Paid</p>
                                     <p className="font-bold text-lg text-brand-red">₹ {totalPrice + 50}</p>
                                 </div>
                             </div>
                             <div className="bg-white p-3 rounded-lg shadow-xl">
                                 <img src={`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${confirmedBooking.qrCodeData}`} alt="Ticket QR" className="w-28 h-28" />
                             </div>
                         </div>

                         {/* Delivery Status */}
                         <div className="bg-gray-800/50 rounded-lg p-4 space-y-2">
                             <p className="text-sm text-gray-300 font-medium mb-2">Your ticket has been successfully sent to:</p>
                             <div className="flex items-center gap-3 text-sm text-green-400">
                                 <Icons.Check className="w-4 h-4" />
                                 <span>Email Sent to {user?.email}</span>
                             </div>
                             <div className="flex items-center gap-3 text-sm text-green-400">
                                 <Icons.Check className="w-4 h-4" />
                                 <span>SMS Sent to registered mobile</span>
                             </div>
                         </div>

                         <button onClick={() => navigate('/profile')} className="w-full bg-brand-red text-white py-3 rounded-lg font-bold hover:bg-red-600 transition-colors">
                             View My Bookings
                         </button>
                     </div>
                 </div>
             </div>
         )}
       </div>

       {/* Footer Actions */}
       {step < 3 && (
         <div className="fixed bottom-0 left-0 right-0 bg-[#1A1A1A] border-t border-gray-800 p-4 z-40 shadow-2xl">
            <div className="max-w-4xl mx-auto flex justify-between items-center">
               <div>
                  {currentType ? (
                    <>
                      <p className="text-brand-red font-bold text-lg">₹ {totalPrice}</p>
                      <p className="text-gray-400 text-xs">{ticketCount} Ticket{ticketCount > 1 ? 's' : ''} • {currentType.name}</p>
                    </>
                  ) : (
                    <p className="text-gray-400 text-sm">Select a category to proceed</p>
                  )}
               </div>
               <button 
                 onClick={handleNext}
                 disabled={!selectedTicketType}
                 className={`px-10 py-3 rounded-full font-bold shadow-lg transition-transform active:scale-95 ${selectedTicketType ? 'bg-brand-red text-white hover:bg-red-600 shadow-brand-red/25' : 'bg-gray-700 text-gray-500 cursor-not-allowed'}`}
               >
                 {step === 1 ? 'Proceed' : 'Make Payment'}
               </button>
            </div>
         </div>
       )}
    </div>
  );
};