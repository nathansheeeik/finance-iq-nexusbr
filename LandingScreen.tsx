
import React, { useEffect, useState } from 'react';
import { 
  BrainCircuit, 
  ShieldCheck, 
  Zap, 
  Key, 
  Lock,
  Users,
  LayoutDashboard,
  Globe,
  Server,
  ArrowUpRight
} from 'lucide-react';

interface LandingScreenProps {
  onStart: () => void;
  onGoogleLogin: () => void;
  onMasterAccess: (code: string) => void;
  isLive?: boolean;
}

const LandingScreen: React.FC<LandingScreenProps> = ({ onStart, onGoogleLogin, onMasterAccess, isLive = false }) => {
  const [showMasterInput, setShowMasterInput] = useState(false);
  const [masterCode, setMasterCode] = useState('');
  const [userCount, setUserCount] = useState(1542);

  useEffect(() => {
    if (isLive) {
      const interval = setInterval(() => {
        setUserCount(prev => prev + (Math.random() > 0.6 ? 1 : Math.random() > 0.4 ? -1 : 0));
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isLive]);

  const handleMasterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onMasterAccess(masterCode);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden selection:bg-blue-500 selection:text-white font-sans relative">
      {/* Background FX */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[70%] h-[70%] bg-blue-600/10 blur-[180px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[60%] h-[60%] bg-indigo-600/10 blur-[180px] rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
      </div>

      <header className="relative z-50 px-8 py-8 flex justify-between items-center max-w-full mx-auto border-b border-white/5 bg-slate-950/20 backdrop-blur-md">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-600 p-2.5 rounded-2xl shadow-lg shadow-blue-500/20">
            <BrainCircuit size={28} className="text-white" />
          </div>
          <span className="text-2xl font-black tracking-tighter italic">FinanceIQ</span>
        </div>

        <div className="flex items-center gap-4">
          <div className={`hidden lg:flex items-center gap-3 px-4 py-2 border rounded-full transition-all ${isLive ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-slate-800 border-slate-700'}`}>
             <div className={`w-2 h-2 rounded-full ${isLive ? 'bg-emerald-500 animate-pulse' : 'bg-slate-500'}`}></div>
             <span className={`text-[10px] font-black uppercase tracking-widest ${isLive ? 'text-emerald-400' : 'text-slate-500'}`}>
               {isLive ? 'PRODUCTION LIVE' : 'STAGING MODE'}
             </span>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={onStart} className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-blue-400/20 shadow-lg shadow-blue-600/20 transition-all flex items-center gap-2">
              <Users size={16} />
              Área do Afiliado
            </button>
            <button onClick={() => setShowMasterInput(!showMasterInput)} className="p-3 text-slate-500 hover:text-amber-500 transition-colors bg-white/5 rounded-2xl border border-white/5">
              <Key size={20} />
            </button>
          </div>
        </div>
      </header>

      {showMasterInput && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-white/5 border border-white/10 p-10 rounded-[48px] shadow-2xl max-w-sm w-full text-center">
            <div className="bg-amber-500/20 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-8 text-amber-500 border border-amber-500/30">
              <Lock size={40} />
            </div>
            <h3 className="text-2xl font-black italic tracking-tighter uppercase mb-4 text-white">Nexus Master Core</h3>
            <form onSubmit={handleMasterSubmit} className="space-y-4">
              <input type="password" placeholder="MASTER_CODE" value={masterCode} onChange={(e) => setMasterCode(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-center text-xl font-black tracking-[0.4em] text-blue-400 focus:border-amber-500 outline-none transition-all" />
              <button type="submit" className="w-full bg-amber-500 text-slate-950 font-black py-5 rounded-2xl uppercase tracking-widest shadow-xl shadow-amber-500/20 hover:scale-105 active:scale-95 transition-all">Acessar Sistema</button>
              <button type="button" onClick={() => setShowMasterInput(false)} className="text-[10px] text-slate-500 font-black uppercase tracking-widest hover:text-white pt-4">Fechar</button>
            </form>
          </div>
        </div>
      )}

      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32 flex flex-col items-center">
        <div className="text-center space-y-10 max-w-5xl animate-in fade-in slide-in-from-top-12 duration-1000">
          <div className="inline-flex items-center gap-3 bg-blue-600/10 border border-blue-500/20 px-6 py-3 rounded-full text-blue-400 text-[11px] font-black uppercase tracking-[0.4em]">
            <Server size={16} className="text-blue-500" />
            {isLive ? 'SYSTEM STATUS: OPTIMAL • REAL-TIME DATA ACTIVE' : 'SYSTEM STATUS: STBY • DEV BUILD'}
          </div>
          
          <h1 className="text-7xl md:text-9xl font-black leading-none tracking-tighter italic uppercase">
            Dados São <br/> <span className="text-blue-500">Capital.</span>
          </h1>
          
          <p className="text-2xl text-slate-400 leading-relaxed font-medium max-w-3xl mx-auto">
            A central de inteligência bancária que analisa cada centavo e multiplica seu capital com o <span className="text-white font-bold">Protocolo Nexus Alpha.</span>
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-10">
             <button onClick={onStart} className="group relative px-12 py-7 bg-white text-slate-950 rounded-[32px] font-black uppercase tracking-[0.2em] shadow-2xl hover:scale-105 transition-all flex items-center gap-4 overflow-hidden">
                <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                <LayoutDashboard size={24} className="relative z-10 group-hover:text-white transition-colors" />
                <span className="relative z-10 group-hover:text-white transition-colors">Abrir Meu Painel</span>
                <div className="absolute top-0 right-0 p-1 bg-amber-500 text-[8px] font-bold uppercase tracking-widest text-slate-950 rounded-bl-xl group-hover:bg-white">Elite Access</div>
             </button>
             
             <div className="flex items-center gap-3 px-8 py-7 bg-white/5 border border-white/10 backdrop-blur-md rounded-[32px]">
                <Users size={20} className="text-blue-500" />
                <div className="text-left">
                   <p className="text-xl font-black">{isLive ? userCount.toLocaleString() : '---'}</p>
                   <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Usuários Conectados</p>
                </div>
             </div>
          </div>
        </div>

        <div className="mt-32 w-full grid grid-cols-1 md:grid-cols-3 gap-10">
           {[
             { title: "Inteligência Bancária", desc: "Controle todas as suas contas em uma interface de elite unificada via Gemini Pro.", icon: Globe, color: "text-blue-400" },
             { title: "Robô de Rendimento", desc: "Acompanhe o crescimento autônomo do seu capital 24 horas por dia.", icon: Zap, color: "text-amber-400" },
             { title: "Liquidez PIX", desc: "Retire seus lucros de forma instantânea através do gateway prioritário.", icon: ArrowUpRight, color: "text-emerald-400" }
           ].map((prop, i) => (
             <div key={i} className="bg-white/5 backdrop-blur-md border border-white/10 p-12 rounded-[56px] flex flex-col items-center text-center gap-6 hover:bg-white/10 transition-all group">
                <div className={`p-6 rounded-[28px] bg-white/5 ${prop.color} group-hover:scale-110 transition-transform shadow-3xl`}>
                   <prop.icon size={44} />
                </div>
                <div>
                   <h4 className="text-2xl font-black italic tracking-tighter uppercase mb-4">{prop.title}</h4>
                   <p className="text-sm text-slate-500 font-medium leading-relaxed">{prop.desc}</p>
                </div>
             </div>
           ))}
        </div>
      </main>

      <footer className="relative z-10 bg-slate-950/90 backdrop-blur-3xl border-t border-white/5 py-20 px-8">
         <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-16">
            <div className="flex flex-col items-center lg:items-start gap-4">
              <div className="flex items-center space-x-2">
                <div className="bg-blue-600/20 p-2 rounded-xl border border-blue-500/20">
                  <BrainCircuit size={24} className="text-blue-400" />
                </div>
                <span className="text-2xl font-black tracking-tighter italic">FinanceIQ</span>
              </div>
              <p className="text-[11px] text-slate-600 font-bold uppercase tracking-[0.3em]">Operação Global Nexus Infrastructure • © {new Date().getFullYear()}</p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-12 text-[11px] font-black text-slate-500 uppercase tracking-widest">
               <a href="#" className="hover:text-white transition-colors">Segurança</a>
               <a href="#" className="hover:text-white transition-colors">Auditoria Externa</a>
               <a href="#" className="hover:text-white transition-colors">API Endpoint</a>
            </div>

            <div className="flex items-center gap-4 px-6 py-3 bg-white/5 border border-white/5 rounded-2xl">
               <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${isLive ? 'bg-emerald-500 animate-pulse' : 'bg-slate-500'}`}></div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Network: {isLive ? 'Stable' : 'Dev Mode'}</span>
               </div>
            </div>
         </div>
      </footer>
    </div>
  );
};

export default LandingScreen;
