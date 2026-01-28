
import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import { TrendingUp, TrendingDown, Wallet, CreditCard, Activity, Sparkles, ShieldCheck, Target, Landmark, ArrowUpRight } from 'lucide-react';
import { Account, Transaction } from '../types';

interface DashboardProps {
  accounts: Account[];
  transactions: Transaction[];
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

const Dashboard: React.FC<DashboardProps> = ({ accounts, transactions }) => {
  const totalBalance = accounts.reduce((acc, curr) => acc + curr.balance, 0);

  // Process chart data
  const categoryData = transactions.reduce((acc: any[], curr) => {
    if (curr.type === 'saida') {
      const existing = acc.find(item => item.name === curr.category);
      if (existing) {
        existing.value += curr.amount;
      } else {
        acc.push({ name: curr.category, value: curr.amount });
      }
    }
    return acc;
  }, []);

  const monthlyData = [
    { name: 'Jan', income: 4000, expense: 2400 },
    { name: 'Fev', income: 3000, expense: 1398 },
    { name: 'Mar', income: 5000, expense: 3200 },
    { name: 'Abr', income: 4500, expense: 3908 },
    { name: 'Mai', income: 6890, expense: 4800 },
    { name: 'Jun', income: 8390, expense: 4100 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      
      {/* Top Summary Card: Consolidated Balance & Growth */}
      <div className="bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-950 rounded-[48px] p-10 text-white shadow-2xl relative overflow-hidden flex flex-col xl:flex-row items-center justify-between gap-10 group">
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
         <div className="absolute -top-24 -left-24 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl group-hover:bg-blue-400/30 transition-colors duration-1000"></div>
         
         <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="bg-white/10 backdrop-blur-2xl p-6 rounded-[32px] border border-white/20 shadow-xl group-hover:scale-110 transition-transform duration-700">
               <Landmark size={56} className="text-blue-100" />
            </div>
            <div>
               <p className="text-[10px] font-black text-blue-300 uppercase tracking-[0.4em] mb-2">Patrimônio Global Consolidado</p>
               <h2 className="text-6xl md:text-7xl font-black italic tracking-tighter">
                  {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(totalBalance)}
               </h2>
               <div className="flex flex-wrap items-center gap-4 mt-4">
                  {/* Visual Daily Growth Indicator */}
                  <div className="flex items-center gap-2 bg-emerald-500/20 text-emerald-400 px-5 py-2 rounded-full border border-emerald-500/20 shadow-lg shadow-emerald-500/10">
                     <TrendingUp size={16} className="animate-bounce" />
                     <span className="text-sm font-black italic">+2.45%</span>
                  </div>
                  <div className="flex items-center gap-2">
                     <span className="text-[11px] font-black text-emerald-400">
                        +R$ 1.450,20 (Hoje)
                     </span>
                     <div className="h-4 w-px bg-white/10 mx-2 hidden sm:block"></div>
                     <span className="text-[10px] font-black text-blue-300 uppercase tracking-widest opacity-60 hidden sm:block">Open Finance Active</span>
                  </div>
               </div>
            </div>
         </div>

         <div className="relative z-10 flex flex-col sm:flex-row gap-4 w-full xl:w-auto">
            <div className="bg-black/20 backdrop-blur-md px-10 py-8 rounded-[40px] border border-white/5 text-center flex-1">
               <p className="text-[10px] font-black text-blue-300 uppercase tracking-widest mb-2">Entradas Mensais</p>
               <p className="text-3xl font-black text-emerald-400">R$ 8.500,00</p>
            </div>
            <div className="bg-black/20 backdrop-blur-md px-10 py-8 rounded-[40px] border border-white/5 text-center flex-1">
               <p className="text-[10px] font-black text-blue-300 uppercase tracking-widest mb-2">Saídas Mensais</p>
               <p className="text-3xl font-black text-red-400">R$ 4.250,80</p>
            </div>
         </div>
      </div>

      {/* Financial Health & Predictive Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Financial Health Score */}
        <div className="bg-slate-900 rounded-[48px] p-10 text-white flex flex-col items-center justify-center text-center shadow-2xl relative overflow-hidden group">
           <div className="absolute inset-0 bg-blue-600/10 blur-[100px] pointer-events-none"></div>
           <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-8 relative z-10">Nexus Health Score</p>
           
           <div className="relative w-48 h-48 flex items-center justify-center mb-8">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="96" cy="96" r="80" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-800" />
                <circle cx="96" cy="96" r="80" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray="502" strokeDashoffset="120" className="text-blue-500 transition-all duration-1000" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                 <span className="text-5xl font-black italic">845</span>
                 <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest mt-1">Excellent</span>
              </div>
           </div>
           
           <div className="flex gap-4 relative z-10">
              <div className="bg-white/5 px-4 py-2 rounded-xl">
                 <p className="text-[8px] font-bold text-slate-500 uppercase">Reserva</p>
                 <p className="text-xs font-bold text-emerald-400">R$ 15k</p>
              </div>
              <div className="bg-white/5 px-4 py-2 rounded-xl">
                 <p className="text-[8px] font-bold text-slate-500 uppercase">Dívida</p>
                 <p className="text-xs font-bold text-red-400">R$ 0</p>
              </div>
           </div>
        </div>

        {/* Predictive AI Card */}
        <div className="lg:col-span-2 bg-white rounded-[48px] p-10 border border-slate-100 shadow-sm flex flex-col md:flex-row items-center gap-10">
           <div className="flex-1 space-y-6">
              <div className="flex items-center gap-3">
                 <Sparkles className="text-blue-600" size={24} />
                 <h3 className="text-2xl font-black italic uppercase tracking-tighter">Previsão Nexus IA</h3>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">
                 Baseado no seu fluxo de caixa dos últimos 30 dias, projetamos um saldo final de mês de <span className="text-slate-900 font-bold">R$ 64.250,00</span> (+5.8% de crescimento).
              </p>
              <div className="flex gap-4">
                 <div className="flex items-center gap-2 text-emerald-600 font-black text-xs">
                    <TrendingUp size={16} />
                    <span>ALTA PROBABILIDADE</span>
                 </div>
                 <div className="flex items-center gap-2 text-blue-600 font-black text-xs">
                    <ShieldCheck size={16} />
                    <span>ESTRATÉGIA VALIDADA</span>
                 </div>
              </div>
           </div>
           <div className="w-full md:w-64 h-32">
              <ResponsiveContainer width="100%" height="100%">
                 <LineChart data={monthlyData}>
                    <Line type="monotone" dataKey="income" stroke="#3b82f6" strokeWidth={4} dot={false} />
                    <Line type="monotone" dataKey="expense" stroke="#94a3b8" strokeWidth={2} dot={false} strokeDasharray="5 5" />
                 </LineChart>
              </ResponsiveContainer>
              <p className="text-[9px] text-center text-slate-400 uppercase font-bold mt-4">Projeção de 60 dias (Kernel Gemini)</p>
           </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Fluxo de Caixa */}
        <div className="lg:col-span-2 bg-white p-10 rounded-[48px] shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-xl font-black italic tracking-tighter uppercase">Fluxo de Liquidez</h3>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Comparativo de entradas e saídas</p>
            </div>
            <select className="bg-slate-50 border-none text-xs font-black text-slate-500 rounded-xl px-4 py-2 outline-none uppercase tracking-widest">
              <option>Últimos 6 meses</option>
              <option>Último ano</option>
            </select>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 'bold'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 'bold'}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}} 
                  contentStyle={{borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '20px'}}
                />
                <Bar dataKey="income" name="Entradas" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                <Bar dataKey="expense" name="Saídas" fill="#cbd5e1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gastos por Categoria */}
        <div className="bg-white p-10 rounded-[48px] shadow-sm border border-slate-100">
          <h3 className="text-xl font-black italic tracking-tighter uppercase mb-10">Top Categorias</h3>
          <div className="h-56 relative mb-8">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  innerRadius={65}
                  outerRadius={85}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {categoryData.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
               <span className="text-[9px] text-slate-400 uppercase font-black tracking-widest">Total Out</span>
               <span className="text-2xl font-black text-slate-900">R$ 4.8k</span>
            </div>
          </div>
          <div className="space-y-4">
            {categoryData.slice(0, 4).map((item: any, index: number) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-tight">{item.name}</span>
                </div>
                <span className="text-sm font-black text-slate-900">
                  {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.value)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Accounts List */}
      <div className="bg-white rounded-[48px] shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-10 border-b border-slate-100 flex justify-between items-center">
          <div>
            <h3 className="text-xl font-black italic tracking-tighter uppercase">Nós da Rede Bancária</h3>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Instituições sincronizadas via Open Finance</p>
          </div>
          <button className="text-blue-600 text-xs font-black uppercase tracking-widest hover:underline flex items-center gap-2">
            Adicionar Nó
            <Target size={14} />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 divide-x divide-slate-100">
          {accounts.map(account => (
            <div key={account.id} className="p-10 hover:bg-slate-50 transition-colors flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 bg-slate-900 text-white rounded-2xl flex items-center justify-center text-xl font-black shadow-lg">
                  {account.bankName.charAt(0)}
                </div>
                <div className="text-right">
                   <p className="text-[9px] font-black text-slate-400 uppercase">Status</p>
                   <span className="text-[9px] font-black text-emerald-500 uppercase">Sincronizado</span>
                </div>
              </div>
              <div>
                <p className="font-black text-slate-900 text-lg italic tracking-tight">{account.bankName}</p>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{account.accountType} • {account.lastUpdate}</p>
              </div>
              <div className="pt-4 border-t border-slate-100 flex justify-between items-end">
                <div>
                   <p className="text-[9px] font-bold text-slate-400 uppercase">Saldo</p>
                   <p className="text-2xl font-black text-slate-900">
                     {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: account.currency }).format(account.balance)}
                   </p>
                </div>
                <TrendingUp size={20} className="text-emerald-500" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
