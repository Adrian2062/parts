import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Tag, 
  Search, 
  Filter, 
  Settings, 
  Package, 
  Upload, 
  DollarSign,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Clock,
  Plus
} from 'lucide-react';

const BuySell = ({ onExploreAsset }) => {
  const [activeTab, setActiveTab] = useState('buy');
  const [requestSuccess, setRequestSuccess] = useState(false);

  const inventoryItems = [
    { id: 1, name: 'Titan Turbo-X Gen 4', type: 'Engine', price: '$1,250', image: 'settings', status: 'In Stock', tags: ['Performance', 'Turbo'] },
    { id: 2, name: 'Brembo Ceramic Brake Kit', type: 'Braking', price: '$850', image: 'package', status: 'Low Stock', tags: ['Performance', 'Safety'] },
    { id: 3, name: 'Quantum Coilover Suspension', type: 'Chassis', price: '$2,180', image: 'settings', status: 'In Stock', tags: ['Adjustable', 'Track'] },
    { id: 4, name: 'Michelin Pilot Sport 5S (Set)', type: 'Tires', price: '$1,400', image: 'package', status: 'In Stock', tags: ['Summer', 'Elite'] },
    { id: 5, name: 'Carbon Fiber Intake Plenum', type: 'Engine', price: '$950', image: 'settings', status: 'Unavailable', tags: ['Lightweight', 'Airflow'] },
    { id: 6, name: 'OLED Dynamic Headlight Kit', type: 'Lighting', price: '$1,100', image: 'package', status: 'In Stock', tags: ['Exterior', 'OLED'] },
  ];

  const handleRequestSubmit = (e) => {
    e.preventDefault();
    setRequestSuccess(true);
    setTimeout(() => setRequestSuccess(false), 4000);
  };

  return (
    <div className="pb-10 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10 mb-12">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
            <p className="text-[11px] font-black text-primary uppercase tracking-[0.4em] m-0">Elite Parts Marketplace</p>
          </div>
          <h2 className="text-5xl font-black text-secondary m-0 tracking-tighter uppercase italic leading-none">Global <span className="text-primary underline decoration-primary/20 underline-offset-[12px]">Inventory</span> Hub</h2>
          <p className="text-text-muted text-lg font-medium mt-6 max-w-[600px] leading-relaxed italic opacity-80">
            Secure high-performance components or request bespoke procurement for unavailable technical assets.
          </p>
        </div>
        
        {/* Navigation Tabs */}
        <div className="flex bg-secondary p-2 rounded-[30px] shadow-lg">
          <button 
            onClick={() => setActiveTab('buy')}
            className={`flex items-center gap-3 px-10 py-4 rounded-pill text-[10px] font-black uppercase tracking-widest transition-all duration-500 ${
              activeTab === 'buy' 
              ? 'bg-primary text-secondary shadow-accent' 
              : 'text-white/40 hover:text-white'
            }`}
          >
            <ShoppingBag size={18} /> Procure Parts
          </button>
          <button 
            onClick={() => setActiveTab('request')}
            className={`flex items-center gap-3 px-10 py-4 rounded-pill text-[10px] font-black uppercase tracking-widest transition-all duration-500 ${
              activeTab === 'request' 
              ? 'bg-primary text-secondary shadow-accent' 
              : 'text-white/40 hover:text-white'
            }`}
          >
            <Plus size={18} /> Special Request
          </button>
        </div>
      </div>

      {activeTab === 'buy' && (
        <>
          {/* Filters Bar */}
          <div className="flex gap-6 mb-12">
            <div className="flex-1 bg-white border border-black/5 rounded-pill px-8 py-5 flex items-center gap-4 shadow-premium focus-within:border-primary transition-all group">
              <Search size={20} className="text-text-muted group-focus-within:text-primary transition-colors" />
              <input 
                type="text" 
                placeholder="Search global SKU database for certified components..." 
                className="border-none outline-none w-full text-xs font-black text-secondary placeholder:text-text-muted/30 uppercase tracking-widest" 
              />
            </div>
            <button className="flex items-center gap-3 px-10 py-5 bg-secondary text-white rounded-pill text-[10px] font-black uppercase tracking-widest hover:bg-black transition-all shadow-lg group">
              <Filter size={18} className="text-primary group-hover:rotate-90 transition-transform" /> Filter Inventory
            </button>
          </div>

          {/* Inventory Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {inventoryItems.map((item) => (
              <div key={item.id} className="bg-white rounded-[40px] shadow-premium overflow-hidden flex flex-col group hover:-translate-y-2 transition-all duration-500 border border-black/5">
                <div className="h-64 bg-bg-main flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  {item.image === 'settings' ? <Settings size={100} className="text-secondary/10 group-hover:scale-125 group-hover:rotate-45 transition-all duration-700" /> : <Package size={100} className="text-secondary/10 group-hover:scale-125 group-hover:text-primary/20 transition-all duration-700" />}
                  <div className="absolute top-6 right-6">
                    <span className={`px-4 py-2 rounded-pill text-[9px] font-black shadow-lg uppercase tracking-widest border ${
                      item.status === 'In Stock' ? 'bg-green-500 text-white border-green-400' : 
                      item.status === 'Low Stock' ? 'bg-primary text-secondary border-primary/20' : 
                      'bg-red-500 text-white border-red-400'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                </div>
                <div className="p-10 flex flex-col flex-1">
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="text-[9px] font-black text-primary bg-secondary px-3 py-1.5 rounded-pill uppercase tracking-widest border border-primary/10">{item.type}</span>
                    {item.tags.map(tag => (
                      <span key={tag} className="text-[9px] font-black text-text-muted bg-bg-main px-3 py-1.5 rounded-pill uppercase tracking-widest border border-black/5">{tag}</span>
                    ))}
                  </div>
                  <h3 className="m-0 text-2xl font-black text-secondary flex-1 tracking-tighter leading-none mb-8 group-hover:text-primary transition-colors uppercase italic">{item.name}</h3>
                  <div className="flex justify-between items-center mt-auto pt-8 border-t border-black/5">
                    <span className="text-3xl font-black text-secondary tracking-tighter italic">{item.price}</span>
                    <button 
                      onClick={() => onExploreAsset(item)}
                      className="px-8 py-4 bg-secondary text-primary rounded-pill text-[10px] font-black uppercase tracking-[0.2em] hover:bg-black shadow-lg transition-all transform active:scale-95"
                    >
                      Inspect Module
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {activeTab === 'request' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Info Card */}
          <div className="flex flex-col gap-8">
            <div className="p-12 rounded-[50px] bg-secondary text-white shadow-2xl relative overflow-hidden group border border-white/5">
              <div className="absolute -right-10 -top-10 opacity-5 rotate-12 group-hover:scale-110 transition-all duration-700">
                <ShieldCheck size={300} />
              </div>
              <div className="w-20 h-20 rounded-[30px] bg-primary flex items-center justify-center mb-10 shadow-accent group-hover:rotate-12 transition-all">
                <Plus size={40} className="text-secondary" />
              </div>
              <h3 className="text-4xl font-black m-0 mb-6 tracking-tighter leading-[0.9] uppercase italic">SPECIAL PROCUREMENT <br /> <span className="text-primary">REQUESTS</span></h3>
              <p className="text-lg text-white/40 m-0 mb-10 font-medium leading-relaxed italic">
                Cannot locate a specific component in our current archive? Initiate a global sourcing protocol. Our procurement team will track and acquire unavailable assets within 48 hours.
              </p>
              <div className="space-y-6">
                <div className="flex items-center gap-4 text-sm font-black text-white/60 uppercase tracking-widest group-hover:translate-x-2 transition-transform"><CheckCircle2 size={20} className="text-primary" /> Multi-Vendor Sourcing Neural Link</div>
                <div className="flex items-center gap-4 text-sm font-black text-white/60 uppercase tracking-widest group-hover:translate-x-2 transition-transform duration-500"><CheckCircle2 size={20} className="text-primary" /> Certified OEM Quality Verification</div>
                <div className="flex items-center gap-4 text-sm font-black text-white/60 uppercase tracking-widest group-hover:translate-x-2 transition-transform duration-700"><CheckCircle2 size={20} className="text-primary" /> Expedited Global Logistics Protocol</div>
              </div>
            </div>
            
            {requestSuccess && (
              <div className="bg-emerald-50 border border-emerald-200 p-8 rounded-[40px] flex items-center gap-6 text-emerald-800 shadow-xl animate-in fade-in slide-in-from-top-4 duration-500">
                <div className="w-16 h-16 rounded-[25px] bg-emerald-500 flex items-center justify-center text-white shadow-lg flex-shrink-0">
                  <CheckCircle2 size={32} />
                </div>
                <div>
                  <h4 className="m-0 text-[11px] font-black uppercase tracking-[0.3em]">Protocol Transmitted</h4>
                  <p className="m-0 text-base font-medium opacity-80 mt-1">Our procurement specialists have been notified. Check your terminal for status updates.</p>
                </div>
              </div>
            )}
          </div>

          {/* Request Form */}
          <div className="bg-white rounded-[50px] shadow-premium relative overflow-hidden border border-black/5 p-12">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
              <p className="text-[10px] font-black text-secondary uppercase tracking-[0.4em] m-0 italic">Procurement Portal v1.2</p>
            </div>
            <form onSubmit={handleRequestSubmit} className="space-y-10">
              <div>
                <p className="text-[11px] font-black text-text-muted uppercase tracking-[0.3em] mb-4">Target Classification</p>
                <div className="flex flex-wrap gap-8">
                  <label className="flex items-center gap-3 text-sm font-black text-secondary cursor-pointer group">
                    <input type="radio" name="itemType" value="engine" defaultChecked className="w-5 h-5 accent-primary" />
                    <span className="group-hover:text-primary transition-colors tracking-tighter uppercase italic">Engine / Performance</span>
                  </label>
                  <label className="flex items-center gap-3 text-sm font-black text-secondary cursor-pointer group">
                    <input type="radio" name="itemType" value="exterior" className="w-5 h-5 accent-primary" />
                    <span className="group-hover:text-primary transition-colors tracking-tighter uppercase italic">Exterior / Chassis</span>
                  </label>
                </div>
              </div>

              <div className="relative group">
                <p className="text-[11px] font-black text-text-muted uppercase tracking-[0.3em] mb-3">Component Nomenclature</p>
                <input 
                  type="text" 
                  className="w-full bg-bg-main border border-black/5 rounded-pill px-8 py-5 text-sm font-black text-secondary outline-none focus:border-primary transition-all placeholder:text-text-muted/20 uppercase tracking-widest" 
                  placeholder="e.g. Porsche 911 GT3 Engine Block" 
                  required 
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <p className="text-[11px] font-black text-text-muted uppercase tracking-[0.3em] mb-3">Priority Level</p>
                  <select className="w-full bg-bg-main border border-black/5 rounded-pill px-8 py-5 text-sm font-black text-secondary outline-none focus:border-primary transition-all cursor-pointer appearance-none uppercase tracking-widest">
                    <option>Standard Procurement</option>
                    <option>Urgent / AOG Protocol</option>
                    <option>Historic Restoration</option>
                  </select>
                </div>
                <div>
                  <p className="text-[11px] font-black text-text-muted uppercase tracking-[0.3em] mb-3">Estimated Budget Cap</p>
                  <input 
                    type="text" 
                    className="w-full bg-bg-main border border-black/5 rounded-pill px-8 py-5 text-sm font-black text-secondary outline-none focus:border-primary transition-all placeholder:text-text-muted/20 uppercase tracking-widest" 
                    placeholder="$ 0.00" 
                  />
                </div>
              </div>

              <div>
                <p className="text-[11px] font-black text-text-muted uppercase tracking-[0.3em] mb-3">Technical Reference (Optional)</p>
                <div className="border-2 border-dashed border-black/10 rounded-[30px] p-12 text-center bg-bg-main hover:bg-white hover:border-primary cursor-pointer transition-all group shadow-inner">
                  <div className="w-16 h-16 rounded-full bg-white shadow-premium flex items-center justify-center text-text-muted mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <Upload size={24} className="group-hover:text-primary" />
                  </div>
                  <p className="m-0 text-sm font-black text-secondary tracking-tighter group-hover:text-primary transition-colors uppercase italic">Upload Schematics / Photos</p>
                  <p className="m-0 text-[9px] text-text-muted font-black mt-2 uppercase tracking-widest opacity-40">MAX FILE SIZE: 25MB (PNG/PDF/DXF)</p>
                </div>
              </div>

              <div className="flex justify-end">
                <button type="submit" className="btn-secondary flex items-center gap-4 px-12 py-6 shadow-lg transform active:scale-95 group">
                  Transmit Request <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform text-primary" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BuySell;
