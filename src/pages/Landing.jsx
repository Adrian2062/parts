import React from 'react';
import { 
  Package, Shield, Zap, Globe, ArrowRight, Play, Star, 
  CheckCircle2, ChevronRight, Phone, Mail, Share2, 
  Settings, Truck, Wrench, Activity, Search, LayoutGrid
} from 'lucide-react';
import heroBg from '../assets/landing_hero.png';

const Landing = ({ onGetStarted }) => {
  return (
    <div className="min-h-screen bg-secondary font-roboto overflow-x-hidden selection:bg-primary selection:text-secondary">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 h-[100px] z-[1000] px-12 flex items-center justify-between bg-secondary/80 backdrop-blur-xl border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-secondary shadow-accent">
            <Package size={26} strokeWidth={2.5} />
          </div>
          <h1 className="text-white text-3xl font-black tracking-tighter m-0 uppercase italic">XTRA <span className="text-primary">PARTS</span></h1>
        </div>

        <div className="hidden lg:flex items-center gap-10">
          {['Inventory', 'Services', 'Systems', 'About'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-[11px] font-black text-white/50 uppercase tracking-[0.3em] hover:text-primary transition-colors">{item}</a>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <button 
            onClick={onGetStarted}
            className="text-[11px] font-black text-white uppercase tracking-[0.2em] hover:text-primary transition-colors"
          >
            System Access
          </button>
          <button 
            onClick={onGetStarted}
            className="btn-primary"
          >
            Launch Terminal
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-[100px] px-12 overflow-hidden">
        {/* Real Hero Image Background */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Automotive Parts Warehouse" 
            className="w-full h-full object-cover opacity-30 grayscale hover:grayscale-0 transition-all duration-1000 scale-105 hover:scale-100"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/90 to-transparent"></div>
        </div>

        {/* Decorative background */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 rounded-full blur-[150px] -mr-[10%]"></div>
        
        {/* Large Watermark */}
        <div className="absolute top-1/2 right-[-5%] -translate-y-1/2 text-[30vw] font-black text-white/[0.02] select-none uppercase tracking-tighter leading-none whitespace-nowrap pointer-events-none italic">
          PRECISION
        </div>

        <div className="container mx-auto relative z-10 grid lg:grid-cols-2 gap-20 items-center">
          <div className="animate-in fade-in slide-in-from-left-10 duration-1000">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
              <p className="text-[11px] font-black text-primary uppercase tracking-[0.4em] m-0">Advanced Inventory Protocol</p>
            </div>
            <h2 className="text-7xl lg:text-8xl font-black text-white m-0 tracking-tighter uppercase italic leading-[0.9]">
              DOMINATE THE <br /> 
              <span className="text-primary underline decoration-primary/20 underline-offset-[16px]">INVENTORY</span> <br />
              PIPELINE.
            </h2>
            <p className="text-white/40 text-lg font-medium mt-10 max-w-[500px] leading-relaxed">
              The definitive platform for vehicle parts retail and service center management. Precision engineering meets high-velocity stock control.
            </p>
            
            <div className="flex flex-wrap gap-6 mt-12">
              <button className="btn-primary flex items-center gap-3 py-6 px-10 text-sm" onClick={onGetStarted}>
                Explore Parts Catalog <ArrowRight size={20} />
              </button>
              <button className="flex items-center gap-4 px-10 py-6 rounded-pill border border-white/10 text-white text-xs font-black uppercase tracking-[0.2em] hover:bg-white/5 transition-all">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-secondary">
                  <Play size={14} fill="currentColor" />
                </div>
                System Overview
              </button>
            </div>

            <div className="flex items-center gap-12 mt-16 pt-10 border-t border-white/5">
              <div>
                <h4 className="text-4xl font-black text-white m-0 italic">50K<span className="text-primary">+</span></h4>
                <p className="text-[10px] text-white/30 font-black uppercase tracking-widest mt-1">SKU Inventory</p>
              </div>
              <div>
                <h4 className="text-4xl font-black text-white m-0 italic">100<span className="text-primary">%</span></h4>
                <p className="text-[10px] text-white/30 font-black uppercase tracking-widest mt-1">Stock Accuracy</p>
              </div>
              <div>
                <h4 className="text-4xl font-black text-white m-0 italic">AI<span className="text-primary">+</span></h4>
                <p className="text-[10px] text-white/30 font-black uppercase tracking-widest mt-1">Predictive Logs</p>
              </div>
            </div>
          </div>

          <div className="relative animate-in fade-in slide-in-from-right-10 duration-1000 delay-300">
            <div className="relative z-20 hover:scale-105 transition-transform duration-700 cursor-pointer">
               <div className="bg-primary/10 rounded-[60px] aspect-[4/3] flex items-center justify-center border border-primary/20 backdrop-blur-3xl overflow-hidden group relative">
                  <img 
                    src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2000&auto=format&fit=crop" 
                    alt="OS Dashboard Preview" 
                    className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-80 transition-all duration-700 group-hover:scale-105 mix-blend-overlay"
                  />
                  <Settings size={300} className="text-primary/20 absolute -right-20 -bottom-20 rotate-12 transition-all duration-700 group-hover:scale-110" />
                  <div className="relative z-10 text-center bg-black/40 p-8 rounded-3xl backdrop-blur-md border border-white/10 group-hover:bg-black/60 transition-colors">
                    <LayoutGrid size={80} className="text-primary mx-auto mb-4 group-hover:rotate-90 transition-transform duration-700" />
                    <p className="text-[10px] font-black text-white uppercase tracking-[0.5em] m-0">XTRA INVENTORY OS v4.0</p>
                  </div>
               </div>
            </div>
            
            {/* Floating stats card */}
            <div className="absolute -left-10 bottom-10 z-30 bg-white p-6 rounded-[30px] shadow-accent animate-bounce-slow">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-secondary text-primary flex items-center justify-center">
                  <Activity size={24} />
                </div>
                <div>
                  <p className="text-[9px] font-black text-text-muted uppercase tracking-widest m-0 leading-none mb-1">Stock Status</p>
                  <p className="text-lg font-black text-secondary m-0 leading-none tracking-tighter uppercase italic">OPTIMIZED</p>
                </div>
              </div>
            </div>

            <div className="absolute -right-5 top-10 z-30 bg-secondary border border-white/10 p-6 rounded-[30px] shadow-2xl backdrop-blur-xl">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary text-secondary flex items-center justify-center">
                  <Truck size={24} />
                </div>
                <div>
                  <p className="text-[9px] font-black text-white/40 uppercase tracking-widest m-0 leading-none mb-1">Global Logistics</p>
                  <p className="text-lg font-black text-white m-0 leading-none tracking-tighter uppercase italic">50+ VENDORS</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="services" className="py-32 px-12 bg-[#0d0d0d] relative overflow-hidden">
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-24">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
              <p className="text-[11px] font-black text-primary uppercase tracking-[0.4em] m-0">Core Ecosystem</p>
            </div>
            <h2 className="text-5xl font-black text-white m-0 tracking-tighter uppercase italic">The Xtra <span className="text-primary underline decoration-primary/20 underline-offset-[12px]">Standard</span></h2>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              { title: 'Inventory Intel', desc: 'Real-time stock monitoring with automated threshold alerts and vendor syncing.', icon: Package, color: 'bg-primary' },
              { title: 'Service Engine', desc: 'Complete vehicle service lifecycle management from booking to predictive maintenance.', icon: Wrench, color: 'bg-white' },
              { title: 'Global Sourcing', desc: 'Direct neural link to 50+ international part vendors for instant procurement.', icon: Globe, color: 'bg-primary' },
            ].map((feature, idx) => (
              <div key={idx} className="bg-white/5 border border-white/5 p-12 rounded-[40px] hover:bg-white/[0.08] transition-all group cursor-pointer hover:-translate-y-2">
                <div className={`w-16 h-16 rounded-[20px] ${feature.color} flex items-center justify-center text-secondary mb-10 shadow-lg group-hover:scale-110 transition-transform`}>
                  <feature.icon size={32} />
                </div>
                <h4 className="text-2xl font-black text-white mb-4 tracking-tight uppercase italic">{feature.title}</h4>
                <p className="text-white/40 text-sm font-medium leading-relaxed mb-10">{feature.desc}</p>
                <button className="flex items-center gap-3 text-[10px] font-black text-primary uppercase tracking-widest group-hover:translate-x-2 transition-transform">
                  System Protocol <ChevronRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Parts Teaser Section */}
      <section id="inventory" className="py-32 px-12 relative overflow-hidden">
        <div className="absolute top-1/2 left-0 w-full h-1/2 bg-primary/5 rounded-full blur-[150px] pointer-events-none"></div>
        
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                <p className="text-[11px] font-black text-primary uppercase tracking-[0.4em] m-0">Critical Stock</p>
              </div>
              <h2 className="text-5xl font-black text-white m-0 tracking-tighter uppercase italic leading-none">Precision <br /><span className="text-primary underline decoration-primary/20 underline-offset-[12px]">Automotive Parts</span></h2>
            </div>
            <button className="px-10 py-5 rounded-pill bg-white/5 border border-white/10 text-white text-[11px] font-black uppercase tracking-[0.2em] flex items-center gap-3 hover:bg-primary hover:text-secondary hover:border-primary transition-all shadow-lg">
              View Full Catalog <ArrowRight size={18} />
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'TITAN TURBO-X', class: 'ENGINE COMPONENT', price: '1,250', stock: '12', img: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1000&q=80' },
              { name: 'NEURO-BRAKE S2', class: 'SAFETY SYSTEM', price: '850', stock: '45', img: 'https://images.unsplash.com/photo-1617469165786-8007eda3caa7?auto=format&fit=crop&w=1000&q=80' },
              { name: 'QUANTUM SUSPENSION', class: 'CHASSIS MODULE', price: '2,180', stock: '8', img: 'https://images.unsplash.com/photo-1605342129532-61361c470876?auto=format&fit=crop&w=1000&q=80' },
            ].map((part, idx) => (
              <div key={idx} className="bg-white rounded-[40px] overflow-hidden shadow-premium group">
                <div className="h-64 bg-bg-main relative flex items-center justify-center overflow-hidden">
                  <img src={part.img} alt={part.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90" />
                  <div className="absolute inset-0 bg-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute top-6 left-6 px-4 py-2 rounded-pill bg-secondary text-primary text-[9px] font-black uppercase tracking-widest shadow-lg z-10">
                    {part.class}
                  </div>
                </div>
                <div className="p-10">
                  <div className="flex justify-between items-start mb-8">
                    <div>
                      <h4 className="text-2xl font-black text-secondary tracking-tight uppercase italic m-0">{part.name}</h4>
                      <div className="flex items-center gap-1 text-primary mt-1">
                        <Star size={12} fill="currentColor" />
                        <Star size={12} fill="currentColor" />
                        <Star size={12} fill="currentColor" />
                        <Star size={12} fill="currentColor" />
                        <Star size={12} fill="currentColor" />
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[9px] font-black text-text-muted uppercase tracking-widest m-0 mb-1">Unit Price</p>
                      <p className="text-2xl font-black text-secondary tracking-tighter m-0">${part.price}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="flex items-center gap-2 text-[10px] font-black text-text-muted uppercase tracking-widest">
                      <LayoutGrid size={14} className="text-primary" /> Stock: {part.stock}
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-black text-text-muted uppercase tracking-widest">
                      <Shield size={14} className="text-primary" /> Certified
                    </div>
                  </div>

                  <button className="w-full btn-secondary flex items-center justify-center gap-3 py-5" onClick={onGetStarted}>
                    Initiate Procurement <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-12">
        <div className="container mx-auto">
          <div className="bg-yellow-gradient rounded-[60px] p-20 text-center relative overflow-hidden shadow-accent">
            <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none">
               <Settings size={800} className="absolute -right-40 -bottom-20 rotate-12" />
            </div>
            
            <div className="relative z-10 max-w-[800px] mx-auto">
              <h2 className="text-6xl lg:text-7xl font-black text-secondary m-0 tracking-tighter uppercase italic leading-[0.9] mb-10">
                OPTIMIZE YOUR <br /> <span className="text-white underline decoration-white/30 underline-offset-[16px]">OPERATIONS</span>
              </h2>
              <p className="text-secondary/70 text-lg font-medium leading-relaxed mb-12">
                Join the network of high-efficiency service centers. Streamline your inventory, manage your staff, and delight your customers with AI-powered foresight.
              </p>
              <div className="flex flex-wrap justify-center gap-6">
                <button className="px-12 py-6 rounded-pill bg-secondary text-primary font-black uppercase tracking-[0.3em] text-xs shadow-2xl hover:scale-105 transition-all" onClick={onGetStarted}>
                  Register Service Center
                </button>
                <button className="px-12 py-6 rounded-pill border-2 border-secondary/20 text-secondary font-black uppercase tracking-[0.3em] text-xs hover:bg-secondary/5 transition-all" onClick={onGetStarted}>
                  Operational Login
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-12 border-t border-white/5 bg-[#0d0d0d]">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-20 mb-20">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-secondary shadow-accent">
                  <Package size={26} strokeWidth={2.5} />
                </div>
                <h1 className="text-white text-3xl font-black tracking-tighter m-0 uppercase italic">XTRA <span className="text-primary">PARTS</span></h1>
              </div>
              <p className="text-white/30 text-sm font-medium leading-relaxed max-w-[400px]">
                The world's premier automotive inventory ecosystem. Redefining parts retail through elite stock management and predictive AI technology.
              </p>
              <div className="flex gap-6 mt-10">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-primary hover:border-primary transition-all cursor-pointer">
                  <Share2 size={20} />
                </div>
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-primary hover:border-primary transition-all cursor-pointer">
                  <Globe size={20} />
                </div>
              </div>
            </div>

            <div>
              <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-8">Inventory Protocols</p>
              <ul className="list-none p-0 space-y-4">
                {['Stock Directory', 'Operational Hub', 'Security Policy', 'Strategic Vendors'].map(item => (
                  <li key={item}><a href="#" className="text-xs font-black text-white/40 uppercase tracking-widest hover:text-white transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-8">Support Hubs</p>
              <ul className="list-none p-0 space-y-4">
                <li className="flex items-center gap-3 text-xs font-black text-white/40 uppercase tracking-widest">
                  <Phone size={14} className="text-primary" /> +1 800 XTRA-PART
                </li>
                <li className="flex items-center gap-3 text-xs font-black text-white/40 uppercase tracking-widest">
                  <Mail size={14} className="text-primary" /> system@xtraparts.com
                </li>
                <li className="flex items-center gap-3 text-xs font-black text-white/40 uppercase tracking-widest">
                  <Globe size={14} className="text-primary" /> Digital HQ, Global
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-10 border-t border-white/5">
            <p className="text-[10px] font-black text-white/20 uppercase tracking-widest m-0">© 2026 XTRA PARTS GLOBAL OPERATIONS. ALL PROTOCOLS RESERVED.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
