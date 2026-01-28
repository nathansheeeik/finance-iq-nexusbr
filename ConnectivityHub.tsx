
import React, { useState } from 'react';
import { Share2, ShieldCheck, Landmark, Plus, Check, Loader2, Smartphone, Lock, Globe } from 'lucide-react';

interface Bank {
  id: string;
  name: string;
  color: string;
  status: 'connected' | 'available';
}

const BANKS: Bank[] = [
  { id: 'itau', name: 'Itaú Unibanco', color: 'bg-orange-500', status: 'connected' },
  { id: 'bradesco', name: 'Bradesco', color: 'bg-red-600', status: 'available' },
  { id: 'nubank', name: 'Nubank', color: 'bg-purple-600', status: 'connected' },
  { id: 'santander', name: 'Santander', color: 'bg-red-500', status: 'available' },
  { id: 'btg', name: 'BTG Pactual', color: 'bg-slate-900', status: 'available' },
  { id: 'xp', name: 'XP Investimentos', color: 'bg-amber-400', status: 'connected' }
];

const ConnectivityHub: React.FC = () => {
  const [connectingId, setConnectingId] = useState<string | null>(null);

  const handleConnect = (id: string) => {
    setConnectingId(id);
    setTimeout(() => setConnectingId(null), 3000); // Simulação de handshake
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-white p-10 rounded-[48px] shadow-sm border border-slate-100">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h3 className="text-3xl font-black italic tracking-tighter uppercase">Nexus Connectivity</h3>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mt-1">Conexão via API Open Finance Protocol V4.2</p>
          </div>
          <div className="flex items-center gap-3 bg-blue-50 text-blue-600 px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest">
            <Globe className="animate-spin-slow" size={18} />
            Global Sync Active
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BANKS.map((bank) => (
            <div key={bank.id} className="group bg-slate-50 border-2 border-transparent hover:border-blue-500 hover:bg-white p-6 rounded-[32px] transition-all duration-300 relative overflow-hidden">
              <div className="flex items-center justify-between mb-6">
                <div className={`w-14 h-14 ${bank.color} rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg`}>
                  {bank.name.charAt(0)}
                </div>
                {bank.status === 'connected' ? (
                  <div className="bg-emerald-100 text-emerald-600 px-3 py-1 rounded-lg text-[9px] font-black uppercase flex items-center gap-1">
                    <Check size={12} />
                    Ativo
                  </div>
                ) : (
                  <div className="bg-slate-200 text-slate-500 px-3 py-1 rounded-lg text-[9px] font-black uppercase">
                    Disponível
                  </div>
                )}
              </div>

              <h4 className="text-lg font-black text-slate-900 mb-1">{bank.name}</h4>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-6">Sincronização em tempo real</p>

              {bank.status === 'connected' ? (
                <button className="w-full py-4 bg-white border border-slate-200 rounded-2xl text-[10px] font-black uppercase text-slate-400 hover:text-red-500 hover:border-red-100 transition-all">
                  Desconectar
                </button>
              ) : (
                <button 
                  onClick={() => handleConnect(bank.id)}
                  disabled={connectingId !== null}
                  className="w-full py-4 bg-blue-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-500 transition-all flex items-center justify-center gap-2"
                >
                  {connectingId === bank.id ? <Loader2 className="animate-spin" size={14} /> : <Plus size={14} />}
                  {connectingId === bank.id ? 'Handshaking...' : 'Conectar Banco'}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-slate-900 p-10 rounded-[40px] text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Lock size={100} />
          </div>
          <h4 className="text-blue-400 font-black uppercase text-[10px] tracking-widest mb-4">Camada de Segurança</h4>
          <h3 className="text-2xl font-black italic mb-6">Criptografia End-to-End</h3>
          <p className="text-slate-400 text-sm leading-relaxed mb-8">
            Suas credenciais bancárias nunca tocam nossos servidores. A conexão é feita via Token de Acesso temporário (Oauth2) com validade de 90 dias.
          </p>
          <div className="flex items-center gap-4">
            <div className="bg-white/10 p-4 rounded-2xl">
               <ShieldCheck className="text-emerald-400" size={24} />
            </div>
            <div>
               <p className="text-xs font-black uppercase">Certificado de Auditoria</p>
               <p className="text-[10px] text-slate-500 font-bold">PCI-DSS Level 1 Compliant</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-sm flex items-center gap-8">
           <div className="bg-blue-100 p-6 rounded-[32px] text-blue-600">
             <Smartphone size={40} />
           </div>
           <div>
              <h4 className="text-xl font-black italic uppercase tracking-tighter mb-2">Nexus App Sync</h4>
              <p className="text-sm text-slate-500 leading-relaxed mb-4">Acesse seus dados bancários consolidados em qualquer dispositivo com autenticação biométrica.</p>
              <button className="text-blue-600 font-black text-[10px] uppercase tracking-widest flex items-center gap-2 hover:translate-x-1 transition-transform">
                Configurar Biometria
                <Share2 size={14} />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ConnectivityHub;
