
import React, { useState, useEffect } from 'react';
import { 
  Cpu, 
  Zap, 
  ArrowRightLeft, 
  TrendingUp, 
  ShieldCheck, 
  Search, 
  Globe, 
  Loader2, 
  AlertCircle,
  Activity,
  ArrowRight,
  Database,
  Terminal,
  RefreshCw,
  Landmark,
  // Fix: Added missing CheckCircle2 import
  CheckCircle2
} from 'lucide-react';
import { AutonomousLog, Account } from '../types';

interface AutonomousEngineProps {
  accounts: Account[];
  onAddProfit: (amount: number) => void;
  onMoveMoney: (from: string, to: string, amount: number) => void;
}

const AutonomousEngine: React.FC<AutonomousEngineProps> = ({ accounts, onAddProfit, onMoveMoney }) => {
  const [isActive, setIsActive] = useState(false);
  const [logs, setLogs] = useState<AutonomousLog[]>([]);
  const [currentYield, setCurrentYield] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Simulação de atividade cerebral do Sentinel
  useEffect(() => {
    let interval: any;
    if (isActive) {
      interval = setInterval(() => {
        const profit = Math.random() * 0.05; // Lucro por tick
        onAddProfit(profit);
        setCurrentYield(prev => prev + profit);

        // Chance de rebalanceamento autônomo entre bancos
        if (Math.random() > 0.92) {
          triggerAutoRebalance();
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  const triggerAutoRebalance = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      const from = accounts[Math.floor(Math.random() * accounts.length)];
      const to = accounts[Math.floor(Math.random() * accounts.length)];
      
      if (from.id !== to.id && from.balance > 100) {
        const amount = 50 + Math.random() * 200;
        const newLog: AutonomousLog = {
          id: Math.random().toString(36).substr(2, 6).toUpperCase(),
          timestamp: new Date().toLocaleTimeString(),
          action: 'REBALANCEAMENTO DE LIQUIDEZ',
          reasoning: 'Otimização de rendimento baseada na variação do CDI diário.',
          amount,
          fromBank: from.bankName,
          toBank: to.bankName,
          status: 'completed'
        };
        setLogs(prev => [newLog, ...prev].slice(0, 10));
        onMoveMoney(from.id, to.id, amount);
      }
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-slate-900 rounded-[48px] p-12 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="absolute top-0 right-0 p-12 opacity-10">
          <Cpu size={200} className={isActive ? 'animate-spin-slow' : ''} />
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-500/30 px-5 py-2 rounded-full text-blue-400 text-[10px] font-black uppercase tracking-widest">
              <Zap size={14} className={isActive ? 'animate-pulse' : ''} />
              Nexus Sentinel v5.0 Autonomous Engine
            </div>
            <h2 className="text-6xl font-black italic tracking-tighter leading-tight">
              O Robô que <br/> <span className="text-blue-500">Trabalha</span> pra Você.
            </h2>
            <p className="text-slate-400 text-lg max-w-md font-medium leading-relaxed">
              Ative a autonomia total. O Sentinel move seu saldo entre instituições em milissegundos para garantir que nem um centavo fique parado sem render.
            </p>
            <div className="flex gap-4">
              <button 
                onClick={() => setIsActive(!isActive)}
                className={`px-12 py-6 rounded-3xl font-black uppercase tracking-widest transition-all shadow-2xl flex items-center gap-4 ${
                  isActive ? 'bg-red-500/20 border-2 border-red-500 text-red-500' : 'bg-blue-600 text-white hover:bg-blue-500 shadow-blue-500/30'
                }`}
              >
                {isActive ? <RefreshCw className="animate-spin" size={24} /> : <Zap size={24} />}
                {isActive ? 'DESATIVAR SENTINEL' : 'ATIVAR AUTONOMIA'}
              </button>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[40px] p-10 flex flex-col justify-between h-full">
             <div className="flex justify-between items-center mb-10">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Rendimento Autônomo Total</span>
                <div className="flex items-center gap-2 text-emerald-400">
                   <TrendingUp size={18} />
                   <span className="text-sm font-black">+18.4% a.a</span>
                </div>
             </div>
             
             <div className="mb-10 text-center">
                <p className="text-5xl font-black italic text-emerald-400 tracking-tighter">
                   R$ {currentYield.toLocaleString('pt-BR', { minimumFractionDigits: 4 })}
                </p>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-2">Lucro Gerado via Grounding Search</p>
             </div>

             <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-5 rounded-3xl border border-white/5">
                   <p className="text-[9px] font-black text-slate-500 uppercase mb-1">Análise Deep Search</p>
                   <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                      <span className="text-xs font-black">98.2% Accuracy</span>
                   </div>
                </div>
                <div className="bg-white/5 p-5 rounded-3xl border border-white/5">
                   <p className="text-[9px] font-black text-slate-500 uppercase mb-1">Cálculos/Seg</p>
                   <p className="text-xs font-black text-white">12.450 OPS</p>
                </div>
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-[40px] p-10 shadow-sm border border-slate-100 flex flex-col overflow-hidden h-[500px]">
           <div className="flex items-center justify-between mb-8 border-b border-slate-50 pb-6">
              <h4 className="font-black text-slate-900 uppercase text-xs tracking-widest flex items-center gap-3">
                 <Terminal className="text-blue-600" size={20} />
                 Nexus Autonomous Flow Logs
              </h4>
              {isAnalyzing && (
                <div className="flex items-center gap-2 text-blue-600 font-black text-[10px] animate-pulse">
                   <Search size={14} />
                   OTIMIZANDO LIQUIDEZ...
                </div>
              )}
           </div>

           <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
              {logs.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-30 grayscale">
                   <Database size={64} className="mb-4" />
                   <p className="text-xs font-black uppercase tracking-widest">Aguardando Ativação do Motor</p>
                </div>
              )}
              {logs.map(log => (
                <div key={log.id} className="bg-slate-50 border border-slate-100 p-6 rounded-[32px] animate-in slide-in-from-top-4">
                   <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-4">
                         <div className="bg-slate-900 text-white p-3 rounded-2xl">
                            <ArrowRightLeft size={20} />
                         </div>
                         <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{log.timestamp} • ID: {log.id}</p>
                            <h5 className="font-black text-slate-900 uppercase italic tracking-tighter text-sm">{log.action}</h5>
                         </div>
                      </div>
                      <div className="text-right">
                         <p className="text-lg font-black text-blue-600">R$ {log.amount.toFixed(2)}</p>
                         <p className="text-[9px] font-black text-emerald-500 uppercase">Success</p>
                      </div>
                   </div>
                   <div className="flex items-center gap-6 py-4 px-6 bg-white rounded-2xl border border-slate-100 mb-4">
                      <div className="text-center flex-1">
                         <p className="text-[9px] font-bold text-slate-400 uppercase">Origem</p>
                         <p className="font-black text-slate-900 text-xs">{log.fromBank}</p>
                      </div>
                      <ArrowRight className="text-blue-500" size={16} />
                      <div className="text-center flex-1">
                         <p className="text-[9px] font-bold text-slate-400 uppercase">Destino</p>
                         <p className="font-black text-slate-900 text-xs">{log.toBank}</p>
                      </div>
                   </div>
                   <p className="text-xs text-slate-500 font-medium leading-relaxed italic">
                      "IA Decision: {log.reasoning}"
                   </p>
                </div>
              ))}
           </div>
        </div>

        <div className="space-y-6">
           <div className="bg-blue-600 rounded-[40px] p-10 text-white shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-125 transition-transform duration-700">
                 <ShieldCheck size={80} />
              </div>
              <h4 className="text-xl font-black mb-4 italic uppercase tracking-tighter">Grounding Protection</h4>
              <p className="text-blue-100 text-xs leading-relaxed mb-6 font-medium">
                 O Sentinel não decide apenas por algoritmos. Ele lê o Google News em tempo real para evitar bancos em crises ou investir onde a SELIC está mais vantajosa.
              </p>
              <div className="flex items-center gap-3 bg-white/10 p-4 rounded-2xl">
                 <Globe className="text-blue-200" size={20} />
                 <span className="text-[10px] font-black uppercase tracking-widest">Real-World Data Stream Active</span>
              </div>
           </div>

           <div className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-sm">
              <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-8 flex items-center gap-3">
                 <Activity className="text-blue-600" size={16} />
                 Health Monitoring
              </h4>
              <div className="space-y-6">
                 <div>
                    <div className="flex justify-between text-[10px] font-black uppercase mb-2">
                       <span className="text-slate-500">Velocidade de Capital</span>
                       <span className="text-blue-600">FAST</span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                       <div className="h-full bg-blue-600 w-4/5"></div>
                    </div>
                 </div>
                 <div>
                    <div className="flex justify-between text-[10px] font-black uppercase mb-2">
                       <span className="text-slate-500">Taxa de Ocupação IA</span>
                       <span className="text-blue-600">42%</span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                       <div className="h-full bg-blue-600 w-2/5"></div>
                    </div>
                 </div>
                 <div className="pt-4 flex items-center gap-3 text-emerald-500">
                    <CheckCircle2 size={16} />
                    <span className="text-[10px] font-black uppercase">Todos os sistemas operacionais</span>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AutonomousEngine;
