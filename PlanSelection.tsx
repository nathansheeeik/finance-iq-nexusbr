
import React from 'react';
import { Check, ArrowLeft, Crown, Zap, Rocket } from 'lucide-react';
import { Plan, PlanTier } from '../types';

interface PlanSelectionProps {
  onSelect: (plan: PlanTier) => void;
  onBack?: () => void;
  internal?: boolean;
}

const PLANS: Plan[] = [
  {
    id: 'Básico',
    name: 'Básico',
    price: 'Grátis',
    features: ['Insights de IA Limitados', 'Gestão de 1 Conta', 'Suporte Padrão'],
    color: 'bg-slate-100 text-slate-600',
  },
  {
    id: 'Avançado',
    name: 'Avançado',
    price: 'R$ 49,90',
    features: ['Nexus Alpha Bot', 'Gestão de 3 Contas', 'Consultoria IA', 'Yield Multiplier 2x'],
    color: 'bg-blue-100 text-blue-600',
  },
  {
    id: 'Pró',
    name: 'Profissional',
    price: 'R$ 99,90',
    popular: true,
    features: ['Nexus Turbo Bot', 'Grounding Real-Time', 'Saques Prioritários', 'Yield Multiplier 5x'],
    color: 'bg-indigo-600 text-white',
  },
  {
    id: 'Elite',
    name: 'Elite Top',
    price: 'R$ 299,90',
    features: ['Nexus Elite (1000% ROI)', 'Grounding Ilimitado', 'Gerente Exclusivo', 'Saques em 15 Min'],
    color: 'bg-amber-500 text-slate-950',
  }
];

const PlanSelection: React.FC<PlanSelectionProps> = ({ onSelect, onBack, internal }) => {
  return (
    <div className={`${internal ? 'p-0' : 'min-h-screen bg-slate-950 text-white p-6 md:p-12'} font-sans`}>
      <div className="max-w-7xl mx-auto animate-in fade-in duration-700">
        {!internal && onBack && (
          <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors mb-12 uppercase text-[10px] font-black tracking-widest">
            <ArrowLeft size={16} />
            Voltar
          </button>
        )}

        <div className={`text-center space-y-4 ${internal ? 'mb-12' : 'mb-20'}`}>
          <h2 className={`${internal ? 'text-3xl' : 'text-5xl md:text-7xl'} font-black italic tracking-tighter uppercase ${internal ? 'text-slate-900' : 'text-white'}`}>
             Escolha seu <span className="text-blue-500">Nível de Poder.</span>
          </h2>
          <p className="text-slate-500 text-sm font-bold uppercase tracking-widest">Multiplique seus lucros com o Protocolo Nexus.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PLANS.map((plan) => (
            <div 
              key={plan.id}
              className={`relative flex flex-col transition-all hover:scale-[1.02] p-8 rounded-[40px] border ${
                internal 
                ? 'bg-white border-slate-100 shadow-sm hover:border-blue-500' 
                : 'bg-white/5 border-white/10 hover:border-white/20'
              } ${plan.popular ? 'ring-2 ring-blue-500 shadow-2xl' : ''}`}
            >
              <div className="mb-8">
                <h3 className={`text-xl font-black uppercase italic mb-2 ${internal ? 'text-slate-900' : 'text-white'}`}>{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className={`text-3xl font-black ${internal ? 'text-slate-900' : 'text-white'}`}>{plan.price}</span>
                  {plan.price !== 'Grátis' && <span className="text-slate-500 text-[10px] font-bold uppercase">/mês</span>}
                </div>
              </div>

              <ul className="space-y-3 mb-10 flex-1">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-3 text-[10px] font-bold text-slate-500 uppercase tracking-tight">
                    <Check className="text-emerald-500 shrink-0" size={14} />
                    {feat}
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => onSelect(plan.id)}
                className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all flex items-center justify-center gap-2 ${
                  plan.id === 'Elite' ? 'bg-amber-500 text-slate-950 hover:bg-amber-400' : 
                  plan.id === 'Pró' ? 'bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-500/20' : 
                  internal ? 'bg-slate-900 text-white' : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {plan.id === 'Elite' ? <Crown size={14} /> : <Zap size={14} />}
                Ativar {plan.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlanSelection;
