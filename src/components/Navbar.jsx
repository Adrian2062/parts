import React from 'react';
import { Search, Settings, Bell, UserCircle, Menu, ChevronRight, LayoutGrid, Zap, Car } from 'lucide-react';

const Navbar = ({ activeScreen, setActiveScreen }) => {
  const getScreenTitle = () => {
    const titles = {
      'Financial': 'Strategic Financials',
      'Staff': 'Operational Team',
      'Parts': 'Inventory Logistics',
      'Purchases': 'Procurement Flow',
      'Vendors': 'Partner Ecosystem',
      'Users': 'Client Registry',
      'Registration': 'Member Onboarding',
      'SalesInvoice': 'Service Terminals',
      'CustomerSearch': 'Intelligence Lookup',
      'CustomerDetails': 'Profile Analysis',
      'CustomerReports': 'Strategic Insights',
      'EmailInvoice': 'Digital Post',
      'CustomerDash': 'Fleet Performance',
      'Marketplace': 'Global Fleet',
      'History': 'Journey Logbook',
      'Appointments': 'Booking Hub',
      'Profile': 'Security Access',
      'Settings': 'Core Parameters',
      'Notifications': 'Signal Center',
      'AssetDetails': 'Asset Intelligence',
      'Features': 'System Capabilities'
    };
    return titles[activeScreen] || 'System Module';
  };

  return (
    <nav className="h-[100px] flex items-center justify-between px-12 bg-white/70 backdrop-blur-2xl border-b border-black/5 sticky top-0 z-[900] ml-72 animate-in slide-in-from-top-4 duration-500">
      <div className="flex flex-col">
        <div className="flex items-center gap-3 mb-1.5">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-pill bg-secondary text-primary text-[9px] font-black uppercase tracking-[0.2em] shadow-sm">
            <Zap size={10} className="animate-pulse" /> Live
          </div>
          <ChevronRight size={12} className="text-text-muted/40" />
          <p className="text-[10px] font-black text-text-muted uppercase tracking-[0.3em] m-0 italic">AutoPart OS</p>
        </div>
        <h1 className="text-2xl font-black text-secondary m-0 tracking-tighter uppercase italic leading-none">{getScreenTitle()}</h1>
      </div>

      <div className="flex items-center gap-10">
        <div className="relative group hidden lg:block">
          <div className="absolute left-5 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors">
            <Search size={18} />
          </div>
          <input 
            type="text" 
            placeholder="Search Global Data..." 
            className="w-72 pl-14 pr-6 py-4 rounded-pill border border-black/5 text-xs font-bold text-secondary outline-none bg-bg-main focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all placeholder:text-text-muted/30"
          />
        </div>

        <div className="flex items-center gap-4 border-l border-black/5 pl-10">
          <button 
            className="w-12 h-12 rounded-full bg-white text-text-muted hover:text-primary hover:shadow-premium transition-all relative flex items-center justify-center border border-black/5 group"
            onClick={() => setActiveScreen('Notifications')}
          >
            <Bell size={20} className="group-hover:rotate-12 transition-transform" />
            <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-primary rounded-full border-2 border-white shadow-sm animate-pulse"></span>
          </button>
          
          <button 
            className="w-12 h-12 rounded-full bg-white text-text-muted hover:text-primary hover:shadow-premium transition-all flex items-center justify-center border border-black/5 group"
            onClick={() => setActiveScreen('Settings')}
          >
            <Settings size={20} className="group-hover:rotate-45 transition-transform duration-500" />
          </button>

          <button 
            className="flex items-center gap-4 ml-2 group bg-secondary px-5 py-2.5 rounded-pill shadow-lg hover:scale-105 transition-all"
            onClick={() => setActiveScreen('Profile')}
          >
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-secondary font-black text-sm shadow-accent group-hover:rotate-12 transition-transform">
              <UserCircle size={22} />
            </div>
            <div className="hidden xl:block text-left pr-2">
              <p className="text-[9px] font-black text-white/40 uppercase tracking-widest m-0 leading-none mb-1">Status</p>
              <p className="text-[10px] font-black text-primary m-0 leading-none uppercase italic tracking-tighter">Verified</p>
            </div>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
