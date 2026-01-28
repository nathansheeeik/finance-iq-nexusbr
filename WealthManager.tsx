
import React, { useState, useMemo, useEffect } from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import { 
  Sparkles, 
  Calculator, 
  Coins, 
  Plus, 
  X, 
  FastForward, 
  Wallet, 
  Target, 
  Trash2,
  CheckCircle2,
  Landmark,
  Calendar,
  DollarSign,
  ArrowRight,
  TrendingUp,
  AlertCircle,
  Share2,
  Copy,
  Zap,
  Crown
} from 'lucide-react';
import { Account, Milestone } from '../types';

interface WealthManagerProps {
  accounts: Account[];
  onRegisterDividend: (amount: number, source: string) => void;
  onRegisterDeposit: (amount: number, date: string) => void;
  onAdvanceMonth: (contribution: number) => void;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const format = (val: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);

    return (
      <div className="bg-slate-900/95 backdrop-blur-2xl border border-white/10 p-4 rounded-[20px] shadow-2xl animate-in fade-in zoom-in duration-300">
        <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3 border-b border-white/5 pb-2 text-center">{label}</p>
        <div className="space-y-2">
          <div className="flex justify-between items-center gap-6">
            <span className="text-[9px] font-bold text-blue-400 uppercase tracking-widest">Capital Principal</span>
            <span className="text-xs font-black text-white">
              {format(data.principal)}
            </span>
          </div>
          <div className="flex justify-between items-center gap-6">
            <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest">Total Projetado</span>
            <span className="text-sm font-black text-emerald-400">
              {format(data.valor)}
            </span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

const WealthManager: React.FC<WealthManagerProps> = ({ accounts, onRegisterDividend, onRegisterDeposit, onAdvanceMonth }) => {
  const [years, setYears] = useState(10);
  const [contribution, setContribution] = useState(1000);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDepositModalOpen, setIsDepositModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [isBalanceAnimating, setIsBalanceAnimating] = useState(false);
  
  const [dividendAmount, setDividendAmount] = useState<string>('');
  const [dividendSource, setDividendSource] = useState<string>('');
  const [depositAmount, setDepositAmount] = useState<string>('');
  const [depositDate, setDepositDate] = useState<string>(new Date().toISOString().split('T')[0]);
  
  const [successToast, setSuccessToast] = useState<{show: boolean, title: string, message: string, type: 'success' | 'info'} | null>(null);

  const totalCurrentBalance = accounts.reduce((acc, curr) => acc + curr.balance, 0);
  const shareLink = "https://financeiq.nexus/dashboard/share/" + Math.random().toString(36).substring(7).toUpperCase();

  useEffect(() => {
    if (successToast) {
      const timer = setTimeout(() => setSuccessToast(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [successToast]);

  const showSuccess = (title: string, message: string, type: 'success' | 'info' = 'success') => {
    setSuccessToast({ show: true, title, message, type });
    setIsBalanceAnimating(true);
    setTimeout(() => setIsBalanceAnimating(false), 2000);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareLink);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
    showSuccess("Link Copiado", "O link de compartilhamento foi copiado para sua área de transferência.", "info");
  };

  const handleSubmitDividend = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(dividendAmount);
    if (amount > 0 && dividendSource.trim()) {
      onRegisterDividend(amount, dividendSource);
      showSuccess(
        "Rendimento Confirmado", 
        `R$ ${amount.toLocaleString('pt-BR')} provenientes de "${dividendSource}" integrados.`,
        'success'
      );
      setDividendAmount('');
      setDividendSource('');
      setIsModalOpen(false);
    }
  };

  const handleSubmitDeposit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(depositAmount);
    if (amount > 0 && depositDate) {
      onRegisterDeposit(amount, depositDate);
      showSuccess(
        "Aporte de Elite Ativado", 
        `Seu capital de R$ ${amount.toLocaleString('pt-BR')} já está trabalhando sob o Protocolo Nexus.`,
        'success'
      );
      setDepositAmount('');
      setDepositDate(new Date().toISOString().split('T')[0]);
      setIsDepositModalOpen(false);
    }
  };

  const handleAdvanceMonth = () => {
    onAdvanceMonth(contribution);
    showSuccess(
      "Simulação de Tempo Real", 
      `Nexus Sentinel avançou 30 dias. Juros compostos e aportes calculados.`,
      'info'
    );
  };

  const projectionData = useMemo(() => {
    const data = [];
    const monthlyRate = 0.008;
    let currentTotal = totalCurrentBalance;
    let currentPrincipal = totalCurrentBalance;
    data.push({ year: 'Hoje', valor: Math.round(currentTotal), principal: Math.round(currentPrincipal) });
    for (let i = 1; i <= years; i++) {
      for (let m = 1; m <= 12; m++) {
        currentTotal = (currentTotal + contribution) * (1 + monthlyRate);
        currentPrincipal += contribution;
      }
      data.push({ year: i === 1 ? '1 ano' : `${i} anos`, valor: Math.round(currentTotal), principal: Math.round(currentPrincipal) });
    }
    return data;
  }, [years, contribution, totalCurrentBalance]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500 relative">
      
      {/* Toast de Confirmação Premium */}
      {successToast && (
        <div className="fixed top-12 left-1/2 -translate-x-1/2 z-[1000] w-full max-w-md px-6 pointer-events-none animate-in bounce-in duration-500">
          <div className={`
            pointer-events-auto flex items-center gap-5 p-6 rounded-[32px] border shadow-2xl backdrop-blur-xl border-white/20
            ${successToast.type === 'success' ? 'bg-emerald-600/90 text-white' : 'bg-blue-600/90 text-white'}
          `}>
            <div className="bg-white/20 p-3 rounded-2xl">
              {successToast.type === 'success' ? <CheckCircle2 size={24} /> : <Zap size={24} />}
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-black uppercase tracking-widest">{successToast.title}</h4>
              <p className="text-[10px] font-bold text-white/80 mt-0.5 leading-relaxed">{successToast.message}</p>
            </div>
            <button onClick={() => setSuccessToast(null)} className="p-2 hover:bg-white/10 rounded-full">
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-col xl:flex-row gap-6">
        <div className={`flex-1 bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-[40px] text-white shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden transition-all duration-500 ${isBalanceAnimating ? 'scale-[1.02] ring-4 ring-emerald-400/30' : ''}`}>
          <div className="absolute top-0 right-0 p-10 opacity-10">
            <Landmark size={120} />
          </div>
          {isBalanceAnimating && (
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>
          )}
          <div className="relative z-10 w-full md:w-auto">
            <div className="flex items-center justify-between md:justify-start gap-4 mb-2">
              <p className="text-[10px] font-black text-blue-200 uppercase tracking-[0.3em]">Patrimônio Global Consolidado</p>
              <button 
                onClick={() => setIsShareModalOpen(true)}
                className="p-2 bg-white/10 hover:bg-white/20 rounded-xl transition-all text-white border border-white/10"
                title="Compartilhar progresso"
              >
                <Share2 size={16} />
              </button>
            </div>
            <h2 className={`text-5xl font-black italic tracking-tighter transition-all ${isBalanceAnimating ? 'text-emerald-300' : 'text-white'}`}>
              {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(totalCurrentBalance)}
            </h2>
            <div className="flex items-center gap-2 mt-4">
               <div className={`w-2 h-2 rounded-full ${isBalanceAnimating ? 'bg-emerald-400 scale-150' : 'bg-blue-300'} animate-pulse shadow-[0_0_8px_#34d399]`}></div>
               <span className="text-[10px] font-bold text-blue-100 uppercase tracking-widest italic">Nexus Core: Sincronizado</span>
            </div>
          </div>
        </div>

        <div className="xl:w-80 bg-slate-900 p-8 rounded-[40px] text-white shadow-2xl relative overflow-hidden group border border-blue-500/20">
           <div className="relative z-10 flex flex-col h-full justify-between gap-6 text-center">
              <div>
                 <div className="bg-blue-600/20 text-blue-400 w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Crown size={24} />
                 </div>
                 <h4 className="text-lg font-black uppercase italic tracking-tighter mb-2">Upgrade de Elite</h4>
                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed">
                   Convide amigos e desbloqueie o <span className="text-blue-400">Yield Turbo</span>.
                 </p>
              </div>
              <button onClick={() => setIsShareModalOpen(true)} className="w-full bg-white text-slate-950 py-4 rounded-[20px] font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-all">
                Obter Link Alpha
              </button>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 space-y-8 h-full flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <Calculator className="text-emerald-600" size={24} />
                <h3 className="text-lg font-black text-slate-900 uppercase italic">Aceleração</h3>
              </div>
            </div>
            
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-2">Aporte Mensal Previsto</label>
              <div className="relative">
                <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 font-black">R$</span>
                <input 
                  type="number" 
                  value={contribution}
                  onChange={(e) => setContribution(Number(e.target.value))}
                  className="w-full bg-slate-50 border-2 border-transparent focus:border-emerald-500 rounded-[24px] pl-16 pr-4 py-4 outline-none transition-all font-black text-slate-900 text-xl"
                />
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <button onClick={() => setIsModalOpen(true)} className="w-full group flex items-center justify-between p-5 bg-emerald-50 text-emerald-700 rounded-[24px] border border-emerald-100 hover:bg-emerald-100 transition-all">
                <div className="flex items-center space-x-3">
                  <Coins className="text-emerald-600" size={20} />
                  <span className="font-black text-xs uppercase tracking-widest">Dividendos</span>
                </div>
                <Plus size={18} />
              </button>
              <button onClick={() => setIsDepositModalOpen(true)} className="w-full group flex items-center justify-between p-5 bg-blue-50 text-blue-700 rounded-[24px] border border-blue-100 hover:bg-blue-100 transition-all">
                <div className="flex items-center space-x-3">
                  <Wallet className="text-blue-600" size={20} />
                  <span className="font-black text-xs uppercase tracking-widest">Aporte Manual</span>
                </div>
                <Plus size={18} />
              </button>
              <button onClick={handleAdvanceMonth} className="w-full group flex items-center justify-between p-5 bg-slate-900 text-white rounded-[24px] hover:bg-slate-800 transition-all shadow-xl shadow-slate-200">
                <div className="flex items-center space-x-3">
                  <FastForward className="text-blue-400" size={20} />
                  <span className="font-black text-xs uppercase tracking-widest">Simular Mês</span>
                </div>
                <Sparkles size={18} className="text-blue-400" />
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-10 rounded-[48px] shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h3 className="text-2xl font-black text-slate-900 uppercase italic">Projeção de Riqueza</h3>
                <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Cálculo Juros Compostos</p>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Expectativa Final</span>
                <p className="text-4xl font-black text-emerald-600 tracking-tighter">
                  {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(projectionData[projectionData.length - 1].valor)}
                </p>
              </div>
            </div>

            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={projectionData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.7}/>
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: '800'}} />
                  <YAxis hide domain={['auto', 'auto']} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="valor" stroke="#3b82f6" strokeWidth={5} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Share Modal */}
      {isShareModalOpen && (
        <div className="fixed inset-0 z-[500] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-lg rounded-[48px] shadow-2xl overflow-hidden border border-white/10 relative">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 to-indigo-600"></div>
            <div className="p-10">
              <div className="flex justify-between items-center mb-10">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-600 text-white p-4 rounded-3xl shadow-xl shadow-blue-200">
                    <Share2 size={28} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-slate-900 uppercase italic tracking-tighter leading-none">Compartilhar Progresso</h3>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">Rede de Afiliação Nexus</p>
                  </div>
                </div>
                <button onClick={() => setIsShareModalOpen(false)} className="p-3 hover:bg-slate-100 rounded-full transition-colors text-slate-400">
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-8">
                <div className="text-center p-10 bg-slate-50 rounded-[40px] border-2 border-dashed border-slate-200 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <p className="text-sm font-bold text-slate-500 mb-2 uppercase tracking-widest italic">Seu link de convite exclusivo:</p>
                  <p className="text-xl font-black text-slate-900 break-all select-all font-mono tracking-tight">{shareLink}</p>
                </div>

                <div className="bg-blue-600 p-8 rounded-[32px] text-white shadow-2xl shadow-blue-200 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Crown size={80} />
                  </div>
                  <div className="relative z-10 flex items-center gap-6">
                    <div className="p-4 bg-white/20 rounded-2xl">
                       <TrendingUp size={32} />
                    </div>
                    <div>
                       <h4 className="font-black text-lg uppercase italic leading-tight">Ganhe com a Rede</h4>
                       <p className="text-[10px] font-bold text-blue-100 uppercase tracking-widest mt-1">
                         A cada nova adesão pelo seu link, você desbloqueia multipliers de rendimento no Nexus Sentinel.
                       </p>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={handleCopyLink}
                  className="w-full py-6 bg-slate-900 text-white rounded-[28px] font-black uppercase tracking-[0.2em] shadow-2xl hover:bg-slate-800 transition-all flex items-center justify-center gap-3 active:scale-95"
                >
                  {copySuccess ? <CheckCircle2 size={20} className="text-emerald-400" /> : <Copy size={20} />}
                  {copySuccess ? 'Copiado com Sucesso' : 'Copiar Link de Convite'}
                </button>
              </div>
            </div>
            <div className="p-6 bg-slate-50 text-center border-t border-slate-100">
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em]">Protocolo de Expansão Nexus v5.0</p>
            </div>
          </div>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-[400] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-md rounded-[40px] shadow-2xl overflow-hidden border border-slate-100">
            <div className="p-8 border-b border-slate-50 flex justify-between items-center">
              <div className="flex items-center gap-3">
                 <div className="bg-emerald-600 text-white p-3 rounded-2xl">
                   <Coins size={24} />
                 </div>
                 <h3 className="text-xl font-black text-slate-900 uppercase italic">Lançar Dividendos</h3>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full"><X size={24} /></button>
            </div>
            <form onSubmit={handleSubmitDividend} className="p-8 space-y-6">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 ml-2">Origem</label>
                <input type="text" value={dividendSource} onChange={(e) => setDividendSource(e.target.value)} placeholder="Ex: Petrobras, FII" className="w-full bg-slate-50 border-2 border-transparent focus:border-emerald-600 rounded-[24px] px-6 py-4 outline-none" required />
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 ml-2">Valor</label>
                <input type="number" value={dividendAmount} onChange={(e) => setDividendAmount(e.target.value)} placeholder="0,00" className="w-full bg-slate-50 border-2 border-transparent focus:border-emerald-600 rounded-[24px] px-6 py-4 outline-none font-black text-2xl" required />
              </div>
              <button type="submit" className="w-full py-5 bg-emerald-600 text-white rounded-[24px] font-black uppercase tracking-widest">Confirmar Registro</button>
            </form>
          </div>
        </div>
      )}

      {isDepositModalOpen && (
        <div className="fixed inset-0 z-[400] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-md rounded-[40px] shadow-2xl overflow-hidden border border-slate-100">
            <div className="p-8 border-b border-slate-50 flex justify-between items-center">
              <div className="flex items-center gap-3">
                 <div className="bg-blue-600 text-white p-3 rounded-2xl">
                   <Wallet size={24} />
                 </div>
                 <h3 className="text-xl font-black text-slate-900 uppercase italic">Novo Aporte</h3>
              </div>
              <button onClick={() => setIsDepositModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full"><X size={24} /></button>
            </div>
            <form onSubmit={handleSubmitDeposit} className="p-8 space-y-6">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 ml-2">Valor do Depósito</label>
                <input type="number" value={depositAmount} onChange={(e) => setDepositAmount(e.target.value)} placeholder="0,00" className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-600 rounded-[24px] px-6 py-4 outline-none font-black text-2xl" required />
              </div>
              <button type="submit" className="w-full py-5 bg-blue-600 text-white rounded-[24px] font-black uppercase tracking-widest">Confirmar Aporte</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default WealthManager;
