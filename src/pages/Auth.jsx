import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, ShieldCheck, User, Users, Briefcase, ChevronRight, Zap } from 'lucide-react';

const Auth = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [selectedRole, setSelectedRole] = useState('admin'); // admin, staff, customer

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin({ email, role: selectedRole });
  };

  const roles = [
    { id: 'admin', label: 'Admin', icon: ShieldCheck, desc: 'Full System Control' },
    { id: 'staff', label: 'Staff', icon: Briefcase, desc: 'Operational Access' },
    { id: 'customer', label: 'Customer', icon: Users, desc: 'Self-Service Hub' }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary font-roboto relative overflow-hidden">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/login_mechanical_tech_detail_1777439479557.png" 
          alt="Technical Detail" 
          className="w-full h-full object-cover opacity-20 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/80 to-transparent"></div>
      </div>

      {/* Decorative Circles */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px]"></div>

      <div className="container max-w-6xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-20 items-center">
        {/* Brand Info */}
        <div className="hidden lg:block animate-in fade-in slide-in-from-left-10 duration-1000">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 rounded-3xl bg-primary flex items-center justify-center text-secondary shadow-accent">
              <Zap size={32} strokeWidth={2.5} />
            </div>
            <h1 className="text-white text-5xl font-black tracking-tighter m-0 uppercase italic leading-none">XTRA <span className="text-primary italic">PARTS</span></h1>
          </div>
          <h2 className="text-6xl font-black text-white m-0 tracking-tighter uppercase italic leading-[0.9] mb-10">
            SECURE <br /> <span className="text-primary underline decoration-primary/20 underline-offset-[16px]">IDENTITY</span> <br /> GATEWAY
          </h2>
          <p className="text-white/40 text-lg font-medium leading-relaxed max-w-[500px] mb-12">
            Access the global automotive inventory network. Authenticate your credentials to manage parts, synchronize logistics, and monitor predictive diagnostics.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary">
                <ShieldCheck size={20} />
              </div>
              <p className="text-sm font-black text-white/60 uppercase tracking-widest m-0 italic">Encrypted Connection Active</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary">
                <Users size={20} />
              </div>
              <p className="text-sm font-black text-white/60 uppercase tracking-widest m-0 italic">Multi-Role Protocol Management</p>
            </div>
          </div>
        </div>

        {/* Auth Card */}
        <div className="bg-white/10 backdrop-blur-3xl p-12 rounded-[50px] border border-white/10 shadow-2xl animate-in fade-in slide-in-from-right-10 duration-1000">
          <div className="text-center mb-10">
            <h3 className="text-3xl font-black text-white m-0 tracking-tighter uppercase italic leading-none mb-4">
              {isLogin ? 'Initialize Session' : 'Create Identity'}
            </h3>
            {isLogin && <p className="text-white/40 text-xs font-black uppercase tracking-[0.2em] m-0">Select Operational Role</p>}
          </div>

          {/* Role Selection */}
          {isLogin && (
            <div className="grid grid-cols-3 gap-4 mb-10">
              {roles.map((role) => (
                <button
                  key={role.id}
                  onClick={() => setSelectedRole(role.id)}
                  className={`flex flex-col items-center gap-3 p-5 rounded-[30px] border transition-all duration-300 group ${
                    selectedRole === role.id 
                    ? 'bg-primary border-primary shadow-accent' 
                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                  }`}
                >
                  <role.icon size={24} className={selectedRole === role.id ? 'text-secondary' : 'text-white/40 group-hover:text-primary'} />
                  <span className={`text-[10px] font-black uppercase tracking-widest ${selectedRole === role.id ? 'text-secondary' : 'text-white/40'}`}>
                    {role.label}
                  </span>
                </button>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative group">
              <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-primary transition-colors" size={20} />
              <input 
                type="email" 
                placeholder="OPERATIONAL EMAIL" 
                className="w-full bg-white/5 border border-white/10 rounded-pill py-5 pl-16 pr-8 text-white font-black text-xs tracking-widest focus:outline-none focus:border-primary focus:bg-white/10 transition-all placeholder:text-white/10 uppercase"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            
            <div className="relative group">
              <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-primary transition-colors" size={20} />
              <input 
                type="password" 
                placeholder="ACCESS KEYCODE" 
                className="w-full bg-white/5 border border-white/10 rounded-pill py-5 pl-16 pr-8 text-white font-black text-xs tracking-widest focus:outline-none focus:border-primary focus:bg-white/10 transition-all placeholder:text-white/10 uppercase"
                required
              />
            </div>

            <button className="w-full btn-primary flex items-center justify-center gap-3 py-6 shadow-accent mt-8 group">
              {isLogin ? 'Authenticate Protocol' : 'Initialize Identity'} <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </form>

          <div className="mt-10 text-center">
            <button 
              onClick={() => {
                const newIsLogin = !isLogin;
                setIsLogin(newIsLogin);
                if (!newIsLogin) setSelectedRole('customer');
              }}
              className="text-[10px] font-black text-white/40 hover:text-primary uppercase tracking-[0.3em] transition-colors"
            >
              {isLogin ? "Request Access Authorization" : "Already Authenticated? Login"}
            </button>
          </div>

          <div className="mt-12 flex items-center justify-center gap-6 pt-10 border-t border-white/5">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></div>
              <span className="text-[9px] font-black text-white/20 uppercase tracking-widest">Server: Online</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
              <span className="text-[9px] font-black text-white/20 uppercase tracking-widest">SSL: Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
