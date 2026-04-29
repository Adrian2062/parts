import React, { useState } from 'react';
import { 
  Users, UserPlus, Search, Filter, Edit2, Trash2, 
  Mail, Phone, MapPin, Calendar, MoreVertical,
  Activity, ShieldCheck, Clock, Award, CheckCircle2,
  XCircle, AlertCircle, TrendingUp, ChevronRight
} from 'lucide-react';
import Pagination from '../../components/Pagination';

const UserStat = ({ title, value, icon: Icon, color, trend }) => (
  <div className="bg-white rounded-lg shadow-premium p-6 flex flex-col gap-4 transition-all duration-300 hover:-translate-y-1">
    <div className="flex justify-between items-start">
      <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-secondary text-primary shadow-lg">
        <Icon size={24} />
      </div>
      {trend && (
        <div className="flex items-center gap-1 text-[10px] font-black text-emerald-500 bg-emerald-50 px-2 py-1 rounded-pill">
          <TrendingUp size={12} /> {trend}
        </div>
      )}
    </div>
    <div>
      <p className="m-0 text-[10px] font-black text-text-muted uppercase tracking-[0.2em] mb-1">{title}</p>
      <h4 className="m-0 text-3xl font-black text-secondary leading-none">{value}</h4>
    </div>
  </div>
);

const UserManagement = () => {
  const [users, setUsers] = useState([
    { id: 'CUST-1001', name: 'Alex Thompson', email: 'alex.t@gmail.com', phone: '+1 234 567 890', status: 'Active', joined: '2024-01-15', totalOrders: 12, balance: '$0.00' },
    { id: 'CUST-1002', name: 'Sarah Jenkins', email: 's.jenkins@yahoo.com', phone: '+1 987 654 321', status: 'Active', joined: '2024-02-01', totalOrders: 5, balance: '$120.50' },
    { id: 'CUST-1003', name: 'Michael Chen', email: 'mchen@tech.io', phone: '+1 555 012 345', status: 'Inactive', joined: '2023-11-20', totalOrders: 28, balance: '$0.00' },
    { id: 'CUST-1004', name: 'Emma Wilson', email: 'emma.w@outlook.com', phone: '+1 444 777 888', status: 'Active', joined: '2024-03-10', totalOrders: 2, balance: '$45.00' },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    status: 'Active'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingUser) {
      setUsers(users.map(u => u.id === editingUser.id ? { ...u, ...formData } : u));
      setEditingUser(null);
    } else {
      const newUser = {
        ...formData,
        id: `CUST-${Math.floor(1000 + Math.random() * 9000)}`,
        joined: new Date().toISOString().split('T')[0],
        totalOrders: 0,
        balance: '$0.00'
      };
      setUsers([newUser, ...users]);
    }
    setFormData({ name: '', email: '', phone: '', status: 'Active' });
    setShowForm(false);
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      phone: user.phone,
      status: user.status
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this client profile?')) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pb-10 animate-in fade-in duration-500">
      {/* Header Section with Wave Divider Style */}
      <div className="bg-secondary rounded-[30px] p-10 mb-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 rounded-full blur-[100px]"></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
              <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em] m-0">Performance Analytics</p>
            </div>
            <h2 className="text-4xl font-black text-white m-0 tracking-tighter uppercase italic">Client <span className="text-primary">Ecosystem</span></h2>
            <p className="text-white/40 text-sm font-medium mt-2 max-w-[500px]">Full lifecycle management for our elite members. Monitor engagement, financial health, and access parameters.</p>
          </div>
          <div className="flex gap-3">
             <button 
              className="btn-primary flex items-center gap-2"
              onClick={() => {
                setEditingUser(null);
                setFormData({ name: '', email: '', phone: '', status: 'Active' });
                setShowForm(!showForm);
              }}
            >
              <UserPlus size={16} /> Enroll New Client
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <UserStat title="Total Members" value={users.length} icon={Users} color="#FFCA08" trend="+12.5%" />
        <UserStat title="Active Nodes" value={users.filter(u => u.status === 'Active').length} icon={ShieldCheck} color="#FFCA08" />
        <UserStat title="Terminal Hits" value="2,842" icon={Activity} color="#FFCA08" trend="+5.2%" />
        <UserStat title="Revenue MTD" value="$14.2k" icon={Award} color="#FFCA08" />
      </div>

      {/* Form Section */}
      {showForm && (
        <div className="bg-white rounded-[30px] shadow-premium relative mb-12 overflow-hidden border border-black/5 animate-in slide-in-from-top-6 duration-500">
          <div className="bg-secondary px-10 py-6 flex items-center justify-between">
            <h4 className="m-0 text-white text-lg font-black tracking-tight uppercase">{editingUser ? 'Synchronize Data' : 'Initialize Profile'}</h4>
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-primary cursor-pointer hover:bg-white/10 transition-all" onClick={() => setShowForm(false)}>
              <XCircle size={20} />
            </div>
          </div>
          <form onSubmit={handleSubmit} className="p-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-2">
              <p className="text-[10px] font-black text-text-muted uppercase tracking-widest ml-1">Legal Entity Name</p>
              <input 
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                type="text" 
                placeholder="Alex Thompson" 
                required
                className="w-full px-6 py-4 rounded-pill border border-black/10 text-sm font-medium outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all" 
              />
            </div>
            <div className="space-y-2">
              <p className="text-[10px] font-black text-text-muted uppercase tracking-widest ml-1">Digital Identity (Email)</p>
              <input 
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                type="email" 
                placeholder="alex.t@xtra.com" 
                required
                className="w-full px-6 py-4 rounded-pill border border-black/10 text-sm font-medium outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all" 
              />
            </div>
            <div className="space-y-2">
              <p className="text-[10px] font-black text-text-muted uppercase tracking-widest ml-1">Contact Protocol</p>
              <input 
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                type="text" 
                placeholder="+1 000 000 000" 
                required
                className="w-full px-6 py-4 rounded-pill border border-black/10 text-sm font-medium outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all" 
              />
            </div>
            <div className="space-y-2">
              <p className="text-[10px] font-black text-text-muted uppercase tracking-widest ml-1">Lifecycle Status</p>
              <select 
                name="status"
                value={formData.status}
                onChange={handleInputChange}
                className="w-full px-6 py-4 rounded-pill border border-black/10 text-sm font-bold outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all bg-white cursor-pointer appearance-none"
              >
                <option value="Active">Authorized / Active</option>
                <option value="Inactive">Hold / Dormant</option>
              </select>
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
                {editingUser ? 'Save Updates' : 'Confirm Enrollment'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Main Table Card */}
      <div className="bg-white rounded-[30px] shadow-premium overflow-hidden border border-black/5">
        <div className="px-10 py-8 border-b border-black/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <h4 className="m-0 text-xl font-black text-secondary tracking-tight uppercase">Registry Database</h4>
          <div className="relative group w-full md:w-auto">
            <Search size={16} className="absolute left-5 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Filter by ID, Name or Email..." 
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
                <th className="pl-10 py-5 text-[9px] uppercase text-text-muted font-black tracking-[0.2em] text-left">Identity</th>
                <th className="py-5 text-[9px] uppercase text-text-muted font-black tracking-[0.2em] text-left">Status</th>
                <th className="py-5 text-[9px] uppercase text-text-muted font-black tracking-[0.2em] text-left">Connect</th>
                <th className="py-5 text-[9px] uppercase text-text-muted font-black tracking-[0.2em] text-left">Activity</th>
                <th className="pr-10 py-5 text-right text-[9px] uppercase text-text-muted font-black tracking-[0.2em]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-bg-main/30 transition-colors group">
                  <td className="pl-10 py-6 border-b border-black/5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-secondary text-primary flex items-center justify-center font-black text-xs shadow-lg group-hover:scale-110 transition-transform duration-500">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-black text-sm m-0 text-secondary tracking-tight leading-none mb-1.5">{user.name}</p>
                        <p className="text-[9px] text-text-muted m-0 font-black uppercase tracking-widest">{user.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-6 border-b border-black/5">
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-pill border text-[9px] font-black uppercase tracking-widest ${user.status === 'Active' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-amber-50 text-amber-600 border-amber-100'}`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${user.status === 'Active' ? 'bg-emerald-500' : 'bg-amber-500'} animate-pulse`}></div>
                      {user.status}
                    </div>
                    <p className="text-[8px] text-text-muted m-0 font-black mt-2 uppercase tracking-tighter">Joined {user.joined}</p>
                  </td>
                  <td className="py-6 border-b border-black/5">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2 text-[11px] font-bold text-secondary">
                        <Mail size={12} className="text-primary" /> {user.email}
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-text-muted font-bold">
                        <Phone size={12} className="text-text-muted" /> {user.phone}
                      </div>
                    </div>
                  </td>
                  <td className="py-6 border-b border-black/5">
                    <p className="text-xs font-black text-secondary m-0">{user.totalOrders} JOURNEYS</p>
                    <p className="text-[9px] text-text-muted m-0 font-black uppercase tracking-tighter mt-1">BAL: <span className="text-red-500">{user.balance}</span></p>
                  </td>
                  <td className="pr-10 py-6 border-b border-black/5 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
                      <button 
                        onClick={() => handleEdit(user)}
                        className="p-3 rounded-full bg-bg-main text-secondary hover:bg-primary hover:text-secondary transition-all shadow-sm"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button 
                        onClick={() => handleDelete(user.id)}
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
            <Pagination totalItems={filteredUsers.length} itemsPerPage={10} currentPage={1} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;
