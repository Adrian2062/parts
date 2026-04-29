import React, { useState } from 'react';
import { 
  Plus, Search, Filter, Edit2, Trash2, Eye, 
  Image as ImageIcon, Upload, AlertCircle, 
  Package, TrendingDown, DollarSign, ArrowRight,
  MoreVertical, Download, Box, CheckCircle2,
  XCircle, Zap
} from 'lucide-react';
import Pagination from '../../components/Pagination';

const InventoryStat = ({ title, value, icon: Icon, color }) => (
  <div className="bg-white rounded-lg shadow-premium p-6 flex items-center gap-6 transition-all duration-300 hover:-translate-y-1">
    <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-secondary text-primary shadow-lg">
      <Icon size={28} />
    </div>
    <div>
      <p className="m-0 text-[10px] font-black text-text-muted uppercase tracking-[0.2em] mb-1">{title}</p>
      <h4 className="m-0 text-2xl font-black text-secondary leading-none">{value}</h4>
    </div>
  </div>
);

const PartsManagement = () => {
  const [showAddForm, setShowAddForm] = useState(false);

  return (
    <div className="pb-10 animate-in fade-in duration-500">
      {/* Strategic Header */}
      <div className="bg-secondary rounded-[30px] p-10 mb-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 rounded-full blur-[100px]"></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
              <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em] m-0">Asset Control</p>
            </div>
            <h2 className="text-4xl font-black text-white m-0 tracking-tighter uppercase italic">Inventory <span className="text-primary">Core</span></h2>
            <p className="text-white/40 text-sm font-medium mt-2 max-w-[500px]">Monitor global stock levels, manage visual catalog assets, and handle high-velocity procurement cycles.</p>
          </div>
          <div className="flex gap-3">
             <button className="px-8 py-4 rounded-pill bg-white/5 border border-white/10 text-white text-[11px] font-black uppercase tracking-[0.2em] flex items-center gap-3 hover:bg-white/10 transition-all">
              <Download size={16} className="text-primary" /> Archive Data
            </button>
             <button 
              className="btn-primary flex items-center gap-2"
              onClick={() => setShowAddForm(!showAddForm)}
            >
              <Plus size={16} /> {showAddForm ? 'Close Editor' : 'Register SKU'}
            </button>
          </div>
        </div>
      </div>

      {/* Quick Insights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <InventoryStat title="Global SKUs" value="1,240" icon={Box} color="#FFCA08" />
        <InventoryStat title="Low Stock Alerts" value="14" icon={AlertCircle} color="#FFCA08" />
        <InventoryStat title="Net Value" value="$42,800" icon={DollarSign} color="#FFCA08" />
        <InventoryStat title="Market Velocity" value="84%" icon={Zap} color="#FFCA08" />
      </div>

      {showAddForm && (
        <div className="bg-white rounded-[30px] shadow-premium relative mb-12 overflow-hidden border border-black/5 animate-in slide-in-from-top-6">
          <div className="bg-secondary px-10 py-6 flex items-center justify-between">
            <h4 className="m-0 text-white text-lg font-black tracking-tight uppercase">Catalog Asset Editor</h4>
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-primary cursor-pointer hover:bg-white/10 transition-all" onClick={() => setShowAddForm(false)}>
              <XCircle size={20} />
            </div>
          </div>
          <div className="p-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-1">
              <div className="h-72 border-2 border-dashed border-black/10 rounded-[25px] flex flex-col items-center justify-center bg-bg-main hover:bg-white hover:border-primary/50 transition-all cursor-pointer group">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-lg flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-500">
                  <Upload size={32} />
                </div>
                <p className="text-[10px] font-black text-text-muted mt-6 tracking-[0.2em] uppercase">Transfer Visual Data</p>
                <p className="text-[9px] text-text-muted mt-1 font-bold uppercase">PNG, JPG, WEBP • Max 10MB</p>
              </div>
            </div>
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <p className="text-[10px] font-black text-text-muted uppercase tracking-widest ml-1">Asset Nomenclature</p>
                <input type="text" placeholder="e.g. V8 Fuel Injector" className="w-full px-6 py-4 rounded-pill border border-black/10 text-sm font-medium outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all" />
              </div>
              <div className="space-y-2">
                <p className="text-[10px] font-black text-text-muted uppercase tracking-widest ml-1">Universal SKU</p>
                <input type="text" placeholder="e.g. PRT-900X" className="w-full px-6 py-4 rounded-pill border border-black/10 text-sm font-medium outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all" />
              </div>
              <div className="space-y-2">
                <p className="text-[10px] font-black text-text-muted uppercase tracking-widest ml-1">Unit Valuation ($)</p>
                <input type="number" placeholder="0.00" className="w-full px-6 py-4 rounded-pill border border-black/10 text-sm font-medium outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all" />
              </div>
              <div className="space-y-2">
                <p className="text-[10px] font-black text-text-muted uppercase tracking-widest ml-1">Warehouse Cluster</p>
                <select className="w-full px-6 py-4 rounded-pill border border-black/10 text-sm font-bold outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all bg-white cursor-pointer appearance-none">
                  <option>Engine Components</option>
                  <option>Braking Systems</option>
                  <option>Electrical</option>
                  <option>Body & Trim</option>
                </select>
              </div>
              <div className="md:col-span-2 flex justify-end gap-4 mt-4 pt-6 border-t border-black/5">
                <button className="px-8 py-3 rounded-pill text-secondary font-black text-[10px] uppercase tracking-widest hover:bg-black/5 transition-all" onClick={() => setShowAddForm(false)}>Abort Change</button>
                <button className="btn-primary">Synchronize Entry</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Catalog Card */}
      <div className="bg-white rounded-[30px] shadow-premium overflow-hidden border border-black/5">
        <div className="px-10 py-8 border-b border-black/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <h4 className="m-0 text-xl font-black text-secondary tracking-tight uppercase italic">Operational Catalog</h4>
          <div className="relative group w-full md:w-auto">
            <Search size={16} className="absolute left-5 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Quick search nodes..." 
              className="w-full md:w-80 bg-bg-main border-none text-secondary pl-14 pr-6 py-3.5 rounded-pill outline-none focus:ring-2 focus:ring-primary/30 transition-all text-xs font-bold" 
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-bg-main/50">
                <th className="pl-10 py-5 text-[9px] uppercase text-text-muted font-black tracking-[0.3em] text-left">Asset Identity</th>
                <th className="py-5 text-[9px] uppercase text-text-muted font-black tracking-[0.3em] text-left">Category</th>
                <th className="py-5 text-[9px] uppercase text-text-muted font-black tracking-[0.3em] text-left">Operational Flow</th>
                <th className="py-5 text-[9px] uppercase text-text-muted font-black tracking-[0.3em] text-left">Valuation</th>
                <th className="pr-10 py-5 text-right text-[9px] uppercase text-text-muted font-black tracking-[0.3em]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'Ceramic Brake Pads', sku: 'SKU-BR-001', cat: 'BRAKING', stock: 45, price: 124.99, status: 'NOMINAL', color: '#FFCA08' },
                { name: 'Synthetic Oil Filter', sku: 'SKU-OL-992', cat: 'MAINTENANCE', stock: 8, price: 18.50, status: 'LOW FLOW', color: '#6c757d' },
                { name: 'LED Headlight Unit', sku: 'SKU-EL-404', cat: 'ELECTRICAL', stock: 0, price: 299.00, status: 'DEPLETED', color: '#ef4444' },
                { name: 'Air Intake Filter', sku: 'SKU-AI-112', cat: 'ENGINE', stock: 120, price: 45.00, status: 'NOMINAL', color: '#FFCA08' },
              ].map((item, idx) => (
                <tr key={idx} className="hover:bg-bg-main/30 transition-colors group">
                  <td className="pl-10 py-6 border-b border-black/5">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-bg-main flex items-center justify-center text-secondary border border-black/5 shadow-sm group-hover:scale-110 group-hover:bg-secondary group-hover:text-primary transition-all duration-500">
                        <ImageIcon size={24} />
                      </div>
                      <div>
                        <p className="font-black text-sm m-0 text-secondary tracking-tight leading-none mb-1.5">{item.name}</p>
                        <p className="text-[9px] text-text-muted m-0 font-black uppercase tracking-widest">{item.sku}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-6 border-b border-black/5">
                    <span className="text-[9px] font-black px-4 py-1.5 rounded-pill tracking-widest border uppercase bg-bg-main text-secondary border-black/10 shadow-sm">{item.cat}</span>
                  </td>
                  <td className="py-6 border-b border-black/5">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${item.status === 'DEPLETED' ? 'bg-red-500' : 'bg-primary'}`}></div>
                        <span className={`text-[10px] font-black uppercase tracking-widest ${item.status === 'DEPLETED' ? 'text-red-500' : 'text-secondary'}`}>{item.status}</span>
                      </div>
                      <p className="text-[9px] text-text-muted m-0 font-black tracking-tighter uppercase">{item.stock} UNITS IN BUFFER</p>
                    </div>
                  </td>
                  <td className="py-6 border-b border-black/5">
                    <p className="text-sm font-black m-0 text-secondary tracking-tight italic">${item.price.toFixed(2)}</p>
                  </td>
                  <td className="pr-10 py-6 border-b border-black/5 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
                      <button className="p-3 rounded-full bg-bg-main text-secondary hover:bg-primary hover:text-secondary transition-all shadow-sm"><Edit2 size={14} /></button>
                      <button className="p-3 rounded-full bg-bg-main text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-sm"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="px-10 py-6 bg-bg-main/20">
            <Pagination totalItems={1240} itemsPerPage={10} currentPage={1} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartsManagement;
