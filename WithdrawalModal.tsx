
import React, { useState } from 'react';
import { X, ArrowDownToLine, Clock, ShieldCheck, CreditCard, Banknote, Landmark } from 'lucide-react';
import { Account } from '../types';

interface WithdrawalModalProps {
  totalBalance: number;
  accounts: Account[];
  onClose: () => void;
  onConfirm: (amount: number) => void;
}

const WithdrawalModal: React.FC<WithdrawalModalProps> = ({ totalBalance, accounts, onClose, onConfirm }) => {
  const [amount, setAmount] = useState<string>('');
  const [selectedBankId, setSelectedBankId] = useState<string>(accounts[0]?.id || '');

  const handleConfirm = () => {
    const val = parseFloat(amount);
    if (val > 0 && val <= totalBalance) {
      onConfirm(val);
    }
  };

  const selectedBank = accounts.find(a => a.id === selectedBankId);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-lg rounded-[40px] shadow-2xl overflow-hidden border border-slate-100 flex flex-col">
        <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-slate-50/30">
          <div className="flex items-center gap-3">
             <div className="bg-slate-900 text-white p-3 rounded-2xl">
               <ArrowDownToLine size={24} />
             </div>
             <div>
                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tighter italic">Solicitar Saque</h3>
                <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest flex items-center gap-1">
                  <Clock size={12} />
                  Garantia de 1 Hora na conta
                </p>
             </div>
          </div>
          <button onClick={onClose} className="p-3 hover:bg-slate-100 rounded-full transition-colors text-slate-400">
            <X size={24} />
          </button>
        </div>

        <div className="p-8 space-y-8">
           {/* Info Box */}
           <div className="bg-blue-600 p-6 rounded-[32px] text-white shadow-xl shadow-blue-200 relative overflow-hidden">
              <div className="relative z-10 flex items-center justify-between">
                 <div>
                    <p className="text-[10px] font-bold uppercase text-blue-100 tracking-widest mb-1">Saldo Total Sacável</p>
                    <h4 className="text-3xl font-black">
                      {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(totalBalance)}
                    </h4>
                 </div>
                 <Landmark size={48} className="opacity-20" />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white/10 w-24 h-24 rounded-full blur-2xl"></div>
           </div>

           {/* Amount Input */}
           <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 ml-2">Valor para Retirada</label>
              <div className="relative">
                 <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-black text-slate-400">R$</span>
                 <input 
                   type="number"
                   value={amount}
                   onChange={(e) => setAmount(e.target.value)}
                   placeholder="0,00"
                   className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-600 rounded-[32px] pl-16 pr-8 py-8 text-4xl font-black text-slate-900 outline-none transition-all placeholder:text-slate-200"
                 />
              </div>
           </div>

           {/* Target Bank */}
           <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 ml-2">Conta de Destino (PIX/TED)</label>
              <div className="grid grid-cols-1 gap-3">
                 {accounts.map(acc => (
                   <button 
                     key={acc.id}
                     onClick={() => setSelectedBankId(acc.id)}
                     className={`flex items-center justify-between p-5 rounded-2xl border-2 transition-all ${
                       selectedBankId === acc.id ? 'border-blue-600 bg-blue-50' : 'border-slate-100 bg-white hover:border-slate-200'
                     }`}
                   >
                     <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-xl ${selectedBankId === acc.id ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
                           <Landmark size={20} />
                        </div>
                        <div className="text-left">
                           <p className="font-bold text-slate-900 text-sm">{acc.bankName}</p>
                           <p className="text-[10px] text-slate-500 font-medium uppercase">{acc.accountType}</p>
                        </div>
                     </div>
                     {selectedBankId === acc.id && <div className="w-4 h-4 rounded-full bg-blue-600 flex items-center justify-center"><div className="w-2 h-2 bg-white rounded-full"></div></div>}
                   </button>
                 ))}
              </div>
           </div>
        </div>

        <div className="p-8 bg-slate-50 flex flex-col items-center gap-6">
           <div className="flex items-center gap-2 text-slate-500">
              <ShieldCheck className="text-emerald-500" size={18} />
              <span className="text-xs font-bold uppercase tracking-widest">Protocolo de Segurança Ativo</span>
           </div>
           
           <button 
             onClick={handleConfirm}
             disabled={!amount || parseFloat(amount) <= 0 || parseFloat(amount) > totalBalance}
             className={`w-full py-6 rounded-3xl font-black uppercase tracking-[0.2em] shadow-2xl transition-all flex items-center justify-center gap-3 ${
               amount && parseFloat(amount) > 0 && parseFloat(amount) <= totalBalance
               ? 'bg-slate-900 text-white hover:bg-slate-800 shadow-slate-300' 
               : 'bg-slate-200 text-slate-400 cursor-not-allowed'
             }`}
           >
             Confirmar Saque Instantâneo
           </button>
           
           <p className="text-[9px] text-slate-400 font-medium text-center px-8 uppercase leading-relaxed tracking-widest">
             Ao confirmar, o valor será debitado do seu saldo FinanceIQ e transferido para a conta bancária selecionada em até 60 minutos úteis via sistema interbancário PIX.
           </p>
        </div>
      </div>
    </div>
  );
};

export default WithdrawalModal;
