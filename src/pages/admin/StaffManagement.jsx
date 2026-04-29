import React, { useState } from 'react';
import { 
  Users, Plus, Search, Filter, Edit2, Trash2, 
  Shield, Mail, Phone, Calendar, MoreVertical,
  Activity, ShieldCheck, Clock, Award, UserPlus,
  Lock, CheckCircle2, XCircle, TrendingDown, ChevronRight
} from 'lucide-react';
import Pagination from '../../components/Pagination';

const PerformanceMetric = ({ title, value, icon: Icon, color }) => (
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

const StaffManagement = () => {
  const [staff, setStaff] = useState([
    { id: 'EMP-001', name: 'Robert Fox', role: 'Full Admin', email: 'robert@auto.com', phone: '+1 555 123 456', date: 'Jan 12, 2023', color: '#ef4444', status: 'Active' },
    { id: 'EMP-045', name: 'Cody Fisher', role: 'Inventory', email: 'cody@auto.com', phone: '+1 555 234 567', date: 'Feb 28, 2023', color: '#3b82f6', status: 'Active' },
    { id: 'EMP-089', name: 'Esther Howard', role: 'Technician', email: 'esther@auto.com', phone: '+1 555 345 678', date: 'Mar 15, 2023', color: '#10b981', status: 'On Leave' },
    { id: 'EMP-112', name: 'Jenny Wilson', role: 'Sales Lead', email: 'jenny@auto.com', phone: '+1 555 456 789', date: 'May 02, 2023', color: '#f59e0b', status: 'Active' },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingStaff, setEditingStaff] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'Sales Associate',
    status: 'Active'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingStaff) {
      setStaff(staff.map(s => s.id === editingStaff.id ? { ...s, ...formData } : s));
      setEditingStaff(null);
    } else {
      const newStaff = {
        ...formData,
        id: `EMP-${Math.floor(100 + Math.random() * 900)}`,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
        color: formData.role.includes('Admin') ? '#FFCA08' : '#3b82f6'
      };
      setStaff([newStaff, ...staff]);
    }
    setFormData({ name: '', email: '', phone: '', role: 'Sales Associate', status: 'Active' });
    setShowForm(false);
  };

  const handleEdit = (member) => {
    setEditingStaff(member);
    setFormData({
      name: member.name,
      email: member.email,
      phone: member.phone || '',
      role: member.role,
      status: member.status
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Terminate access protocol for this personnel?')) {
      setStaff(staff.filter(s => s.id !== id));
    }
  };

  const filteredStaff = staff.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.role.toLowerCase().includes(searchQuery.toLowerCase())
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
              <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em] m-0">Workforce Control</p>
            </div>
            <h2 className="text-4xl font-black text-white m-0 tracking-tighter uppercase italic">Team <span className="text-primary">Operations</span></h2>
            <p className="text-white/40 text-sm font-medium mt-2 max-w-[500px]">Oversee workforce permissions, track system activity, and manage security credentials across the global network.</p>
          </div>
          <div className="flex gap-3">
             <button 
              className="btn-primary flex items-center gap-2"
              onClick={() => {
                setEditingStaff(null);
                setFormData({ name: '', email: '', phone: '', role: 'Sales Associate', status: 'Active' });
                setShowForm(!showForm);
              }}
            >
              <UserPlus size={16} /> Register Personnel
            </button>
          </div>
        </div>
      </div>

      {/* Team Health Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <PerformanceMetric title="Active Nodes" value={`${staff.length} / 16`} icon={Users} color="#FFCA08" />
        <PerformanceMetric title="Security Level" value={staff.filter(s => s.role.includes('Admin')).length} icon={ShieldCheck} color="#FFCA08" />
        <PerformanceMetric title="Global Uptime" value="99.9%" icon={Clock} color="#FFCA08" />
        <PerformanceMetric title="Task Velocity" value="12/day" icon={Award} color="#FFCA08" />
      </div>

      {showForm && (
        <div className="bg-white rounded-[30px] shadow-premium relative mb-12 overflow-hidden border border-black/5 animate-in slide-in-from-top-6">
          <div className="bg-secondary px-10 py-6 flex items-center justify-between">
            <h4 className="m-0 text-white text-lg font-black tracking-tight uppercase">{editingStaff ? 'Update Security Clearance' : 'Register New Personnel'}</h4>
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-primary cursor-pointer hover:bg-white/10 transition-all" onClick={() => setShowForm(false)}>
              <XCircle size={20} />
            </div>
          </div>
          <form onSubmit={handleSubmit} className="p-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <p className="text-[10px] font-black text-text-muted uppercase tracking-widest ml-1">Legal Full Name</p>
              <input 
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                type="text" 
                placeholder="Johnathan Doe" 
                required
                className="w-full px-6 py-4 rounded-pill border border-black/10 text-sm font-medium outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all" 
              />
            </div>
            <div className="space-y-2">
              <p className="text-[10px] font-black text-text-muted uppercase tracking-widest ml-1">Corporate Identity (Email)</p>
              <input 
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                type="email" 
                placeholder="j.doe@xtra.com" 
                required
                className="w-full px-6 py-4 rounded-pill border border-black/10 text-sm font-medium outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all" 
              />
            </div>
            <div className="space-y-2">
              <p className="text-[10px] font-black text-text-muted uppercase tracking-widest ml-1">Assigned Operational Rank</p>
              <select 
                name="role"
                value={formData.role}
                onChange={handleInputChange}
                className="w-full px-6 py-4 rounded-pill border border-black/10 text-sm font-bold outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all bg-white cursor-pointer appearance-none"
              >
                <option>Systems Administrator</option>
                <option>Inventory Manager</option>
                <option>Senior Technician</option>
                <option>Sales Associate</option>
                <option>Full Admin</option>
              </select>
            </div>
            <div className="md:col-span-3 flex justify-end gap-4 mt-4 pt-6 border-t border-black/5">
              <button 
                type="button"
                className="px-8 py-3 rounded-pill text-secondary font-black text-[10px] uppercase tracking-widest hover:bg-black/5 transition-all" 
                onClick={() => setShowForm(false)}
              >
                Abort Protocol
              </button>
              <button 
                type="submit"
                className="btn-primary"
              >
                {editingStaff ? 'Authorize Changes' : 'Activate Access'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Main Staff Directory Card */}
      <div className="bg-white rounded-[30px] shadow-premium overflow-hidden border border-black/5">
        <div className="px-10 py-8 border-b border-black/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <h4 className="m-0 text-xl font-black text-secondary tracking-tight uppercase">Operational Personnel</h4>
          <div className="relative group w-full md:w-auto">
            <Search size={16} className="absolute left-5 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Filter by ID, Name or Role..." 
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
                <th className="pl-10 py-5 text-[9px] uppercase text-text-muted font-black tracking-[0.2em] text-left">Personnel</th>
                <th className="py-5 text-[9px] uppercase text-text-muted font-black tracking-[0.2em] text-left">Operational Rank</th>
                <th className="py-5 text-[9px] uppercase text-text-muted font-black tracking-[0.2em] text-left">Contact Hub</th>
                <th className="py-5 text-[9px] uppercase text-text-muted font-black tracking-[0.2em] text-left">Hire Date</th>
                <th className="pr-10 py-5 text-right text-[9px] uppercase text-text-muted font-black tracking-[0.2em]">Operations</th>
              </tr>
            </thead>
            <tbody>
              {filteredStaff.map((item, idx) => (
                <tr key={item.id} className="hover:bg-bg-main/30 transition-colors group">
                  <td className="pl-10 py-6 border-b border-black/5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-secondary text-primary flex items-center justify-center font-black text-xs shadow-lg group-hover:scale-110 transition-transform duration-500">
                        {item.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-black text-sm m-0 text-secondary tracking-tight leading-none mb-1.5">{item.name}</p>
                        <p className="text-[9px] text-text-muted m-0 font-black uppercase tracking-widest">{item.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-6 border-b border-black/5">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color === '#ef4444' ? '#FFCA08' : item.color }}></div>
                      <span className="text-xs font-black text-secondary uppercase tracking-tight">{item.role}</span>
                    </div>
                    <div className={`mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-pill border text-[9px] font-black uppercase tracking-widest ${item.status === 'Active' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-amber-50 text-amber-600 border-amber-100'}`}>
                      <div className={`w-1 h-1 rounded-full ${item.status === 'Active' ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
                      {item.status}
                    </div>
                  </td>
                  <td className="py-6 border-b border-black/5">
                    <div className="flex items-center gap-2 text-[11px] font-bold text-secondary">
                      <Mail size={12} className="text-primary" /> {item.email}
                    </div>
                  </td>
                  <td className="py-6 border-b border-black/5">
                    <p className="text-[13px] text-text-muted m-0 font-black tracking-tight">{item.date}</p>
                  </td>
                  <td className="pr-10 py-6 border-b border-black/5 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
                      <button 
                        onClick={() => handleEdit(item)}
                        className="p-3 rounded-full bg-bg-main text-secondary hover:bg-primary hover:text-secondary transition-all shadow-sm"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button 
                        onClick={() => handleDelete(item.id)}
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
            <Pagination totalItems={filteredStaff.length} itemsPerPage={10} currentPage={1} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffManagement;
