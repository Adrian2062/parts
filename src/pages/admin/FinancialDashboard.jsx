import React from 'react';
import { 
  TrendingUp, TrendingDown, DollarSign, ShoppingBag, 
  PieChart, Users, ArrowUpRight, MoreVertical,
  Calendar, Download, CheckCircle, Clock, ArrowRight,
  Target, Zap, Activity, ChevronRight
} from 'lucide-react';

const StatCard = ({ title, value, change, isPositive, icon: Icon }) => (
  <div className="bg-white rounded-[30px] shadow-premium p-8 transition-all duration-300 hover:-translate-y-1 border border-black/5">
    <div className="flex justify-between items-start mb-6">
      <div className="w-14 h-14 rounded-2xl bg-secondary text-primary flex items-center justify-center shadow-lg">
        <Icon size={28} />
      </div>
      <div className={`flex items-center gap-1 text-[10px] font-black px-3 py-1 rounded-pill ${isPositive ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
        {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
        {change}
      </div>
    </div>
    <div>
      <p className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] mb-1">{title}</p>
      <h3 className="text-3xl font-black text-secondary m-0 tracking-tighter italic uppercase">{value}</h3>
    </div>
  </div>
);

const FinancialDashboard = () => {
  return (
    <div className="pb-10 animate-in fade-in duration-500">
      {/* Dynamic Strategic Header */}
      <div className="bg-secondary rounded-[40px] p-12 mb-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[60%] h-full bg-primary/5 rounded-full blur-[120px]"></div>
        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
              <p className="text-[11px] font-black text-primary uppercase tracking-[0.4em] m-0">Economic Terminal</p>
            </div>
            <h2 className="text-5xl font-black text-white m-0 tracking-tighter uppercase italic leading-none">Financial <br /> <span className="text-primary underline decoration-primary/20 underline-offset-[12px]">Nerve Center</span></h2>
            <p className="text-white/40 text-base font-medium mt-8 max-w-[500px] leading-relaxed">Real-time revenue tracking, fleet performance metrics, and global procurement analytics for elite operations.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 rounded-pill bg-white/5 border border-white/10 text-white text-[11px] font-black uppercase tracking-[0.2em] flex items-center gap-3 hover:bg-white/10 transition-all">
              <Calendar size={16} className="text-primary" /> Last 30 Cycles
            </button>
            <button className="btn-primary flex items-center gap-3">
              <Download size={16} /> Export Intelligence
            </button>
          </div>
        </div>
      </div>

      {/* Primary Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        <StatCard title="Daily Revenue" value="$2,450.00" change="+15%" isPositive={true} icon={DollarSign} />
        <StatCard title="New Bookings" value="48" change="+8%" isPositive={true} icon={ShoppingBag} />
        <StatCard title="Partner Nodes" value="12" change="Stable" isPositive={true} icon={Users} />
        <StatCard title="Dormant Capital" value="$1,200.00" change="+32%" isPositive={false} icon={Clock} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Intelligence Ledger */}
        <div className="lg:col-span-2 bg-white rounded-[35px] shadow-premium overflow-hidden border border-black/5">
          <div className="bg-secondary px-10 py-8 flex items-center justify-between">
            <div>
              <h4 className="m-0 text-white text-xl font-black tracking-tight uppercase italic">Strategic Ledger</h4>
              <p className="text-white/30 text-[10px] font-black uppercase tracking-widest mt-1">Real-time Transaction Stream</p>
            </div>
            <button className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-primary hover:bg-white/10 transition-all">
               <MoreVertical size={20} />
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-bg-main/50">
                  <th className="pl-10 py-5 text-[9px] uppercase text-text-muted font-black tracking-[0.3em] text-left">Transaction Protocol</th>
                  <th className="py-5 text-[9px] uppercase text-text-muted font-black tracking-[0.3em] text-left">Timestamp</th>
                  <th className="py-5 text-[9px] uppercase text-text-muted font-black tracking-[0.3em] text-left">Value</th>
                  <th className="py-5 text-[9px] uppercase text-text-muted font-black tracking-[0.3em] text-left">Protocol Status</th>
                  <th className="pr-10 py-5 text-right"></th>
                </tr>
              </thead>
              <tbody>
                {[
                  { id: '#TRX-9901', desc: 'Bulk Parts Procurement', date: 'Today, 12:45 PM', amount: '-$1,250.00', status: 'AUTHORIZED', color: '#FFCA08' },
                  { id: '#TRX-9902', desc: 'Sales Transaction - INV-44', date: 'Today, 10:30 AM', amount: '+$450.00', status: 'PENDING', color: '#6c757d' },
                  { id: '#TRX-9903', desc: 'Staff Salary - Quarter 1', date: 'Yesterday', amount: '-$5,400.00', status: 'AUTHORIZED', color: '#FFCA08' },
                  { id: '#TRX-9904', desc: 'Vendor Rebate', date: 'Apr 25, 2024', amount: '+$120.00', status: 'HALTED', color: '#ef4444' },
                ].map((trx, idx) => (
                  <tr key={idx} className="group hover:bg-bg-main/30 transition-colors">
                    <td className="pl-10 py-6 border-b border-black/5">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-primary shadow-lg group-hover:scale-110 transition-transform">
                          <TrendingUp size={16} className={trx.amount.startsWith('+') ? 'text-primary' : 'text-white/40'} />
                        </div>
                        <div>
                          <p className="font-black text-sm m-0 text-secondary tracking-tight leading-none mb-1.5">{trx.desc}</p>
                          <p className="text-[9px] text-text-muted m-0 font-black uppercase tracking-widest">{trx.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-6 border-b border-black/5">
                      <p className="text-[12px] text-text-muted m-0 font-bold uppercase tracking-tighter">{trx.date}</p>
                    </td>
                    <td className="py-6 border-b border-black/5">
                      <p className={`text-sm font-black m-0 tracking-tight italic ${trx.amount.startsWith('+') ? 'text-primary' : 'text-secondary'}`}>{trx.amount}</p>
                    </td>
                    <td className="py-6 border-b border-black/5">
                      <span className="text-[9px] font-black px-4 py-1.5 rounded-pill tracking-widest border uppercase shadow-sm" style={{ color: trx.color === '#FFCA08' ? '#111111' : trx.color, backgroundColor: trx.color === '#FFCA08' ? '#FFCA08' : `${trx.color}10`, borderColor: `${trx.color}30` }}>
                        {trx.status}
                      </span>
                    </td>
                    <td className="pr-10 py-6 border-b border-black/5 text-right">
                       <ChevronRight size={18} className="text-text-muted opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all cursor-pointer" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-8 bg-bg-main/20 text-center">
            <button className="bg-transparent border-none text-secondary text-[11px] font-black cursor-pointer hover:text-primary tracking-[0.3em] uppercase flex items-center gap-3 mx-auto transition-colors">
              Access Full Archive <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Dynamic Performance Widget */}
        <div className="bg-white rounded-[35px] shadow-premium p-10 border border-black/5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-10">
              <h4 className="m-0 text-xl font-black text-secondary tracking-tight uppercase italic">Yield Vector</h4>
              <Target size={20} className="text-primary" />
            </div>
            
            <div className="relative h-64 w-full flex items-center justify-center mb-12">
              {/* Custom SVG Gauge Style */}
              <svg className="w-48 h-48 -rotate-90">
                <circle cx="96" cy="96" r="88" fill="none" stroke="#f1f1f1" strokeWidth="16" />
                <circle cx="96" cy="96" r="88" fill="none" stroke="#FFCA08" strokeWidth="16" strokeDasharray="552" strokeDashoffset="138" strokeLinecap="round" />
              </svg>
              <div className="absolute text-center">
                <h4 className="m-0 text-5xl font-black text-secondary tracking-tighter leading-none">84<span className="text-2xl text-primary">%</span></h4>
                <p className="m-0 text-[10px] text-text-muted font-black tracking-[0.3em] uppercase mt-2">Efficiency</p>
              </div>
            </div>
            
            <div className="space-y-8">
              {[
                { label: 'Direct Logistics', value: 65, icon: Zap },
                { label: 'Asset Utilization', value: 25, icon: Target },
                { label: 'Operational Spares', value: 10, icon: ShoppingBag }
              ].map(item => (
                <div key={item.label} className="group">
                  <div className="flex justify-between mb-3 items-center">
                    <div className="flex items-center gap-3">
                      <item.icon size={16} className="text-primary group-hover:scale-125 transition-transform" />
                      <span className="text-xs font-black text-secondary uppercase tracking-widest group-hover:text-primary transition-colors">{item.label}</span>
                    </div>
                    <span className="text-xs text-secondary font-black">{item.value}%</span>
                  </div>
                  <div className="h-2 bg-bg-main rounded-pill overflow-hidden shadow-inner p-0.5">
                    <div className="h-full rounded-pill transition-all duration-1000 bg-secondary" style={{ width: `${item.value}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <button className="btn-secondary w-full mt-12 flex items-center justify-center gap-3">
            Recalibrate Metrics <Activity size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FinancialDashboard;
