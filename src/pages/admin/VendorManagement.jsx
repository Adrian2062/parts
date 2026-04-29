import React, { useState } from 'react';
import { 
  Truck, Star, Phone, Mail, 
  MapPin, Plus, Search, MoreVertical,
  Edit2, Trash2, ShieldCheck, Globe,
  Briefcase, Activity, Package, CheckCircle2,
  XCircle, TrendingUp
} from 'lucide-react';
import Pagination from '../../components/Pagination';

const VendorStat = ({ title, value, icon: Icon, color }) => (
  <div className="bg-white rounded-lg shadow-premium p-6 flex flex-col gap-4 transition-all duration-300 hover:-translate-y-1">
    <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-secondary text-primary shadow-lg">
      <Icon size={28} />
    </div>
    <div>
      <p className="m-0 text-[10px] font-black text-text-muted uppercase tracking-[0.2em] mb-1">{title}</p>
      <h4 className="m-0 text-3xl font-black text-secondary leading-none">{value}</h4>
    </div>
  </div>
);

const VendorManagement = () => {
  const [vendors, setVendors] = useState([
    { name: 'Bosch Automotive', id: 'V-9001', cat: 'ELECTRICAL', rating: 4.9, country: 'Germany', email: 'orders@bosch.de', color: '#FFCA08', status: 'Active' },
    { name: 'Michelin Tires Co.', id: 'V-9042', cat: 'WHEELS & TIRES', rating: 4.7, country: 'France', email: 'sales@michelin.fr', color: '#FFCA08', status: 'Active' },
    { name: 'Castrol Lubricants', id: 'V-8821', cat: 'MAINTENANCE', rating: 4.5, country: 'UK', email: 'uk-desk@castrol.com', color: '#FFCA08', status: 'Inactive' },
    { name: 'Brembo Braking', id: 'V-7712', cat: 'BRAKES', rating: 5.0, country: 'Italy', email: 'support@brembo.it', color: '#FFCA08', status: 'Active' },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingVendor, setEditingVendor] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    cat: 'ELECTRICAL',
    country: '',
    email: '',
    status: 'Active'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingVendor) {
      setVendors(vendors.map(v => v.id === editingVendor.id ? { ...v, ...formData } : v));
      setEditingVendor(null);
    } else {
      const newVendor = {
        ...formData,
        id: `V-${Math.floor(7000 + Math.random() * 2999)}`,
        rating: 5.0,
        color: '#FFCA08'
      };
      setVendors([newVendor, ...vendors]);
    }
    setFormData({ name: '', cat: 'ELECTRICAL', country: '', email: '', status: 'Active' });
    setShowForm(false);
  };

  const handleEdit = (vendor) => {
    setEditingVendor(vendor);
    setFormData({
      name: vendor.name,
      cat: vendor.cat,
      country: vendor.country,
      email: vendor.email,
      status: vendor.status
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Dissolve partnership protocol with this vendor?')) {
      setVendors(vendors.filter(v => v.id !== id));
    }
  };

  const filteredVendors = vendors.filter(v => 
    v.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    v.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    v.cat.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pb-10 animate-in fade-in duration-500">
      {/* Strategic Header */}
      <div className="bg-secondary rounded-[30px] p-10 mb-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 rounded-full blur-[100px]"></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
              <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em] m-0">Supply Chain Integrity</p>
            </div>
            <h2 className="text-4xl font-black text-white m-0 tracking-tighter uppercase italic">Vendor <span className="text-primary">Partnerships</span></h2>
            <p className="text-white/40 text-sm font-medium mt-2 max-w-[500px]">Manage global supply chain nodes, monitor fulfillment metrics, and optimize strategic procurement protocols.</p>
          </div>
          <div className="flex gap-3">
             <button 
              className="btn-primary flex items-center gap-2"
              onClick={() => {
                setEditingVendor(null);
                setFormData({ name: '', cat: 'ELECTRICAL', country: '', email: '', status: 'Active' });
                setShowForm(!showForm);
              }}
            >
              <Plus size={16} /> Add Strategic Partner
            </button>
          </div>
        </div>
      </div>

      {/* Supply Chain Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <VendorStat title="Active Partners" value={vendors.length} icon={Globe} color="#FFCA08" />
        <VendorStat title="Fulfillment Avg" value="96.4%" icon={ShieldCheck} color="#FFCA08" />
        <VendorStat title="Lead Velocity" value="3.2 Days" icon={Package} color="#FFCA08" />
        <VendorStat title="Procured MTD" value="$18.4k" icon={Briefcase} color="#FFCA08" />
      </div>

      {showForm && (
        <div className="bg-white rounded-[30px] shadow-premium relative mb-12 overflow-hidden border border-black/5 animate-in slide-in-from-top-6">
          <div className="bg-secondary px-10 py-6 flex items-center justify-between">
            <h4 className="m-0 text-white text-lg font-black tracking-tight uppercase">{editingVendor ? 'Update Partner Parameters' : 'Strategic Partnership Integration'}</h4>
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-primary cursor-pointer hover:bg-white/10 transition-all" onClick={() => setShowForm(false)}>
              <XCircle size={20} />
            </div>
          </div>
          <form onSubmit={handleSubmit} className="p-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-2">
              <p className="text-[10px] font-black text-text-muted uppercase tracking-widest ml-1">Vendor Entity Name</p>
              <input 
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                type="text" 
                placeholder="Bosch Automotive" 
                required
                className="w-full px-6 py-4 rounded-pill border border-black/10 text-sm font-medium outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all" 
              />
            </div>
            <div className="space-y-2">
              <p className="text-[10px] font-black text-text-muted uppercase tracking-widest ml-1">Market Category</p>
              <select 
                name="cat"
                value={formData.cat}
                onChange={handleInputChange}
                className="w-full px-6 py-4 rounded-pill border border-black/10 text-sm font-bold outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all bg-white cursor-pointer appearance-none"
              >
                <option>ELECTRICAL</option>
                <option>WHEELS & TIRES</option>
                <option>MAINTENANCE</option>
                <option>BRAKES</option>
                <option>BODYWORK</option>
              </select>
            </div>
            <div className="space-y-2">
              <p className="text-[10px] font-black text-text-muted uppercase tracking-widest ml-1">Base Jurisdiction</p>
              <input 
                name="country"
                value={formData.country}
                onChange={handleInputChange}
                type="text" 
                placeholder="Germany" 
                required
                className="w-full px-6 py-4 rounded-pill border border-black/10 text-sm font-medium outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all" 
              />
            </div>
            <div className="space-y-2">
              <p className="text-[10px] font-black text-text-muted uppercase tracking-widest ml-1">Corporate Communications</p>
              <input 
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                type="email" 
                placeholder="orders@bosch.de" 
                required
                className="w-full px-6 py-4 rounded-pill border border-black/10 text-sm font-medium outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all" 
              />
            </div>
            <div className="lg:col-span-4 flex justify-end gap-4 mt-4 pt-6 border-t border-black/5">
              <button 
                type="button"
                className="px-8 py-3 rounded-pill text-secondary font-black text-[10px] uppercase tracking-widest hover:bg-black/5 transition-all" 
                onClick={() => setShowForm(false)}
              >
                Cancel Protocol
              </button>
              <button 
                type="submit"
                className="btn-primary"
              >
                {editingVendor ? 'Synchronize Agreement' : 'Confirm Integration'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Main Vendor Registry Card */}
      <div className="bg-white rounded-[30px] shadow-premium overflow-hidden border border-black/5">
        <div className="px-10 py-8 border-b border-black/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <h4 className="m-0 text-xl font-black text-secondary tracking-tight uppercase">Global Partner Nodes</h4>
          <div className="relative group w-full md:w-auto">
            <Search size={16} className="absolute left-5 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Search by ID, Name or Category..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full md:w-80 bg-bg-main border-none text-secondary pl-14 pr-6 py-3.5 rounded-pill outline-none focus:ring-2 focus:ring-primary/30 transition-all text-xs font-bold" 
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-bg-main/50">
                <th className="pl-10 py-5 text-[9px] uppercase text-text-muted font-black tracking-[0.2em] text-left">Partner Entity</th>
                <th className="py-5 text-[9px] uppercase text-text-muted font-black tracking-[0.2em] text-left">Operational Market</th>
                <th className="py-5 text-[9px] uppercase text-text-muted font-black tracking-[0.2em] text-left">Trust Rating</th>
                <th className="py-5 text-[9px] uppercase text-text-muted font-black tracking-[0.2em] text-left">Contact Hub</th>
                <th className="pr-10 py-5 text-right text-[9px] uppercase text-text-muted font-black tracking-[0.2em]">Operations</th>
              </tr>
            </thead>
            <tbody>
              {filteredVendors.map((vendor, idx) => (
                <tr key={vendor.id} className="hover:bg-bg-main/30 transition-colors group">
                  <td className="pl-10 py-6 border-b border-black/5">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-bg-main flex items-center justify-center text-secondary border border-black/5 shadow-sm group-hover:scale-110 group-hover:bg-secondary group-hover:text-primary transition-all duration-500">
                        <Globe size={24} />
                      </div>
                      <div>
                        <p className="font-black text-sm m-0 text-secondary tracking-tight leading-none mb-1.5">{vendor.name}</p>
                        <p className="text-[9px] text-text-muted m-0 font-black uppercase tracking-widest">{vendor.country} • {vendor.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-6 border-b border-black/5">
                    <span className="text-[9px] font-black px-4 py-1.5 rounded-pill tracking-widest border uppercase bg-secondary text-primary border-primary/20 shadow-sm">{vendor.cat}</span>
                    <div className={`mt-2 flex items-center gap-2 text-[9px] font-black uppercase tracking-widest ${vendor.status === 'Active' ? 'text-emerald-500' : 'text-amber-500'}`}>
                       <div className={`w-1.5 h-1.5 rounded-full ${vendor.status === 'Active' ? 'bg-emerald-500' : 'bg-amber-500'} animate-pulse`}></div>
                       {vendor.status}
                    </div>
                  </td>
                  <td className="py-6 border-b border-black/5">
                    <div className="flex items-center gap-1.5">
                      <Star size={16} className="text-primary fill-primary" />
                      <span className="text-sm font-black text-secondary">{vendor.rating}</span>
                      <span className="text-[10px] text-text-muted font-black uppercase">/ 5.0</span>
                    </div>
                  </td>
                  <td className="py-6 border-b border-black/5">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2 text-[11px] font-bold text-secondary">
                        <Mail size={12} className="text-primary" /> {vendor.email}
                      </div>
                    </div>
                  </td>
                  <td className="pr-10 py-6 border-b border-black/5 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
                      <button 
                        onClick={() => handleEdit(vendor)}
                        className="p-3 rounded-full bg-bg-main text-secondary hover:bg-primary hover:text-secondary transition-all shadow-sm"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button 
                        onClick={() => handleDelete(vendor.id)}
                        className="p-3 rounded-full bg-bg-main text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-sm"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="px-10 py-6 bg-bg-main/20">
            <Pagination totalItems={filteredVendors.length} itemsPerPage={10} currentPage={1} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorManagement;
