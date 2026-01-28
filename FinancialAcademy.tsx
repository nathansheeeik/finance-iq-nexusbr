
import React, { useState, useEffect } from 'react';
import { 
  ScatterChart, 
  Scatter, 
  XAxis, 
  YAxis, 
  ZAxis, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  LineChart,
  Line,
  CartesianGrid,
  Legend
} from 'recharts';
import { 
  Lightbulb, 
  ShieldCheck, 
  TrendingUp, 
  BookOpen, 
  Target, 
  Award,
  ChevronRight,
  Sparkles,
  GraduationCap,
  BrainCircuit,
  Loader2,
  Lock,
  Unlock,
  Coins,
  CreditCard,
  QrCode,
  X,
  CheckCircle2,
  Play,
  ArrowRightLeft,
  Banknote
} from 'lucide-react';
import { Account, Course } from '../types';
import { getFinancialEducationTips } from '../services/geminiService';

interface AcademyProps {
  accounts: Account[];
  iqTokens: number;
  courses: Course[];
  onRecharge: (amount: number) => void;
  onUnlock: (courseId: string) => boolean;
  onConvertTokens: (tokens: number) => void;
}

const TOKEN_VALUE = 0.50;
const CONVERSION_FEE = 0.02;

const FinancialAcademy: React.FC<AcademyProps> = ({ accounts, iqTokens, courses, onRecharge, onUnlock, onConvertTokens }) => {
  const [dynamicTips, setDynamicTips] = useState<any[]>([]);
  const [isLoadingTips, setIsLoadingTips] = useState(true);
  const [isRechargeModalOpen, setIsRechargeModalOpen] = useState(false);
  const [isConvertModalOpen, setIsConvertModalOpen] = useState(false);
  const [rechargeStep, setRechargeStep] = useState<'options' | 'pix' | 'success'>('options');
  const [selectedRecharge, setSelectedRecharge] = useState<number>(50);
  const [tokensToConvert, setTokensToConvert] = useState<number>(0);

  useEffect(() => {
    const fetchTips = async () => {
      setIsLoadingTips(true);
      try {
        const tips = await getFinancialEducationTips(accounts);
        setDynamicTips(tips);
      } catch (error) {
        console.error("Failed to fetch education tips:", error);
      } finally {
        setIsLoadingTips(false);
      }
    };
    fetchTips();
  }, [accounts]);

  const startRecharge = (amount: number) => {
    setSelectedRecharge(amount);
    setRechargeStep('pix');
  };

  const confirmPix = () => {
    onRecharge(selectedRecharge);
    setRechargeStep('success');
  };

  const closeRecharge = () => {
    setIsRechargeModalOpen(false);
    setRechargeStep('options');
  };

  const handleConversion = () => {
    if (tokensToConvert > 0 && tokensToConvert <= iqTokens) {
      onConvertTokens(tokensToConvert);
      setIsConvertModalOpen(false);
      setTokensToConvert(0);
    }
  };

  const grossVal = tokensToConvert * TOKEN_VALUE;
  const feeVal = grossVal * CONVERSION_FEE;
  const netVal = grossVal - feeVal;

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      
      {/* Recharge Modal */}
      {isRechargeModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-md rounded-[32px] shadow-2xl overflow-hidden">
            <div className="p-6 flex justify-between items-center border-b border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <Coins className="text-blue-600" />
                Recarregar IQ Tokens
              </h3>
              <button onClick={closeRecharge} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                <X size={20} className="text-slate-400" />
              </button>
            </div>

            <div className="p-8">
              {rechargeStep === 'options' && (
                <div className="space-y-4">
                  <p className="text-sm text-slate-500 mb-6">Escolha um pacote para desbloquear conteúdos exclusivos e avançados.</p>
                  {[
                    { tokens: 50, price: 49.90, label: 'Estrategista' },
                    { tokens: 100, price: 89.90, label: 'Master' },
                    { tokens: 250, price: 199.90, label: 'Investidor Elite' },
                  ].map((opt) => (
                    <button 
                      key={opt.tokens}
                      onClick={() => startRecharge(opt.tokens)}
                      className="w-full group flex items-center justify-between p-5 bg-slate-50 rounded-2xl border-2 border-transparent hover:border-blue-500 hover:bg-blue-50 transition-all"
                    >
                      <div className="flex items-center gap-4">
                        <div className="bg-blue-100 text-blue-600 p-3 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-all">
                          <Coins size={24} />
                        </div>
                        <div className="text-left">
                          <p className="font-bold text-slate-900">{opt.tokens} IQ Tokens</p>
                          <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{opt.label}</p>
                        </div>
                      </div>
                      <span className="font-black text-blue-600">R$ {opt.price.toFixed(2)}</span>
                    </button>
                  ))}
                </div>
              )}

              {rechargeStep === 'pix' && (
                <div className="text-center space-y-6">
                  <div className="bg-slate-100 p-8 rounded-3xl inline-block mb-4">
                    <QrCode size={180} className="text-slate-900" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-slate-900">Pagamento via PIX</h4>
                    <p className="text-sm text-slate-500">Escaneie o código acima para concluir sua recarga de {selectedRecharge} tokens.</p>
                  </div>
                  <button 
                    onClick={confirmPix}
                    className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
                  >
                    Já realizei o pagamento
                  </button>
                </div>
              )}

              {rechargeStep === 'success' && (
                <div className="text-center space-y-6 py-8">
                  <div className="bg-emerald-100 text-emerald-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                    <CheckCircle2 size={48} />
                  </div>
                  <div>
                    <h4 className="font-black text-2xl text-slate-900">Recarga Concluída!</h4>
                    <p className="text-slate-500 mt-2">Você acaba de investir no seu ativo mais valioso: **Você.**</p>
                  </div>
                  <button 
                    onClick={closeRecharge}
                    className="w-full bg-slate-900 text-white font-bold py-4 rounded-2xl hover:bg-slate-800 transition-all"
                  >
                    Voltar para Academia
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Convert Modal */}
      {isConvertModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-md rounded-[32px] shadow-2xl overflow-hidden">
            <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
               <div className="flex items-center gap-3">
                  <div className="bg-blue-600 text-white p-3 rounded-2xl">
                    <ArrowRightLeft size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-slate-900 italic tracking-tighter uppercase">IQ Exchange</h3>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Conversão Intelectual</p>
                  </div>
               </div>
               <button onClick={() => setIsConvertModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full">
                 <X size={20} className="text-slate-400" />
               </button>
            </div>

            <div className="p-8 space-y-8">
               <div className="bg-slate-900 p-6 rounded-[24px] text-white">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Saldo Disponível</span>
                    <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Cotação: R$ 0,50</span>
                  </div>
                  <div className="text-3xl font-black">{iqTokens} IQT</div>
                  <p className="text-xs text-slate-400 mt-1">Total estimado: R$ {(iqTokens * TOKEN_VALUE).toFixed(2)}</p>
               </div>

               <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-2">Quantidade para converter</label>
                  <input 
                    type="range"
                    min="0"
                    max={iqTokens}
                    step="1"
                    value={tokensToConvert}
                    onChange={(e) => setTokensToConvert(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                  <div className="flex justify-between mt-4">
                    <div className="bg-slate-50 p-4 rounded-2xl flex-1 mr-2 border border-slate-100">
                      <p className="text-[9px] font-black text-slate-400 uppercase mb-1">Converter</p>
                      <p className="text-lg font-black text-slate-900">{tokensToConvert} Tokens</p>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-2xl flex-1 ml-2 border border-blue-100">
                      <p className="text-[9px] font-black text-blue-400 uppercase mb-1">Bruto (R$)</p>
                      <p className="text-lg font-black text-blue-700">R$ {grossVal.toFixed(2)}</p>
                    </div>
                  </div>
               </div>

               <div className="space-y-3">
                  <div className="flex justify-between text-xs font-bold px-2">
                    <span className="text-slate-400 uppercase">Taxa de Conversão (2%)</span>
                    <span className="text-red-500">- R$ {feeVal.toFixed(2)}</span>
                  </div>
                  <div className="h-px bg-slate-100"></div>
                  <div className="flex justify-between items-center px-2">
                    <span className="text-sm font-black text-slate-900 uppercase italic">Valor Líquido</span>
                    <span className="text-2xl font-black text-emerald-600">R$ {netVal.toFixed(2)}</span>
                  </div>
               </div>
            </div>

            <div className="p-8 pt-0">
               <button 
                 onClick={handleConversion}
                 disabled={tokensToConvert <= 0}
                 className={`w-full py-6 rounded-3xl font-black uppercase tracking-[0.2em] shadow-xl transition-all ${
                   tokensToConvert > 0 ? 'bg-blue-600 text-white hover:bg-blue-500 shadow-blue-200' : 'bg-slate-100 text-slate-400'
                 }`}
               >
                 Confirmar Conversão
               </button>
               <p className="text-[9px] text-slate-400 text-center mt-6 uppercase font-bold tracking-widest opacity-60">
                 Os fundos serão depositados instantaneamente em sua conta de investimento XP.
               </p>
            </div>
          </div>
        </div>
      )}

      {/* Header Section */}
      <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 rounded-[40px] p-12 text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-xl px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-8 border border-white/20">
              <GraduationCap size={16} className="text-blue-400" />
              <span>Plataforma de Alta Performance</span>
            </div>
            <h2 className="text-5xl font-black mb-6 leading-tight">Construa sua <span className="text-blue-400">Liberdade</span> Intelectual.</h2>
            <p className="text-slate-300 text-lg leading-relaxed mb-10 max-w-lg">
              Cada IQ Token vale **R$ 0,50**. Desbloqueie estratégias ou converta seu conhecimento em capital real hoje mesmo.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => setIsConvertModalOpen(true)}
                className="bg-white text-slate-950 px-8 py-4 rounded-2xl font-black shadow-xl shadow-white/10 transition-all flex items-center space-x-3 group"
              >
                <ArrowRightLeft size={20} className="text-blue-600" />
                <span>Converter para Real</span>
              </button>
              <button 
                onClick={() => setIsRechargeModalOpen(true)}
                className="bg-blue-500 hover:bg-blue-400 text-white px-8 py-4 rounded-2xl font-black shadow-xl shadow-blue-500/30 transition-all flex items-center space-x-3 group"
              >
                <Coins size={20} className="group-hover:rotate-12 transition-transform" />
                <span>Recarregar Tokens</span>
              </button>
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-500 blur-[100px] opacity-20 rounded-full animate-pulse"></div>
              <div className="relative bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="flex items-center justify-between mb-8">
                  <h4 className="font-bold text-xl">Carteira Intelectual</h4>
                  <div className="bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-lg text-[10px] font-black uppercase">Ativo</div>
                </div>
                
                <div className="space-y-6">
                   <div>
                     <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Saldo IQT</p>
                     <p className="text-3xl font-black text-white">{iqTokens} Tokens</p>
                   </div>
                   <div className="h-px bg-white/10"></div>
                   <div>
                     <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Valor em Dinheiro (Liquidez)</p>
                     <p className="text-3xl font-black text-emerald-400">R$ {(iqTokens * TOKEN_VALUE).toFixed(2)}</p>
                   </div>
                </div>

                <div className="mt-8 flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                   <ShieldCheck size={14} className="text-blue-500" />
                   Garantia FinanceIQ Exchange
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 right-0 w-1/4 h-1/4 opacity-5 pointer-events-none translate-x-10 translate-y-10">
          <Target size={300} />
        </div>
      </div>

      {/* Advanced Courses Section */}
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-black text-slate-900">Conteúdo de Elite</h3>
            <p className="text-slate-500">Masterclasses avançadas para quem quer ir além do básico.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div key={course.id} className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-slate-100 group hover:shadow-xl hover:-translate-y-2 transition-all duration-500 flex flex-col">
              <div className="h-48 relative overflow-hidden">
                <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                    course.level === 'Master' ? 'bg-purple-600 text-white' : 
                    course.level === 'Avançado' ? 'bg-amber-600 text-white' : 'bg-blue-600 text-white'
                  }`}>
                    {course.level}
                  </span>
                </div>
                {!course.isUnlocked && (
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px]">
                    <div className="bg-white/20 backdrop-blur-md p-4 rounded-full text-white border border-white/30">
                      <Lock size={32} />
                    </div>
                  </div>
                )}
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h4 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2">{course.title}</h4>
                <p className="text-sm text-slate-500 mb-6 flex-1 line-clamp-3 leading-relaxed">{course.description}</p>
                
                {course.isUnlocked ? (
                  <button className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center space-x-2 hover:bg-slate-800 transition-all">
                    <Play size={20} />
                    <span>Acessar Masterclass</span>
                  </button>
                ) : (
                  <button 
                    onClick={() => {
                      if (onUnlock(course.id)) {
                        // Success unlock handled in parent state
                      } else {
                        setIsRechargeModalOpen(true);
                      }
                    }}
                    className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center space-x-3 border-2 transition-all ${
                      iqTokens >= course.cost 
                        ? 'bg-blue-50 border-blue-100 text-blue-600 hover:bg-blue-100' 
                        : 'bg-slate-50 border-slate-100 text-slate-400'
                    }`}
                  >
                    <Unlock size={20} />
                    <span>Desbloquear por {course.cost} Tokens</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="bg-white p-10 rounded-[40px] shadow-sm border border-slate-100 relative overflow-hidden">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-2xl font-black text-slate-900 flex items-center gap-3">
              <Sparkles className="text-blue-500" />
              Direto da IA IQ
            </h3>
            {isLoadingTips && <Loader2 size={24} className="text-blue-500 animate-spin" />}
          </div>

          <div className="space-y-6">
            {isLoadingTips ? (
              <div className="space-y-4 animate-pulse">
                <div className="h-32 bg-slate-100 rounded-3xl" />
                <div className="h-32 bg-slate-100 rounded-3xl" />
              </div>
            ) : (
              dynamicTips.map((tip, idx) => (
                <div key={idx} className="group p-6 bg-slate-50 rounded-3xl border-2 border-transparent hover:border-blue-500 hover:bg-white transition-all duration-300">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-blue-600 text-white p-2 rounded-xl group-hover:scale-110 transition-transform">
                      <BrainCircuit size={20} />
                    </div>
                    <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{tip.category}</span>
                  </div>
                  <h4 className="font-bold text-lg text-slate-900 mb-2">{tip.title}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">{tip.content}</p>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-slate-900 p-10 rounded-[40px] shadow-xl text-white">
          <div className="flex items-center justify-between mb-10">
             <div>
              <h3 className="text-2xl font-black">Regras de Conversão</h3>
              <p className="text-slate-400">Transparência na IQ Exchange.</p>
             </div>
             <Banknote className="text-emerald-400" size={32} />
          </div>
          
          <div className="space-y-6">
             <div className="flex items-start gap-4 p-5 bg-white/5 rounded-3xl border border-white/10">
                <div className="bg-blue-500/20 text-blue-400 p-2 rounded-xl">1</div>
                <div>
                   <p className="font-bold text-sm">Valor de Referência</p>
                   <p className="text-xs text-slate-400">Cada Token tem valor nominal de R$ 0,50 fixos em nossa plataforma.</p>
                </div>
             </div>
             <div className="flex items-start gap-4 p-5 bg-white/5 rounded-3xl border border-white/10">
                <div className="bg-red-500/20 text-red-400 p-2 rounded-xl">2</div>
                <div>
                   <p className="font-bold text-sm">Taxa de Liquidez (2%)</p>
                   <p className="text-xs text-slate-400">Uma pequena taxa é retida para custear as operações de transferência interbancária instantânea.</p>
                </div>
             </div>
             <div className="flex items-start gap-4 p-5 bg-white/5 rounded-3xl border border-white/10">
                <div className="bg-emerald-500/20 text-emerald-400 p-2 rounded-xl">3</div>
                <div>
                   <p className="font-bold text-sm">Depósito Imediato</p>
                   <p className="text-xs text-slate-400">O valor líquido entra como "Investimento" em sua conta XP, acelerando seus dividendos.</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinancialAcademy;
