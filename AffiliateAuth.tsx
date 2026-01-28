
import React, { useState, useEffect } from 'react';
import { BrainCircuit, Mail, Lock, ArrowRight, ArrowLeft, Loader2, ShieldCheck, UserPlus } from 'lucide-react';

interface AffiliateAuthProps {
  onBack: () => void;
  onLogin: (email: string) => void;
  onGoogleLogin: () => void;
}

const AffiliateAuth: React.FC<AffiliateAuthProps> = ({ onBack, onLogin, onGoogleLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      if ((window as any).google && document.getElementById("google-login-affiliate")) {
        (window as any).google.accounts.id.renderButton(
          document.getElementById("google-login-affiliate"),
          { 
            theme: "filled_blue", 
            size: "large", 
            width: 320, 
            text: "signin_with", 
            shape: "pill",
          }
        );
        clearInterval(timer);
      }
    }, 500);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setIsLoading(true);
    setTimeout(() => {
      onLogin(email);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[70%] h-[70%] bg-blue-600/10 blur-[180px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[60%] h-[60%] bg-indigo-600/10 blur-[180px] rounded-full"></div>
      </div>

      <div className="w-full max-w-md relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
        <button 
          onClick={onBack} 
          className="group mb-8 flex items-center gap-2 text-slate-500 hover:text-white transition-all uppercase text-[10px] font-black tracking-widest"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Voltar para Início
        </button>

        <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[56px] p-10 md:p-12 shadow-2xl relative overflow-hidden">
          <div className="text-center mb-10">
            <div className="inline-flex bg-blue-600 p-4 rounded-3xl mb-6 shadow-2xl shadow-blue-500/30">
              <BrainCircuit className="text-white" size={32} />
            </div>
            <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase mb-2">Acesso Parceiro</h2>
            <p className="text-slate-400 text-xs font-medium tracking-wide">Identificação obrigatória para área de afiliados</p>
          </div>

          <div className="space-y-6">
            {/* Google Login Slot */}
            <div id="google-login-affiliate" className="flex justify-center transform hover:scale-[1.02] transition-transform"></div>

            <div className="flex items-center gap-4 py-2">
              <div className="h-px bg-white/10 flex-1"></div>
              <span className="text-[9px] font-black text-slate-600 uppercase tracking-[0.3em]">Ou via Credenciais</span>
              <div className="h-px bg-white/10 flex-1"></div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <Mail size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input 
                  type="email" 
                  placeholder="E-mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-3xl pl-14 pr-6 py-5 text-white placeholder:text-slate-600 outline-none focus:border-blue-500 focus:bg-white/10 transition-all text-sm font-medium"
                  required
                />
              </div>

              <div className="relative">
                <Lock size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input 
                  type="password" 
                  placeholder="Senha"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-3xl pl-14 pr-6 py-5 text-white placeholder:text-slate-600 outline-none focus:border-blue-500 focus:bg-white/10 transition-all text-sm font-medium"
                  required
                />
              </div>

              <button 
                type="submit"
                disabled={isLoading}
                className="w-full bg-white text-slate-950 py-5 rounded-3xl font-black uppercase tracking-[0.2em] shadow-2xl hover:bg-blue-50 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
              >
                {isLoading ? <Loader2 className="animate-spin" size={20} /> : (
                  <>
                    Entrar Agora
                    <ArrowRight size={20} />
                  </>
                )}
              </button>
            </form>

            <div className="flex flex-col gap-4 text-center pt-4">
               <button className="text-[10px] font-black text-slate-500 uppercase tracking-widest hover:text-blue-400 transition-colors">
                 Esqueceu sua credencial?
               </button>
               <div className="h-px bg-white/5 w-1/2 mx-auto"></div>
               <button 
                onClick={onBack}
                className="text-[10px] font-black text-blue-400 uppercase tracking-widest hover:text-blue-300 transition-colors flex items-center justify-center gap-2"
               >
                 <UserPlus size={14} />
                 Não tem uma conta? Cadastre-se
               </button>
            </div>
          </div>

          <div className="mt-12 pt-10 border-t border-white/5 flex items-center justify-center gap-3">
             <ShieldCheck className="text-emerald-500" size={18} />
             <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest text-center leading-relaxed">
               Conexão Criptografada <br/> Protocolo Nexus V5.0 Active
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AffiliateAuth;
