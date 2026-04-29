import React from 'react';
import { 
  Car, Calendar, Clock, Wrench, 
  CheckCircle, ArrowRight, User, 
  MapPin, Phone, ShieldCheck, History,
  Zap, AlertTriangle, Activity, Cpu, Sparkles
} from 'lucide-react';

const QuickStat = ({ title, value, icon: Icon, color }) => (
  <div className="bg-white rounded-[30px] shadow-premium p-8 flex flex-col gap-6 transition-all hover:-translate-y-1 duration-300 border border-black/5">
    <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg" style={{ backgroundColor: `${color}15`, color: color }}>
      <Icon size={28} />
    </div>
    <div>
      <p className="m-0 text-[10px] font-black text-text-muted uppercase tracking-[0.2em] mb-1">{title}</p>
      <h3 className="m-0 text-3xl font-black text-secondary tracking-tighter italic uppercase leading-none">{value}</h3>
    </div>
  </div>
);

const CustomerDashboard = () => {
  return (
    <div className="pb-10 animate-in fade-in duration-500">
      {/* Personalized Welcome Header */}
      <div className="bg-secondary rounded-[40px] p-12 mb-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[60%] h-full bg-primary/5 rounded-full blur-[120px]"></div>
        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10">
          <div className="flex items-center gap-8">
            <div className="w-24 h-24 rounded-[30px] bg-primary flex items-center justify-center shadow-accent transform rotate-3 hover:rotate-0 transition-all duration-500">
              <User size={48} className="text-secondary" />
            </div>
            <div>
              <div className="flex items-center gap-4 mb-2">
                <h2 className="text-4xl font-black text-white m-0 tracking-tighter uppercase italic">Welcome back, Adrian</h2>
                <span className="text-[10px] font-black px-4 py-1.5 rounded-pill bg-primary text-secondary shadow-lg uppercase tracking-widest border border-white/20">ELITE MEMBER</span>
              </div>
              <p className="text-white/40 text-lg font-medium italic m-0">Your Toyota Camry is currently being monitored by Xtra AI.</p>
            </div>
          </div>
          <button className="btn-primary flex items-center gap-3 py-5 px-10 shadow-accent group">
            <Calendar size={18} /> Book Service Appointment <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </div>

      {/* Overview Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
        <QuickStat title="Active Bookings" value="01" icon={Calendar} color="#FFCA08" />
        <QuickStat title="Total Services" value="12" icon={Wrench} color="#43A047" />
        <QuickStat title="Parts Procured" value="24" icon={CheckCircle} color="#1A73E8" />
        <QuickStat title="Maintenance Forecast" icon={Clock} value="124 Days" color="#FB8C00" />
      </div>

      {/* AI Prediction Alert (CRITICAL SCENARIO FEATURE) */}
      <div className="bg-dark-gradient rounded-[40px] p-10 mb-10 border border-white/5 shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 rounded-full blur-[100px] pointer-events-none group-hover:bg-primary/10 transition-all duration-700"></div>
        <div className="relative z-10 flex flex-col lg:flex-row items-center gap-10">
          <div className="w-24 h-24 rounded-[30px] bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shadow-inner">
            <Cpu size={48} className="animate-pulse" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles size={16} className="text-primary" />
              <p className="text-[10px] font-black text-primary uppercase tracking-[0.4em] m-0">Predictive Diagnostics Active</p>
            </div>
            <h3 className="text-3xl font-black text-white m-0 tracking-tighter uppercase italic leading-none mb-4">AI Critical Alert: <span className="text-primary">Brake Pad Degradation</span></h3>
            <p className="text-white/40 text-base font-medium leading-relaxed m-0 max-w-[800px]">
              Based on your recent driving patterns and vibration telemetry, our AI predicts a high probability of brake pad failure within the next 450 kilometers. We recommend immediate inspection.
            </p>
          </div>
          <button className="px-8 py-5 rounded-pill bg-primary text-secondary font-black text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-accent">
            Request Parts Now
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Service & Parts History Table */}
        <div className="lg:col-span-2 bg-white rounded-[40px] shadow-premium overflow-hidden border border-black/5">
          <div className="bg-secondary px-10 py-8 flex items-center justify-between">
            <div>
              <h4 className="m-0 text-white text-xl font-black tracking-tight uppercase italic">Service & Parts History</h4>
              <p className="text-white/30 text-[10px] font-black uppercase tracking-widest mt-1">Full Transaction Archive</p>
            </div>
            <button className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-primary hover:bg-white/10 transition-all">
               <History size={20} />
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-bg-main/50">
                  <th className="pl-10 py-5 text-[9px] uppercase text-text-muted font-black tracking-[0.3em] text-left">Protocol Type</th>
                  <th className="py-5 text-[9px] uppercase text-text-muted font-black tracking-[0.3em] text-left">Timestamp</th>
                  <th className="py-5 text-[9px] uppercase text-text-muted font-black tracking-[0.3em] text-left">Technician</th>
                  <th className="py-5 text-[9px] uppercase text-text-muted font-black tracking-[0.3em] text-left">System Status</th>
                  <th className="pr-10 py-5 text-right text-[9px] uppercase text-text-muted font-black tracking-[0.3em]">Value</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { type: 'AI Diagnostic Check', date: 'Apr 12, 2024', tech: 'Robert F.', status: 'COMPLETED', color: '#FFCA08', cost: '$120.00' },
                  { type: 'Brake Pad Replacement', date: 'Mar 05, 2024', tech: 'Cody F.', status: 'COMPLETED', color: '#43A047', cost: '$450.00' },
                  { type: 'Turbo Lubrication', date: 'Jan 20, 2024', tech: 'Esther H.', status: 'COMPLETED', color: '#43A047', cost: '$85.00' },
                  { type: 'Scheduled Maintenance', date: 'Dec 15, 2023', tech: 'John D.', status: 'COMPLETED', color: '#43A047', cost: '$240.00' },
                ].map((row, idx) => (
                  <tr key={idx} className="group hover:bg-bg-main/30 transition-colors">
                    <td className="pl-10 py-6 border-b border-black/5">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-primary shadow-lg group-hover:scale-110 transition-transform">
                          <Wrench size={16} />
                        </div>
                        <p className="font-black text-sm m-0 text-secondary tracking-tight leading-tight">{row.type}</p>
                      </div>
                    </td>
                    <td className="py-6 border-b border-black/5"><p className="text-[12px] text-text-muted m-0 font-bold uppercase tracking-tighter">{row.date}</p></td>
                    <td className="py-6 border-b border-black/5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-secondary text-primary text-[10px] flex items-center justify-center font-black ring-2 ring-white shadow-sm uppercase tracking-tighter">{row.tech[0]}</div>
                        <span className="text-xs font-black text-secondary tracking-tight uppercase">{row.tech}</span>
                      </div>
                    </td>
                    <td className="py-6 border-b border-black/5">
                      <span className="text-[9px] font-black px-4 py-1.5 rounded-pill tracking-widest border uppercase shadow-sm" style={{ color: row.color === '#FFCA08' ? '#111111' : row.color, backgroundColor: row.color === '#FFCA08' ? '#FFCA08' : `${row.color}15`, borderColor: `${row.color}30` }}>{row.status}</span>
                    </td>
                    <td className="pr-10 py-6 border-b border-black/5 text-right font-black text-secondary text-sm tracking-tight italic">{row.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-8 bg-bg-main/20 text-center">
            <button className="bg-transparent border-none text-secondary text-[11px] font-black cursor-pointer hover:text-primary tracking-[0.3em] uppercase flex items-center gap-3 mx-auto transition-colors">
              VIEW EXTENDED LOGS <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Right Sidebar: Vehicle Profile & Support */}
        <div className="flex flex-col gap-10">
          <div className="bg-white rounded-[40px] shadow-premium relative p-10 border border-black/5 overflow-hidden group">
            <div className="absolute top-0 left-0 right-0 h-2 bg-primary"></div>
            <div className="text-center">
              <div className="w-full h-48 bg-bg-main rounded-[30px] flex items-center justify-center mb-8 border border-black/5 shadow-inner overflow-hidden relative">
                <Car size={100} className="text-secondary/10 group-hover:scale-125 group-hover:rotate-6 transition-transform duration-700" />
                <div className="absolute top-6 left-6 px-4 py-2 rounded-pill bg-secondary text-primary text-[9px] font-black uppercase tracking-widest shadow-lg">
                  PRIMARY VEHICLE
                </div>
              </div>
              <h4 className="text-3xl font-black m-0 text-secondary tracking-tighter uppercase italic">Toyota Camry</h4>
              <p className="text-[10px] text-text-muted font-black mt-2 tracking-widest uppercase opacity-70">VIN: 5YJSA1E2XG...0912</p>
              
              <div className="grid grid-cols-2 gap-4 mt-10">
                <div className="bg-bg-main p-6 rounded-[25px] border border-black/5 shadow-sm hover:shadow-md transition-all">
                  <p className="m-0 text-[9px] font-black text-text-muted uppercase tracking-widest mb-1 opacity-60 italic">Model Year</p>
                  <p className="m-0 text-lg font-black text-secondary tracking-tight">2022</p>
                </div>
                <div className="bg-bg-main p-6 rounded-[25px] border border-black/5 shadow-sm hover:shadow-md transition-all">
                  <p className="m-0 text-[9px] font-black text-text-muted uppercase tracking-widest mb-1 opacity-60 italic">Colorway</p>
                  <p className="m-0 text-lg font-black text-secondary tracking-tight whitespace-nowrap">Pearl White</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-secondary rounded-[40px] text-white p-10 shadow-premium relative overflow-hidden group border border-white/5">
            <div className="absolute -right-6 -bottom-6 opacity-5 group-hover:scale-110 transition-transform duration-700 pointer-events-none">
              <ShieldCheck size={160} />
            </div>
            <div className="relative z-10">
              <h4 className="m-0 text-2xl font-black tracking-tighter uppercase italic leading-none">Need <br /> Technical Support?</h4>
              <p className="text-base text-white/40 my-6 font-medium leading-relaxed">Our expert technicians are available 24/7 for emergency roadside assistance and predictive diagnostics support.</p>
              <button className="w-full bg-primary text-secondary py-5 rounded-pill font-black text-[11px] uppercase tracking-[0.3em] shadow-accent hover:scale-105 transition-all transform active:scale-95 flex items-center justify-center gap-3">
                <Phone size={16} /> CALL SYSTEM HQ
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;
