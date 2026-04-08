import React, { useState, useEffect } from 'react';
import { 
  Shield, MapPin, Clock, Car, Coffee, 
  AlertTriangle, Users, LayoutDashboard, 
  CheckCircle, ChevronRight, Phone 
} from 'lucide-react';

const App = () => {
  // --- States ---
  const [view, setView] = useState('customer'); // customer, admin, vendor, rider
  const [hours, setHours] = useState(1);
  const [isBooked, setIsBooked] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  // --- Handlers ---
  const handleBooking = () => {
    setIsBooked(true);
    alert(`Secure Booking Confirmed for ${hours} Hour(s). Check-in instructions sent!`);
  };

  const sendSOS = () => {
    alert("🚨 SOS EMERGENCY: Your live location & identity shared with Admin & Local Authorities!");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      
      {/* 1. TOP NAVIGATION */}
      <nav className="bg-white p-4 shadow-sm flex justify-between items-center border-b sticky top-0 z-50">
        <h1 className="text-blue-700 font-black text-2xl flex items-center gap-2 tracking-tight">
          <Shield fill="currentColor" size={28} /> SAFEZONE
        </h1>
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-bold text-slate-400 uppercase hidden sm:inline">Switch Role:</span>
          <select 
            onChange={(e) => {setView(e.target.value); setIsBooked(false);}} 
            className="border-none bg-slate-100 p-1.5 rounded-lg text-xs font-bold text-slate-600 outline-none"
          >
            <option value="customer">Customer</option>
            <option value="admin">System Admin</option>
            <option value="vendor">Hotel Vendor</option>
            <option value="rider">Secure Rider</option>
          </select>
        </div>
      </nav>

      <main className="max-w-md mx-auto p-4 pb-24">
        
        {/* --- CUSTOMER VIEW --- */}
        {view === 'customer' && (
          <div className="space-y-6">
            {/* Map & SOS Section */}
            <section>
              <div className="bg-blue-100 h-56 rounded-3xl flex flex-col items-center justify-center border-2 border-dashed border-blue-200 relative overflow-hidden shadow-inner">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                <MapPin className="text-blue-500 mb-2" size={32} />
                <p className="text-blue-700 font-bold text-sm">Verified Zones Near You</p>
                <p className="text-[10px] text-blue-500">Showing 5 safe locations in Dhaka</p>
                
                {/* Floating SOS Button */}
                <button 
                  onClick={sendSOS} 
                  className="absolute bottom-4 right-4 bg-red-600 p-4 rounded-full text-white shadow-2xl animate-pulse hover:scale-110 transition-transform active:scale-95"
                >
                  <AlertTriangle size={24} />
                </button>
              </div>
            </section>

            {/* Booking Card */}
            <section className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100">
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-black text-lg flex items-center gap-2"><Clock className="text-blue-600" size={20}/> Stay Duration</h2>
                <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase">Verified</span>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-6">
                {[1, 3, 6].map(h => (
                  <button 
                    key={h} 
                    onClick={() => setHours(h)} 
                    className={`py-4 rounded-2xl font-black transition-all ${hours === h ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}
                  >
                    {h}H
                  </button>
                ))}
              </div>

              <div className="flex justify-between items-center mb-6 p-4 bg-slate-50 rounded-2xl">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Total Payable</p>
                  <p className="text-2xl font-black text-slate-900">{hours * 450} <span className="text-sm font-medium">BDT</span></p>
                </div>
                <CheckCircle className={isBooked ? "text-green-500" : "text-slate-200"} size={32} />
              </div>

              <button 
                onClick={handleBooking} 
                className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold tracking-wide hover:bg-slate-800 transition shadow-lg active:scale-95"
              >
                {isBooked ? "EXTEND STAY" : "CONFIRM SECURE STAY"}
              </button>
            </section>

            {/* Services Section (Unlocked after booking) */}
            {isBooked && (
              <div className="grid grid-cols-1 gap-4 animate-in slide-in-from-bottom-5 duration-500">
                <div className="bg-white p-4 rounded-2xl border flex items-center justify-between shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="bg-green-100 p-3 rounded-xl text-green-600"><Car size={24}/></div>
                    <div>
                      <p className="font-bold text-sm">Request Secure Pickup</p>
                      <p className="text-[10px] text-slate-400 font-medium">Background verified riders only</p>
                    </div>
                  </div>
                  <ChevronRight className="text-slate-300" />
                </div>

                <div className="bg-white p-4 rounded-2xl border flex items-center justify-between shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="bg-orange-100 p-3 rounded-xl text-orange-600"><Coffee size={24}/></div>
                    <div>
                      <p className="font-bold text-sm">Hygienic Room Service</p>
                      <p className="text-[10px] text-slate-400 font-medium">Order food to your safe room</p>
                    </div>
                  </div>
                  <ChevronRight className="text-slate-300" />
                </div>
              </div>
            )}
          </div>
        )}

        {/* --- ADMIN VIEW --- */}
        {view === 'admin' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h2 className="text-xl font-black flex items-center gap-2"><LayoutDashboard className="text-blue-600"/> Dashboard Overview</h2>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-3xl border shadow-sm">
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Live Bookings</p>
                <p className="text-3xl font-black">42</p>
              </div>
              <div className="bg-white p-5 rounded-3xl border border-red-100 shadow-sm bg-red-50/30">
                <p className="text-[10px] font-bold text-red-400 uppercase mb-1">Alerts</p>
                <p className="text-3xl font-black text-red-600">0</p>
              </div>
            </div>

            <div className="bg-white rounded-3xl border shadow-sm overflow-hidden">
              <div className="p-4 border-b font-bold bg-slate-50 text-xs uppercase tracking-widest text-slate-500">Recent Transactions</div>
              <div className="divide-y">
                {[1, 2, 3].map(i => (
                  <div key={i} className="p-4 flex justify-between items-center text-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold">U{i}</div>
                      <div>
                        <p className="font-bold">Transaction #092{i}</p>
                        <p className="text-[10px] text-slate-400">Success via SSLCommerz</p>
                      </div>
                    </div>
                    <span className="font-black">৳1350</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* --- OTHER VIEWS (Vendor/Rider) --- */}
        {(view === 'vendor' || view === 'rider') && (
          <div className="text-center py-24 px-10">
            <div className="w-16 h-16 bg-slate-200 rounded-full mx-auto mb-4 flex items-center justify-center text-slate-400">
              {view === 'vendor' ? <Users size={32}/> : <Car size={32}/>}
            </div>
            <h3 className="font-black text-lg uppercase tracking-tight italic text-slate-400">Panel logic under development</h3>
            <p className="text-xs text-slate-400 mt-2 italic">Feature mapping complete for DBMS presentation.</p>
          </div>
        )}

      </main>

      {/* BOTTOM TAB BAR */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t px-6 py-3 flex justify-around items-center z-50">
        <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center gap-1 ${activeTab === 'home' ? 'text-blue-600' : 'text-slate-400'}`}>
          <MapPin size={22}/> <span className="text-[9px] font-bold uppercase tracking-tighter">Nearby</span>
        </button>
        <button onClick={() => setActiveTab('trips')} className={`flex flex-col items-center gap-1 ${activeTab === 'trips' ? 'text-blue-600' : 'text-slate-400'}`}>
          <Clock size={22}/> <span className="text-[9px] font-bold uppercase tracking-tighter">My Stays</span>
        </button>
        <button onClick={() => setActiveTab('chat')} className={`flex flex-col items-center gap-1 ${activeTab === 'chat' ? 'text-blue-600' : 'text-slate-400'}`}>
          <Phone size={22}/> <span className="text-[9px] font-bold uppercase tracking-tighter">Support</span>
        </button>
      </footer>

    </div>
  );
};

export default App;