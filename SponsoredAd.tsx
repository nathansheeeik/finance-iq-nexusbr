
import React from 'react';
import { Megaphone, X, ExternalLink, Sparkles } from 'lucide-react';

interface SponsoredAdProps {
  onUpgrade: () => void;
  variant?: 'sidebar' | 'content';
}

const SponsoredAd: React.FC<SponsoredAdProps> = ({ onUpgrade, variant = 'content' }) => {
  if (variant === 'sidebar') {
    return (
      <div className="mt-6 p-4 bg-slate-900 rounded-2xl border border-white/10 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-2 opacity-10">
          <Megaphone size={40} className="text-white" />
        </div>
        <div className="relative z-10">
          <p className="text-[8px] font-black text-blue-400 uppercase tracking-widest mb-2">Anúncio Patrocinado</p>
          <p className="text-[10px] font-bold text-white leading-relaxed mb-3">
            Ganhe 10% de Cashback em todas as compras com o Cartão Nexus Platinum.
          </p>
          <button 
            onClick={onUpgrade}
            className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-[9px] font-black uppercase tracking-widest transition-all"
          >
            Remover Anúncios
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-8 bg-white border border-slate-100 rounded-[32px] p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
      <div className="absolute top-0 left-0 bg-blue-600 text-white px-3 py-1 rounded-br-2xl text-[8px] font-black uppercase tracking-widest">
        Patrocinado por Nexus Partners
      </div>
      
      <div className="flex items-center gap-4 pt-2">
        <div className="bg-slate-100 p-4 rounded-2xl text-slate-400">
          <Megaphone size={24} />
        </div>
        <div>
          <h4 className="text-sm font-black text-slate-900 uppercase italic">Empréstimo Alpha Facilitado</h4>
          <p className="text-xs text-slate-500 font-medium">Taxas a partir de 0.89% ao mês para membros FinanceIQ.</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2">
          Saiba Mais <ExternalLink size={12} />
        </button>
        <button 
          onClick={onUpgrade}
          className="px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 shadow-lg shadow-blue-200"
        >
          <Sparkles size={12} />
          Seja Premium
        </button>
      </div>
    </div>
  );
};

export default SponsoredAd;
