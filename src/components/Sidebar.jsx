import React from 'react';
import { 
  Home, 
  Users, 
  Settings, 
  Package, 
  Truck, 
  UserPlus, 
  ShoppingCart, 
  Search, 
  User, 
  Clock, 
  Calendar,
  LogOut,
  BarChart,
  Mail,
  ClipboardList,
  ShoppingBag,
  Zap,
  Shield,
  Activity,
  UserCircle2,
  Car,
  Monitor
} from 'lucide-react';

const Sidebar = ({ activeScreen, setActiveScreen, userRole, onLogout }) => {
  const getRoleInfo = () => {
    switch (userRole) {
      case 'admin': return { label: 'ADMINISTRATOR', color: 'text-primary', bg: 'bg-primary/10', icon: Shield };
      case 'staff': return { label: 'OPERATIONS', color: 'text-primary', bg: 'bg-primary/10', icon: Activity };
      case 'customer': return { label: 'CLIENT HUB', color: 'text-primary', bg: 'bg-primary/10', icon: UserCircle2 };
      default: return { label: 'SYSTEM ACCESS', color: 'text-white/40', bg: 'bg-white/5', icon: Zap };
    }
  };

  const roleInfo = getRoleInfo();

  const adminLinks = [
    { id: 'Financial', label: 'Overview', icon: Home },
    { id: 'Staff', label: 'Team', icon: Users },
    { id: 'Parts', label: 'Inventory', icon: Package },
    { id: 'Purchases', label: 'Logistics', icon: Truck },
    { id: 'Vendors', label: 'Partners', icon: Settings },
    { id: 'Users', label: 'Clients', icon: UserCircle2 },
  ];

  const staffLinks = [
    { id: 'Registration', label: 'Onboarding', icon: UserPlus },
    { id: 'SalesInvoice', label: 'Terminals', icon: ShoppingCart },
    { id: 'CustomerSearch', label: 'Intelligence', icon: Search },
    { id: 'CustomerDetails', label: 'Profiles', icon: ClipboardList },
    { id: 'CustomerReports', label: 'Analytics', icon: BarChart },
    { id: 'EmailInvoice', label: 'Mailroom', icon: Mail },
  ];

  const NavItem = ({ id, label, icon: Icon }) => (
    <div 
      className={`group flex items-center gap-4 mx-4 my-2 px-5 py-3.5 rounded-pill cursor-pointer transition-all duration-500 relative overflow-hidden ${
        activeScreen === id 
        ? 'bg-primary text-secondary shadow-accent scale-105 z-10' 
        : 'text-white/40 hover:text-white hover:bg-white/5'
      }`}
      onClick={() => setActiveScreen(id)}
    >
      <Icon size={18} className={`${activeScreen === id ? 'text-secondary' : 'group-hover:scale-110 transition-transform duration-300'}`} />
      <span className="text-[11px] font-black uppercase tracking-[0.2em]">{label}</span>
      {activeScreen === id && (
        <div className="absolute right-4 w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></div>
      )}
    </div>
  );

  return (
    <div className="w-[280px] h-[calc(100vh-48px)] bg-secondary rounded-[40px] fixed left-6 top-6 flex flex-col py-10 z-[1000] shadow-2xl border border-white/5 overflow-hidden">
      {/* Brand Header */}
      <div className="px-10 mb-12">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3 mb-4 group cursor-pointer">
            <div className="w-12 h-12 rounded-2xl bg-yellow-gradient flex items-center justify-center text-secondary shadow-accent group-hover:rotate-12 transition-transform duration-500">
              <Car size={26} strokeWidth={2.5} />
            </div>
            <div className="flex flex-col">
              <h3 className="text-white text-xl font-black tracking-tighter m-0 leading-none">XTRA <span className="text-primary italic">PARTS</span></h3>
              <p className="text-[8px] text-white/30 font-black tracking-[0.3em] mt-1 m-0">INVENTORY & SERVICE</p>
            </div>
          </div>
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-pill ${roleInfo.bg} ${roleInfo.color} border border-primary/20`}>
            <roleInfo.icon size={12} />
            <span className="text-[9px] font-black uppercase tracking-[0.2em]">{roleInfo.label}</span>
          </div>
        </div>
      </div>
      
      {/* Navigation */}
      <div className="overflow-y-auto flex-1 px-2 space-y-1 scrollbar-hide">
        {userRole === 'admin' && adminLinks.map(link => <NavItem key={link.id} {...link} />)}
        {userRole === 'staff' && staffLinks.map(link => <NavItem key={link.id} {...link} />)}
        {userRole === 'customer' && (
          <>
            <NavItem id="CustomerDash" label="Performance" icon={Home} />
            <NavItem id="Marketplace" label="Fleet" icon={ShoppingBag} />
            <NavItem id="History" label="Journeys" icon={Clock} />
            <NavItem id="Appointments" label="Bookings" icon={Calendar} />
          </>
        )}
        <div className="pt-4 mt-4 border-t border-white/5">
          <NavItem id="Features" label="Capabilities" icon={Monitor} />
        </div>
      </div>

      {/* Footer Actions */}
      <div className="px-6 mt-8">
        <div className="p-1 rounded-[25px] bg-white/5 border border-white/5 mb-6 group cursor-pointer hover:bg-white/10 transition-all duration-300" onClick={() => setActiveScreen('Profile')}>
          <div className="flex items-center gap-3 p-2">
            <div className="w-10 h-10 rounded-full bg-yellow-gradient flex items-center justify-center text-secondary font-black text-xs shadow-accent">
              {userRole[0].toUpperCase()}
            </div>
            <div className="flex-1">
              <p className="text-[10px] font-black text-white uppercase tracking-widest m-0">Settings</p>
              <p className="text-[8px] text-white/30 m-0 font-bold uppercase tracking-tighter">Manage ID</p>
            </div>
          </div>
        </div>
        
        <button 
          onClick={onLogout}
          className="w-full py-4 bg-white/5 text-white/60 border border-white/10 rounded-pill flex items-center justify-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] cursor-pointer hover:bg-red-500 hover:text-white hover:border-red-500 transition-all duration-300 shadow-lg transform active:scale-95"
        >
          <LogOut size={14} />
          End Session
        </button>
      </div>

      {/* Decorative Wave at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-primary/20 blur-xl"></div>
    </div>
  );
};

export default Sidebar;
