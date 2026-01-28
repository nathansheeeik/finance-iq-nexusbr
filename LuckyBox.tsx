
import React, { useState } from 'react';
import { 
  Trophy, 
  Coins, 
  Ticket, 
  Clock, 
  ShieldCheck, 
  TrendingUp, 
  Info, 
  AlertCircle,
  History,
  ArrowRight,
  Sparkles,
  Lock
} from 'lucide-react';
import { LuckyPoolState, Account } from '../types';

interface LuckyBoxProps {
  pool: LuckyPoolState;
  accounts: Account[];
  onDeposit: (amount: number) => void;
}

const LuckyBox: React.FC<LuckyBoxProps> = ({ pool, accounts, onDeposit }) => {
  const [depositValue, setDepositValue] = useState<number>(0);
  const maxAllowed = 20 - pool.userContribution;
  const prizeAmount = pool.totalCollected * 0.40;

  const handleQuickDeposit = (val: number) => {
    if (val <= maxAllowed) onDeposit(val);
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      
      {/* Hero Prize Section */}
      <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-950 rounded-[48px] p-12 text-white shadow-2xl relative overflow-hidden border border-white/10">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
           <div className="h-full w-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        </div>
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-500/30 px-4 py-2 rounded-full text-amber-400 text-[10px] font-black uppercase tracking-widest">
              <Trophy size={14} className="animate-bounce" />
              Prêmio Acumulado (40% do Pool)
            </div>
            <h2 className="text-6xl md:text-7xl font-black italic tracking-tighter leading-none">
              R$ {prizeAmount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </h2>
            <p className="text-slate-400 text-lg max-w-md font-medium leading-relaxed">
              Cada real depositado vira um ticket para o sorteio mensal. O vencedor leva 40% do montante total arrecadado pela comunidade.
            </p>
            <div className="flex items-center gap-6">
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Total em Caixa</span>
                <span className="text-xl font-bold">R$ {pool.totalCollected.toLocaleString()}</span>
              </div>
              <div className="h-10 w-px bg-white/10"></div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Participantes</span>
                <span className="text-xl font-bold">{pool.participantsCount} Afiliados</span>
              </div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[40px] p-10 shadow-2xl">
            <div className="flex justify-between items-center mb-8">
               <h4 className="font-black text-xl italic uppercase tracking-tighter">Próximo Sorteio</h4>
               <div className="bg-blue-600 px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest">30 DIAS</div>
            </div>
            
            <div className="flex justify-between gap-4 mb-8">
               {[
                 { label: 'Dias', val: '28' },
                 { label: 'Hrs', val: '14' },
                 { label: 'Min', val: '52' },
                 { label: 'Seg', val: '09' }
               ].map((t, i) => (
                 <div key={i} className="bg-white/5 flex-1 p-4 rounded-2xl border border-white/5 text-center">
                    <p className="text-2xl font-black">{t.val}</p>
                    <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest">{t.label}</p>
                 </div>
               ))}
            </div>

            <div className="p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-3xl flex items-center gap-4">
               <ShieldCheck className="text-emerald-400 shrink-0" size={24} />
               <p className="text-[10px] font-bold text-emerald-100 leading-relaxed uppercase tracking-wider">
                 Sorteio auditado via Nexus Intelligence Core. Transparência 100% via Log de Auditoria.
               </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* User Stats & Deposit */}
        <div className="lg:col-span-1 space-y-8">
           <div className="bg-white rounded-[40px] p-10 border border-slate-100 shadow-sm">
              <div className="flex items-center gap-3 mb-8">
                 <div className="bg-blue-600 p-3 rounded-2xl text-white shadow-lg">
                    <Coins size={24} />
                 </div>
                 <div>
                    <h4 className="text-lg font-black text-slate-900 uppercase italic tracking-tighter">Sua Participação</h4>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Mês de Outubro</p>
                 </div>
              </div>

              <div className="space-y-6">
                 <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                    <div className="flex justify-between items-end mb-2">
                       <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Depositado</span>
                       <span className="text-xl font-black text-slate-900">R$ {pool.userContribution.toFixed(2)}</span>
                    </div>
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                       <div className="h-full bg-blue-600 transition-all duration-1000" style={{ width: `${(pool.userContribution / 20) * 100}%` }}></div>
                    </div>
                    <div className="flex justify-between mt-2">
                       <span className="text-[9px] font-bold text-slate-400 uppercase">Limite: R$ 20,00</span>
                       <span className="text-[9px] font-bold text-blue-600 uppercase">Restante: R$ {maxAllowed.toFixed(2)}</span>
                    </div>
                 </div>

                 {maxAllowed > 0 ? (
                   <div className="space-y-4">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Depositar agora</p>
                      <div className="grid grid-cols-2 gap-3">
                         {[1, 5, 10, maxAllowed].map((v) => (
                           <button 
                             key={v}
                             disabled={v > maxAllowed}
                             onClick={() => handleQuickDeposit(v)}
                             className="py-4 bg-white border-2 border-slate-100 rounded-2xl font-black text-slate-900 hover:border-blue-600 hover:bg-blue-50 transition-all disabled:opacity-30 disabled:grayscale"
                           >
                             + R$ {v.toFixed(0)}
                           </button>
                         ))}
                      </div>
                   </div>
                 ) : (
                   <div className="p-6 bg-amber-50 rounded-3xl border border-amber-100 text-center">
                      <AlertCircle className="mx-auto text-amber-500 mb-2" size={24} />
                      <p className="text-xs font-black text-amber-900 uppercase tracking-tighter">Limite Mensal Atingido</p>
                      <p className="text-[10px] text-amber-700 mt-1 uppercase font-bold">Você já está com a chance máxima este mês.</p>
                   </div>
                 )}
              </div>
           </div>

           <div className="bg-slate-900 p-8 rounded-[40px] text-white">
              <h5 className="font-black text-blue-400 uppercase text-[10px] tracking-widest mb-6">Regras de Ouro</h5>
              <div className="space-y-4">
                 <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0 text-xs font-black">1</div>
                    <p className="text-[11px] text-slate-400 leading-relaxed font-medium">Cada R$ 1,00 equivale a um ticket único e imutável no sistema.</p>
                 </div>
                 <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0 text-xs font-black">2</div>
                    <p className="text-[11px] text-slate-400 leading-relaxed font-medium">O limite de R$ 20,00 garante que todos os afiliados tenham chances equilibradas.</p>
                 </div>
                 <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0 text-xs font-black">3</div>
                    <p className="text-[11px] text-slate-400 leading-relaxed font-medium">O sorteio ocorre sempre no último dia útil do mês às 21:00h.</p>
                 </div>
              </div>
           </div>
        </div>

        {/* Lucky Tickets */}
        <div className="lg:col-span-2 bg-white rounded-[40px] p-10 border border-slate-100 shadow-sm flex flex-col">
           <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-3">
                 <Ticket className="text-blue-600" size={24} />
                 <h4 className="text-xl font-black text-slate-900 uppercase italic tracking-tighter">Seus Números da Sorte</h4>
              </div>
              <span className="bg-slate-900 text-white px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest">
                {pool.userTickets.length} Ativos
              </span>
           </div>

           {pool.userTickets.length === 0 ? (
             <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6 border-2 border-dashed border-slate-100 rounded-[32px]">
                <div className="bg-slate-50 p-6 rounded-full text-slate-300">
                   <Lock size={48} />
                </div>
                <div>
                   <h5 className="font-black text-slate-900 uppercase italic">Nenhum Ticket Gerado</h5>
                   <p className="text-xs text-slate-500 font-medium max-w-xs mx-auto mt-2 leading-relaxed">
                     Faça um micro-depósito para gerar seus números aleatórios e participar do prêmio de 40%.
                   </p>
                </div>
             </div>
           ) : (
             <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-4 overflow-y-auto pr-2 custom-scrollbar max-h-[500px]">
                {pool.userTickets.map((ticket, i) => (
                  <div key={i} className="group bg-slate-50 border-2 border-transparent hover:border-blue-600 hover:bg-blue-50 p-4 rounded-2xl text-center transition-all animate-in zoom-in duration-300">
                     <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest group-hover:text-blue-600">Ticket</p>
                     <p className="text-lg font-black text-slate-900 font-mono tracking-tighter">{ticket}</p>
                  </div>
                ))}
             </div>
           )}

           <div className="mt-10 p-6 bg-blue-50 rounded-3xl border border-blue-100 flex items-center justify-between">
              <div className="flex items-center gap-4">
                 <Sparkles className="text-blue-600" size={20} />
                 <p className="text-[11px] text-blue-900 font-bold uppercase tracking-tight">
                   Multiplique suas chances ativando o Nexus Bot Elite.
                 </p>
              </div>
              <button className="p-2 bg-blue-600 text-white rounded-xl hover:scale-105 transition-transform">
                 <ArrowRight size={18} />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default LuckyBox;
