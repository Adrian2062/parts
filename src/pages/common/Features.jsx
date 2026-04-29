import React from 'react';
import { 
  ShieldCheck, Users, Package, FileText, TrendingUp, 
  Search, Mail, UserPlus, Calendar, History, 
  Zap, Bell, Award, CheckCircle2, Star, Briefcase,
  Monitor, Cpu, CreditCard, Clock, ChevronRight
} from 'lucide-react';

const FeatureCard = ({ title, features, icon: Icon, color, delay }) => (
  <div className={`bg-white rounded-[40px] p-10 shadow-premium border border-black/5 flex flex-col gap-8 transition-all duration-500 hover:-translate-y-2 group animate-in fade-in slide-in-from-bottom-10 delay-[${delay}ms]`}>
    <div className={`w-20 h-20 rounded-[30px] ${color} flex items-center justify-center text-secondary shadow-lg group-hover:scale-110 transition-transform duration-500`}>
      <Icon size={36} />
    </div>
    <div>
      <h3 className="text-3xl font-black text-secondary m-0 tracking-tighter uppercase italic leading-none mb-6">{title}</h3>
      <ul className="list-none p-0 space-y-4">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-3">
            <div className="mt-1">
              <CheckCircle2 size={16} className="text-primary" />
            </div>
            <p className="text-[13px] font-medium text-text-muted leading-relaxed m-0">{feature}</p>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const Features = () => {
  return (
    <div className="pb-20 animate-in fade-in duration-500">
      {/* Strategic Header */}
      <div className="bg-secondary rounded-[40px] p-12 mb-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-2/3 h-full bg-primary/5 rounded-full blur-[120px] -mr-[10%]"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
            <p className="text-[11px] font-black text-primary uppercase tracking-[0.4em] m-0">System Capabilities</p>
          </div>
          <h2 className="text-5xl lg:text-6xl font-black text-white m-0 tracking-tighter uppercase italic leading-[0.9]">
            VEHICLE PARTS & <br /> 
            <span className="text-primary underline decoration-primary/20 underline-offset-[16px]">INVENTORY MANAGEMENT</span> <br />
            SYSTEM
          </h2>
          <p className="text-white/40 text-lg font-medium mt-10 max-w-[700px] leading-relaxed">
            A comprehensive ecosystem designed to streamline automotive services, retail operations, and financial integrity through high-velocity technology and role-specific intelligence.
          </p>
        </div>
      </div>

      {/* Role-Based Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-20">
        <FeatureCard 
          title="Admin Control" 
          features={[
            "Highest level of system-wide administrative authority",
            "Personnel registration and operational role allocation",
            "Full Vendor ecosystem management (Strategic CRUD)",
            "Global Inventory oversight and catalog maintenance",
            "Automated financial intelligence and reporting (Daily/Monthly/Yearly)",
            "Procurement pipeline and purchase invoice generation"
          ]}
          icon={ShieldCheck} 
          color="bg-primary"
          delay="100"
        />
        <FeatureCard 
          title="Staff Operations" 
          features={[
            "Real-time client registration and vehicle data logging",
            "High-velocity parts sales and digital invoice generation",
            "Full access to client history and technical service logs",
            "Multi-vector search (ID, Phone, Name, License Plate)",
            "Strategic reporting (Top spenders, Regulars, Credit status)",
            "Digital transmission of invoices via encrypted email"
          ]}
          icon={Briefcase} 
          color="bg-white"
          delay="200"
        />
        <FeatureCard 
          title="Customer Core" 
          features={[
            "Self-onboarding and profile/fleet management",
            "Direct service appointment synchronization",
            "Public feedback and review submission protocols",
            "Specialized procurement requests for dormant stock",
            "Transparent access to full service and purchase archives",
            "AI-Powered predictive failure alerts and usage analysis"
          ]}
          icon={Users} 
          color="bg-primary"
          delay="300"
        />
      </div>

      {/* Intelligence & Rewards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="bg-bg-main rounded-[40px] p-12 border border-black/5 flex flex-col md:flex-row gap-10 items-center">
          <div className="w-24 h-24 rounded-full bg-secondary flex items-center justify-center text-primary shadow-lg flex-shrink-0">
            <Cpu size={40} className="animate-pulse" />
          </div>
          <div>
            <h4 className="text-2xl font-black text-secondary m-0 tracking-tight uppercase italic mb-4">Automated Intelligence</h4>
            <p className="text-text-muted text-sm font-medium leading-relaxed m-0">
              The system proactively monitors thresholds: <br />
              <span className="text-secondary font-black">• Low Stock Alert:</span> Instant Admin notification when units fall below 10. <br />
              <span className="text-secondary font-black">• Credit Recovery:</span> Automated email signals for balances overdue by 30+ days.
            </p>
          </div>
        </div>

        <div className="bg-yellow-gradient rounded-[40px] p-12 shadow-accent flex flex-col md:flex-row gap-10 items-center">
          <div className="w-24 h-24 rounded-full bg-secondary flex items-center justify-center text-primary shadow-lg flex-shrink-0">
            <Award size={40} />
          </div>
          <div>
            <h4 className="text-2xl font-black text-secondary m-0 tracking-tight uppercase italic mb-4">Loyalty Ecosystem</h4>
            <p className="text-secondary/70 text-sm font-medium leading-relaxed m-0">
              Strategic rewards for elite spenders: <br />
              <span className="text-secondary font-black italic uppercase tracking-widest">• Premium Tier:</span> 10% instant discount applied to any single purchase protocol exceeding <span className="text-white font-black underline underline-offset-4 decoration-white/30">$5,000</span>.
            </p>
          </div>
        </div>
      </div>
      
      {/* Call to Action */}
      <div className="mt-20 p-16 rounded-[50px] bg-secondary text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 blur-[80px]"></div>
        <div className="relative z-10">
          <h2 className="text-4xl font-black text-white m-0 tracking-tighter uppercase italic mb-6">Ready to Experience the <span className="text-primary">Xtra Drive</span>?</h2>
          <p className="text-white/40 text-sm font-medium mb-10 max-w-[600px] mx-auto">Access your operational terminal or join the elite fleet today to unlock the full potential of our automotive management ecosystem.</p>
          <button className="btn-primary flex items-center gap-3 mx-auto py-5 px-12 group">
            Access Portal <ChevronRight size={20} className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Features;
