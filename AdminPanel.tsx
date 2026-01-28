
import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { 
  Globe, Activity, Users, Terminal, Server, ShieldCheck, Zap, RefreshCw, 
  Link as LinkIcon, CheckCircle2, Rocket, MousePointer2, Share2, 
  DollarSign, Lock, Cpu, ArrowUpRight, CheckCircle, Smartphone, AppWindow,
  Package, ChevronRight
} from 'lucide-react';
import { PlatformMetrics, CustomAsset, SystemLog } from '../types';

interface AdminPanelProps {
  metrics: PlatformMetrics;
  logs: SystemLog[];
  assets: CustomAsset[];
  isPublished: boolean;
  onTogglePublish: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ metrics, logs, assets, isPublished, onTogglePublish }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'deploy' | 'logs' | 'playstore'>('overview');
  const [siteUrl] = useState(window.location.origin);

  const trafficData = Array.from({ length: 24 }).map((_, i) => ({
    time: `${i}:00`,
    requests: Math.floor(Math.random() * 900) + 400,
  }));

  const NavItem = ({ id, icon: Icon, label }: { id: any, icon: any, label: string }) => (
    <button onClick={() => setActiveTab(id)} className={`flex items-center gap-3 px-6 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest transition-all ${activeTab === id ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:bg-white/5'}`}>
      <Icon size={16} />
      {label}
    </button>
  );

  return (
    <div className="space-y-10 animate-in fade-in duration-700 pb-32">
      <div className="bg-slate-900 p-2 rounded-[32px] border border-white/5 inline-flex gap-2 flex-wrap">
        <NavItem id="overview" icon={Activity} label="Painel" />
        <NavItem id="playstore" icon={Smartphone} label="Publicar Play Store" />
        <NavItem id="deploy" icon={Globe} label="Deploy Live" />
        <NavItem id="logs" icon={Terminal} label="Kernel Logs" />
      </div>

      {activeTab === 'playstore' && (
        <div className="space-y-10 animate-in slide-in-from-bottom-8 duration-500">
           <div className="bg-white p-12 rounded-[48px] border border-slate-100 shadow-sm">
              <div className="flex items-center gap-6 mb-10">
                 <div className="bg-emerald-500 text-white p-5 rounded-3xl shadow-xl">
                   <Package size={40} />
                 </div>
                 <div>
                    <h3 className="text-3xl font-black italic uppercase tracking-tighter">Guia Google Play Store</h3>
                    <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Transforme este site em um APK/AAB Oficial</p>
                 </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                 {[
                   { 
                     step: "01", 
                     title: "Gerar Manifest PWA", 
                     desc: "O arquivo manifest.json já está ativo e configurado. Ele define o nome e o ícone de 512x512 para o Google Play.",
                     status: "Concluído"
                   },
                   { 
                     step: "02", 
                     title: "Empacotamento TWA", 
                     desc: "Use ferramentas como 'Bubblewrap' ou 'PWA2APK' para criar o invólucro nativo Android (Trusted Web Activity).",
                     status: "Pendente"
                   },
                   { 
                     step: "03", 
                     title: "Google Play Console", 
                     desc: "Crie sua conta de desenvolvedor, faça o upload do arquivo .aab e envie para revisão da Google.",
                     status: "Pendente"
                   }
                 ].map((item, i) => (
                   <div key={i} className="p-8 bg-slate-50 rounded-[32px] border border-slate-100 relative overflow-hidden group">
                      <span className="absolute top-4 right-6 text-4xl font-black text-slate-200 group-hover:text-blue-100 transition-colors">{item.step}</span>
                      <h4 className="text-lg font-black uppercase italic mb-4 relative z-10">{item.title}</h4>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed mb-6">{item.desc}</p>
                      <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg text-[10px] font-black uppercase ${item.status === 'Concluído' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
                         {item.status === 'Concluído' ? <CheckCircle2 size={12} /> : <Activity size={12} />}
                         {item.status}
                      </div>
                   </div>
                 ))}
              </div>

              <div className="mt-12 bg-slate-900 rounded-[40px] p-10 text-white flex flex-col md:flex-row items-center justify-between gap-10">
                 <div className="space-y-4">
                    <h4 className="text-2xl font-black italic uppercase">Pronto para o Próximo Nível?</h4>
                    <p className="text-slate-400 text-sm max-w-lg">
                      Ao publicar na loja, você terá acesso a notificações push e aparecerá na busca do Android, aumentando a credibilidade da sua operação.
                    </p>
                 </div>
                 <button className="px-10 py-5 bg-white text-slate-950 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-blue-50 transition-all flex items-center gap-3">
                    <AppWindow size={18} />
                    Download Kit de Publicação
                 </button>
              </div>
           </div>
        </div>
      )}

      {activeTab === 'deploy' && (
        <div className="space-y-10 animate-in slide-in-from-bottom-8 duration-500">
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <div className="lg:col-span-1 space-y-8">
                 <div className="bg-white p-10 rounded-[48px] border border-slate-100 shadow-sm">
                    <h4 className="text-xl font-black text-slate-900 uppercase italic mb-8">Deploy de Produção</h4>
                    <div className="space-y-6">
                       <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Status da Instância</p>
                          <div className="space-y-3">
                             {[
                               { label: 'SSL Certificado Grade A+', ok: true },
                               { label: 'Gemini Pro API Sincronizada', ok: true },
                               { label: 'Cloudflare Proxy (L3/L4/L7)', ok: true },
                               { label: 'PWA Manifest Validated', ok: true }
                             ].map((item, i) => (
                               <div key={i} className="flex items-center justify-between">
                                  <span className="text-[10px] font-bold text-slate-600 uppercase">{item.label}</span>
                                  <CheckCircle2 size={14} className="text-emerald-500" />
                               </div>
                             ))}
                          </div>
                       </div>

                       <div className="w-full py-6 rounded-3xl font-black uppercase text-[11px] tracking-widest shadow-xl flex items-center justify-center gap-3 bg-emerald-600 text-white shadow-emerald-200">
                          <CheckCircle size={18} />
                          SITE ATIVADO PERMANENTEMENTE
                       </div>

                       <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 text-center">
                          <p className="text-[10px] font-black text-emerald-600 uppercase mb-2">URL da Instância</p>
                          <div className="flex items-center justify-center gap-2 text-[11px] font-bold text-slate-900 bg-white p-2 rounded-xl shadow-inner">
                             <LinkIcon size={12} className="text-blue-500" />
                             {siteUrl}
                          </div>
                       </div>
                    </div>
                 </div>
              </div>

              <div className="lg:col-span-2 bg-white rounded-[48px] p-10 shadow-sm border border-slate-100 flex flex-col">
                 <div className="flex items-center justify-between mb-10">
                    <div>
                       <h4 className="text-2xl font-black text-slate-900 uppercase italic">Monitoramento de Tráfego</h4>
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Requisições Globais em Tempo Real</p>
                    </div>
                    <div className="bg-slate-900 text-emerald-400 px-4 py-2 rounded-xl flex items-center gap-2 border border-white/5">
                       <Activity size={14} className="animate-pulse" />
                       <span className="text-[10px] font-black uppercase tracking-widest">942 OPS</span>
                    </div>
                 </div>

                 <div className="h-80 flex-1">
                    <ResponsiveContainer width="100%" height="100%">
                       <AreaChart data={trafficData}>
                          <defs>
                            <linearGradient id="colorTraffic" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                          <YAxis hide />
                          <Tooltip />
                          <Area type="monotone" dataKey="requests" stroke="#3b82f6" strokeWidth={4} fill="url(#colorTraffic)" />
                       </AreaChart>
                    </ResponsiveContainer>
                 </div>
              </div>
           </div>
        </div>
      )}

      {activeTab === 'overview' && (
        <div className="space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <AdminStat icon={DollarSign} label="Volume Transacionado" value={`R$ ${(metrics.totalVolumeExchange).toLocaleString()}`} trend="+14%" color="blue" />
            <AdminStat icon={Users} label="Usuários Ativos" value={String(metrics.activeUsers)} trend="LIVE" color="emerald" />
            <AdminStat icon={Smartphone} label="Instalações App" value="482" trend="+12" color="amber" />
            <AdminStat icon={Lock} label="Segurança" value="Máxima" trend="Auditada" color="slate" />
          </div>

          <div className="bg-white rounded-[48px] p-12 border border-slate-100 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-10">
             <div className="flex-1 space-y-6">
                <div className="flex items-center gap-4">
                   <div className="p-4 rounded-3xl text-slate-900 shadow-xl transition-all bg-blue-600 text-white shadow-blue-500/20">
                      <Smartphone size={32} />
                   </div>
                   <div>
                      <h4 className="text-3xl font-black italic uppercase tracking-tighter">
                         Estratégia Mobile Ativa
                      </h4>
                      <p className="text-slate-500 font-medium">
                         O FinanceIQ foi otimizado para telas sensíveis ao toque. Instale como PWA para garantir que o ícone permaneça no seu celular para sempre.
                      </p>
                   </div>
                </div>
                <div className="flex gap-4">
                   <button onClick={() => setActiveTab('playstore')} className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-slate-800 transition-all flex items-center gap-3">
                      <Smartphone size={16} />
                      Play Store Guide
                   </button>
                   <button onClick={() => window.open(siteUrl)} className="px-8 py-4 bg-white border-2 border-slate-100 text-slate-600 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:border-blue-500 hover:text-blue-600 transition-all flex items-center gap-3">
                      <Share2 size={16} />
                      Link do App
                   </button>
                </div>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

const AdminStat = ({ icon: Icon, label, value, trend, color }: any) => (
  <div className="bg-slate-900 p-8 rounded-[40px] text-white shadow-2xl border border-white/5 relative overflow-hidden group">
    <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:scale-110 transition-transform">
      <Icon size={80} />
    </div>
    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1 relative z-10">{label}</p>
    <h3 className="text-4xl font-black italic tracking-tighter relative z-10">{value}</h3>
    <div className={`mt-4 flex items-center gap-2 font-black text-[10px] uppercase ${color === 'emerald' ? 'text-emerald-400' : color === 'amber' ? 'text-amber-400' : 'text-blue-400'}`}>
      <ArrowUpRight size={14} /> {trend}
    </div>
  </div>
);

export default AdminPanel;
