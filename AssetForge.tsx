
import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  Coins, 
  ShieldCheck, 
  ArrowUpRight, 
  Cpu, 
  Globe, 
  Sparkles, 
  Loader2, 
  Plus,
  TrendingUp,
  LineChart as LineChartIcon,
  BarChart3,
  BadgeCheck,
  Rocket,
  X,
  CheckCircle2
} from 'lucide-react';
import { analyzeCustomAsset } from '../services/geminiService';
import { CustomAsset } from '../types';

interface AssetForgeProps {
  onAssetCreated: (asset: CustomAsset) => void;
  existingAssets: CustomAsset[];
}

const AssetForge: React.FC<AssetForgeProps> = ({ onAssetCreated, existingAssets }) => {
  const [isMinting, setIsMinting] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    symbol: '',
    description: ''
  });

  useEffect(() => {
    if (showSuccessToast) {
      const timer = setTimeout(() => setShowSuccessToast(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [showSuccessToast]);

  const handleMint = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsMinting(true);
    
    try {
      // Chama o serviço Gemini para analisar o projeto e sugerir parâmetros
      const analysis = await analyzeCustomAsset(formData.name, formData.description);
      
      const newAsset: CustomAsset = {
        id: Math.random().toString(36).substr(2, 9).toUpperCase(),
        name: formData.name,
        symbol: formData.symbol.toUpperCase(),
        initialPrice: analysis.initialPrice,
        currentPrice: analysis.initialPrice,
        marketCap: analysis.initialPrice * 1000000, // Capitalização simulada inicial (1M de tokens)
        description: formData.description,
        stabilityScore: analysis.stabilityScore,
        growthPotential: analysis.growthPotential,
        createdAt: new Date().toISOString()
      };

      onAssetCreated(newAsset);
      setFormData({ name: '', symbol: '', description: '' });
      setShowSuccessToast(true);
    } catch (error) {
      console.error("Erro ao forjar ativo:", error);
      alert("Houve um erro na análise de mercado da IA. Verifique sua conexão.");
    } finally {
      setIsMinting(false);
    }
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-700 relative">
      
      {/* Toast de Sucesso */}
      {showSuccessToast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] animate-in slide-in-from-top-10 duration-500 w-full max-w-sm px-4">
           <div className="bg-slate-900 border border-emerald-500/50 text-white p-6 rounded-[32px] shadow-2xl flex items-center gap-4 backdrop-blur-xl">
              <div className="bg-emerald-500 p-2 rounded-xl text-slate-950">
                 <CheckCircle2 size={24} />
              </div>
              <div className="flex-1">
                 <h4 className="font-black text-xs uppercase tracking-widest text-emerald-500">Listagem Concluída</h4>
                 <p className="text-[11px] text-slate-300 font-medium">Seu ativo foi aceito pela Nexus Private Exchange.</p>
              </div>
              <button onClick={() => setShowSuccessToast(false)} className="text-slate-500 hover:text-white">
                 <X size={18} />
              </button>
           </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Minting Form */}
        <div className="lg:col-span-1 bg-white rounded-[40px] p-10 border border-slate-100 shadow-sm flex flex-col h-fit sticky top-24">
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-blue-600 p-3 rounded-2xl text-white shadow-lg shadow-blue-200">
              <Plus size={24} />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900 uppercase italic tracking-tighter">Asset Forge</h3>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Cunhagem de Riqueza Digital</p>
            </div>
          </div>

          <form onSubmit={handleMint} className="space-y-6">
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-2">Nome do Projeto / Ativo</label>
              <input 
                type="text" 
                required
                disabled={isMinting}
                placeholder="Ex: FinanceIQ Token, Real Digital Elite"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-600 rounded-[24px] px-6 py-4 outline-none transition-all font-bold text-slate-900"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-2">Símbolo (Ticker)</label>
              <input 
                type="text" 
                required
                disabled={isMinting}
                placeholder="Ex: FIQ, RDGE"
                maxLength={5}
                value={formData.symbol}
                onChange={(e) => setFormData({...formData, symbol: e.target.value})}
                className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-600 rounded-[24px] px-6 py-4 outline-none transition-all font-black text-slate-900 uppercase"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-2">Tese de Investimento / Lastro</label>
              <textarea 
                required
                disabled={isMinting}
                placeholder="Descreva o objetivo deste ativo. A IA analisará se este projeto é viável no mercado real."
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-600 rounded-[24px] px-6 py-4 outline-none transition-all font-medium text-slate-700 text-sm resize-none"
              />
            </div>

            <button 
              type="submit"
              disabled={isMinting || !formData.name || !formData.symbol}
              className={`w-full py-5 rounded-[24px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all ${
                isMinting ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-slate-900 text-white hover:bg-slate-800 shadow-xl shadow-slate-200'
              }`}
            >
              {isMinting ? <Loader2 className="animate-spin" size={24} /> : <Zap size={22} />}
              {isMinting ? 'Consultando Oráculos...' : 'Forjar Ativo na Bolsa'}
            </button>
          </form>

          <div className="mt-10 p-6 bg-blue-50 rounded-3xl border border-blue-100">
             <div className="flex items-start gap-4">
                <Sparkles className="text-blue-600 shrink-0" size={20} />
                <p className="text-[11px] text-blue-900 leading-relaxed font-bold">
                  Ao forjar um ativo, o motor Gemini analisa tendências do Google Finance em tempo real para projetar a liquidez e o score de risco inicial.
                </p>
             </div>
          </div>
        </div>

        {/* Private Stock Exchange Listing */}
        <div className="lg:col-span-2 bg-slate-950 rounded-[48px] p-10 text-white shadow-2xl relative overflow-hidden border border-white/5 min-h-[600px]">
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
           
           <div className="relative z-10">
              <div className="flex items-center justify-between mb-12">
                 <div>
                    <h3 className="text-3xl font-black italic tracking-tighter uppercase flex items-center gap-3">
                      Nexus <span className="text-blue-500">Private Exchange</span>
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                       <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                       <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Global Order Book • Streaming Live</span>
                    </div>
                 </div>
                 <Globe className="text-white/10" size={64} />
              </div>

              {existingAssets.length === 0 ? (
                <div className="h-96 flex flex-col items-center justify-center text-center space-y-6 border-2 border-dashed border-white/10 rounded-[40px] animate-in fade-in zoom-in duration-1000">
                   <div className="bg-white/5 p-8 rounded-full">
                      <BarChart3 size={48} className="text-slate-600" />
                   </div>
                   <div>
                      <h4 className="font-black text-xl text-slate-400">Aguardando Primeira Listagem</h4>
                      <p className="text-xs text-slate-600 max-w-xs mx-auto mt-2 font-bold uppercase tracking-widest leading-loose">
                        Crie seu ativo customizado no formulário ao lado para iniciar as negociações na rede.
                      </p>
                   </div>
                </div>
              ) : (
                <div className="space-y-6 overflow-y-auto max-h-[700px] pr-4 custom-scrollbar pb-10">
                   {existingAssets.map((asset) => (
                      <div key={asset.id} className="group bg-white/5 border border-white/10 p-8 rounded-[32px] hover:bg-white/[0.08] transition-all hover:border-blue-500/50 animate-in slide-in-from-bottom-6 duration-500">
                         <div className="flex flex-col md:flex-row justify-between gap-6">
                            <div className="flex gap-6">
                               <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center font-black text-2xl shadow-xl shadow-blue-500/20 group-hover:rotate-6 transition-transform">
                                  {asset.symbol.charAt(0)}
                               </div>
                               <div>
                                  <div className="flex items-center gap-3">
                                     <h4 className="text-xl font-black italic tracking-tight">{asset.name}</h4>
                                     <span className="text-xs font-black text-blue-500 bg-blue-500/10 px-3 py-1 rounded-lg">{asset.symbol}</span>
                                     <BadgeCheck className="text-blue-400" size={18} />
                                  </div>
                                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Audit: {asset.id} • {new Date(asset.createdAt).toLocaleDateString()}</p>
                                  <div className="flex gap-4 mt-4">
                                     <div className="bg-white/5 px-4 py-2 rounded-xl border border-white/5">
                                        <p className="text-[9px] font-black text-slate-500 uppercase mb-1">Stability</p>
                                        <p className={`text-xs font-black ${asset.stabilityScore > 70 ? 'text-emerald-400' : 'text-amber-400'}`}>{asset.stabilityScore}/100</p>
                                     </div>
                                     <div className="bg-white/5 px-4 py-2 rounded-xl border border-white/5">
                                        <p className="text-[9px] font-black text-slate-500 uppercase mb-1">Potential</p>
                                        <p className="text-xs font-black text-amber-400 uppercase tracking-widest">{asset.growthPotential}</p>
                                     </div>
                                  </div>
                               </div>
                            </div>

                            <div className="text-right flex flex-col justify-center">
                               <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Last Price (BRL)</p>
                               <div className="flex items-center justify-end gap-3 text-3xl font-black">
                                  R$ {asset.currentPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                  <TrendingUp className="text-emerald-500" size={24} />
                                </div>
                                <div className="mt-2 text-[10px] font-black uppercase text-emerald-500 bg-emerald-500/10 inline-block px-3 py-1 rounded-full ml-auto">
                                   +{(Math.random() * 5 + 1).toFixed(2)}% (M5)
                                </div>
                            </div>
                         </div>
                         
                         <div className="mt-8 pt-8 border-t border-white/5 flex items-center justify-between">
                            <div className="flex gap-8">
                               <div>
                                  <p className="text-[9px] font-bold text-slate-500 uppercase mb-1">Est. Market Cap</p>
                                  <p className="text-sm font-black tracking-tight">R$ {(asset.marketCap / 1000000).toFixed(2)}M</p>
                               </div>
                               <div>
                                  <p className="text-[9px] font-bold text-slate-500 uppercase mb-1">Neural Rank</p>
                                  <p className="text-sm font-black tracking-tight flex items-center gap-1">
                                    Top 1% <Sparkles size={12} className="text-blue-400" />
                                  </p>
                               </div>
                            </div>
                            <div className="flex gap-3">
                               <button className="bg-white/5 p-3 rounded-xl border border-white/10 hover:bg-white/10 transition-all">
                                  <LineChartIcon size={20} />
                                </button>
                               <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-500 transition-all flex items-center gap-2">
                                  <Rocket size={14} />
                                  Market Boost
                               </button>
                            </div>
                         </div>
                      </div>
                   ))}
                </div>
              )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default AssetForge;
