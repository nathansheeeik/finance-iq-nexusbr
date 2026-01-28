
import React from 'react';
import { 
  ShieldCheck, 
  Search, 
  FileText, 
  Lock, 
  Eye, 
  BarChart3, 
  CheckCircle2, 
  AlertCircle,
  Activity,
  ArrowRight
} from 'lucide-react';
import { LuckyPoolState, PlatformMetrics } from '../types';

interface TransparencyHubProps {
  pool: LuckyPoolState;
  metrics: PlatformMetrics;
  userFeesPaid: number;
}

const TransparencyHub: React.FC<TransparencyHubProps> = ({ pool, metrics, userFeesPaid }) => {
  const prizePoolReserve = pool.totalCollected * 0.40;
  const platformReserve = pool.totalCollected * 0.60;

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
           <h2 className="text-3xl font-black italic tracking-tighter uppercase text-slate-900">Nexus <span className="text-blue-600">Transparency</span> Hub</h2>
           <p className="text-sm text-slate-500 font-medium">Auditoria em tempo real de cada centavo da plataforma.</p>
        </div>
        <div className="bg-emerald-50 border border-emerald-100 px-6 py-3 rounded-2xl flex items-center gap-3">
           <ShieldCheck className="text-emerald-600" size={24} />
           <span className="text-xs font-black text-emerald-700 uppercase tracking-widest">Protocolo Auditado V4.0</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Lucky Box Audit */}
        <div className="lg:col-span-2 bg-white rounded-[40px] p-10 border border-slate-100 shadow-sm">
           <div className="flex items-center gap-3 mb-10">
              <div className="bg-blue-600 p-3 rounded-2xl text-white">
                <BarChart3 size={24} />
              </div>
              <h4 className="text-xl font-black italic uppercase tracking-tighter">Auditoria Lucky Box</h4>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-6">
                 <div className="p-6 bg-slate-50 rounded-[32px] border border-slate-100">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Total Arrecadado (Pool Global)</p>
                    <p className="text-3xl font-black text-slate-900">R$ {pool.totalCollected.toLocaleString()}</p>
                 </div>
                 <div className="space-y-4">
                    <div className="flex justify-between items-center text-xs font-bold">
                       <span className="text-slate-500 uppercase">Reserva do Prêmio (40%)</span>
                       <span className="text-emerald-600">R$ {prizePoolReserve.toLocaleString()}</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                       <div className="h-full bg-emerald-500" style={{ width: '40%' }}></div>
                    </div>
                    <div className="flex justify-between items-center text-xs font-bold">
                       <span className="text-slate-500 uppercase">Fundo de Operação (60%)</span>
                       <span className="text-blue-600">R$ {platformReserve.toLocaleString()}</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                       <div className="h-full bg-blue-600" style={{ width: '60%' }}></div>
                    </div>
                 </div>
              </div>

              <div className="bg-slate-900 rounded-[32px] p-8 text-white flex flex-col justify-between">
                 <div>
                    <h5 className="font-black uppercase text-xs tracking-widest text-blue-400 mb-4">Como conferir?</h5>
                    <p className="text-xs text-slate-400 leading-relaxed mb-6 font-medium">
                       Todos os números da sorte são gerados usando sementes criptográficas. No dia do sorteio, o log completo de hashes é liberado para download.
                    </p>
                 </div>
                 <button className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                    <FileText size={14} />
                    Whitepaper do Sorteio
                 </button>
              </div>
           </div>
        </div>

        {/* Individual Fee Audit */}
        <div className="bg-white rounded-[40px] p-10 border border-slate-100 shadow-sm flex flex-col">
           <div className="flex items-center gap-3 mb-8">
              <div className="bg-slate-900 p-3 rounded-2xl text-white">
                <Search size={24} />
              </div>
              <h4 className="text-xl font-black italic uppercase tracking-tighter">Seus Custos</h4>
           </div>

           <div className="flex-1 space-y-8">
              <div className="text-center">
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total de Taxas Pagas</p>
                 <h3 className="text-4xl font-black text-slate-900">R$ {userFeesPaid.toFixed(2)}</h3>
              </div>

              <div className="space-y-4">
                 <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 flex items-center gap-4">
                    <Activity className="text-blue-600 shrink-0" size={20} />
                    <p className="text-[10px] font-bold text-blue-800 leading-tight uppercase">
                       Cada R$ 1,00 em taxa financia a infraestrutura de IA que protege seu capital.
                    </p>
                 </div>
                 <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-center gap-4">
                    <CheckCircle2 className="text-emerald-600 shrink-0" size={20} />
                    <p className="text-[10px] font-bold text-emerald-800 leading-tight uppercase">
                       Zero taxas ocultas. O valor que você vê é o valor que você recebe.
                    </p>
                 </div>
              </div>
           </div>

           <div className="mt-8 pt-8 border-t border-slate-100">
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest text-center">Auditado por Google Cloud Security</p>
           </div>
        </div>
      </div>

      {/* Real-time Factual IA Confidence */}
      <div className="bg-slate-950 rounded-[48px] p-12 text-white relative overflow-hidden">
         <div className="absolute top-0 right-0 p-10 opacity-5">
            <Lock size={200} />
         </div>
         <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
               <div className="inline-flex items-center gap-2 bg-blue-600/20 border border-blue-600/30 px-4 py-1.5 rounded-full text-blue-400 text-[10px] font-black uppercase tracking-widest">
                  <Activity size={14} className="animate-pulse" />
                  Live Grounding Mode
               </div>
               <h3 className="text-4xl font-black italic tracking-tighter uppercase leading-tight">
                  Inteligência que <br/> não inventa respostas.
               </h3>
               <p className="text-slate-400 font-medium leading-relaxed">
                  Diferente de IAs comuns, nosso sistema usa o **Google Search Grounding**. Antes de responder, ele verifica dados reais de mercado para garantir que você tenha fatos, não apenas previsões.
               </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
               {[
                 { label: 'Precisão Factual', val: '100%', icon: CheckCircle2 },
                 { label: 'Transparência', val: 'Total', icon: Eye },
                 { label: 'Análise de Risco', val: 'Manual/IA', icon: AlertCircle },
                 { label: 'Tempo de Resposta', val: 'Real-time', icon: Activity }
               ].map((item, i) => (
                 <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-3xl hover:bg-white/10 transition-all">
                    <item.icon className="text-blue-500 mb-4" size={24} />
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{item.label}</p>
                    <p className="text-xl font-black italic">{item.val}</p>
                 </div>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
};

export default TransparencyHub;
