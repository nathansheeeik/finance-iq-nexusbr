
import React, { useState, useEffect } from 'react';
import { BrainCircuit, ShieldCheck, ArrowRight, User, Mail, Smartphone, Fingerprint, Crown, AlertCircle } from 'lucide-react';
import { UserProfile, PlanTier } from '../types';

interface RegistrationGateProps {
  onRegister: (profile: UserProfile) => void;
  selectedPlan: PlanTier;
}

interface FormErrors {
  name?: string;
  cpf?: string;
  email?: string;
  phone?: string;
}

const RegistrationGate: React.FC<RegistrationGateProps> = ({ onRegister, selectedPlan }) => {
  const [formData, setFormData] = useState({
    name: '',
    cpf: '',
    email: '',
    phone: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validateField = (name: string, value: string) => {
    let error = '';
    switch (name) {
      case 'name':
        if (value.length > 0 && value.length < 3) error = 'O nome deve ter pelo menos 3 caracteres';
        break;
      case 'cpf':
        const cleanCpf = value.replace(/\D/g, '');
        if (cleanCpf.length > 0 && cleanCpf.length !== 11) error = 'O CPF deve conter exatamente 11 dígitos';
        break;
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (value.length > 0 && !emailRegex.test(value)) error = 'Insira um e-mail válido';
        break;
      case 'phone':
        const cleanPhone = value.replace(/\D/g, '');
        if (cleanPhone.length > 0 && (cleanPhone.length < 10 || cleanPhone.length > 11)) error = 'O telefone deve ter 10 ou 11 dígitos';
        break;
    }
    return error;
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let formattedValue = value;

    if (name === 'cpf') {
      const clean = value.replace(/\D/g, '').slice(0, 11);
      formattedValue = clean
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})/, '$1-$2')
        .replace(/(-\d{2})\d+?$/, '$1');
    } else if (name === 'phone') {
      const clean = value.replace(/\D/g, '').slice(0, 11);
      if (clean.length <= 10) {
        formattedValue = clean.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
      } else {
        formattedValue = clean.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
      }
    }

    setFormData(prev => ({ ...prev, [name]: formattedValue }));
    
    // Validar em tempo real
    const error = validateField(name, formattedValue);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const isFormValid = 
    formData.name.length >= 3 && 
    formData.cpf.replace(/\D/g, '').length === 11 && 
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) &&
    (formData.phone.replace(/\D/g, '').length >= 10 && formData.phone.replace(/\D/g, '').length <= 11) &&
    Object.values(errors).every(err => !err);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid) {
      onRegister({
        ...formData,
        registeredAt: new Date().toISOString(),
        plan: selectedPlan,
        isAffiliated: true,
        avatar: `https://i.pravatar.cc/150?u=${formData.email}`
      });
    }
  };

  const renderInput = (
    name: keyof typeof formData, 
    placeholder: string, 
    icon: React.ReactNode, 
    type: string = "text"
  ) => {
    const hasError = touched[name] && errors[name];
    
    return (
      <div className="space-y-1.5">
        <div className="relative">
          <div className={`absolute left-5 top-1/2 -translate-y-1/2 transition-colors ${hasError ? 'text-red-400' : 'text-slate-500'}`}>
            {icon}
          </div>
          <input 
            type={type}
            name={name}
            placeholder={placeholder}
            value={formData[name]}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`w-full bg-white/5 border rounded-[24px] pl-14 pr-6 py-5 text-white placeholder:text-slate-500 outline-none transition-all font-medium ${
              hasError 
                ? 'border-red-500/50 bg-red-500/5 focus:border-red-500' 
                : 'border-white/10 focus:border-blue-500 focus:bg-white/10'
            }`}
            required
          />
        </div>
        {hasError && (
          <div className="flex items-center gap-1.5 px-4 text-red-400 text-[11px] font-bold animate-in fade-in slide-in-from-top-1">
            <AlertCircle size={12} />
            <span>{errors[name]}</span>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 relative overflow-hidden font-sans">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute -top-1/2 -left-1/4 w-[1000px] h-[1000px] bg-blue-600/10 rounded-full blur-[120px]"></div>
        <div className="absolute -bottom-1/2 -right-1/4 w-[800px] h-[800px] bg-indigo-600/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="w-full max-w-xl relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[48px] p-10 md:p-14 shadow-2xl">
          
          <div className="text-center mb-10">
            <div className="inline-flex bg-blue-600 p-4 rounded-[24px] mb-6 shadow-2xl shadow-blue-500/20">
              <BrainCircuit className="text-white" size={40} />
            </div>
            <h1 className="text-4xl font-black text-white italic tracking-tighter mb-2 text-center">Ativação de Afiliação</h1>
            <p className="text-slate-400 text-sm mb-6">Complete os dados para desbloquear os recursos Elite.</p>
            <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${selectedPlan === 'Elite' ? 'bg-amber-500 text-slate-950' : 'bg-blue-500/20 text-blue-400'}`}>
              {selectedPlan === 'Elite' && <Crown size={12} />}
              Plano Selecionado: {selectedPlan}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              {renderInput('name', 'Nome Completo', <User size={20} />)}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {renderInput('cpf', 'CPF (apenas números)', <Fingerprint size={20} />)}
                {renderInput('phone', 'WhatsApp (com DDD)', <Smartphone size={20} />)}
              </div>

              {renderInput('email', 'Melhor E-mail', <Mail size={20} />, "email")}
            </div>

            <button 
              type="submit"
              disabled={!isFormValid}
              className={`w-full py-6 rounded-[24px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all ${
                isFormValid 
                ? 'bg-blue-600 text-white shadow-2xl shadow-blue-500/40 hover:bg-blue-500 hover:scale-[1.02]' 
                : 'bg-white/5 text-slate-500 cursor-not-allowed border border-white/10'
              }`}
            >
              Ativar Minha Conta
              <ArrowRight size={20} />
            </button>
          </form>

          <div className="mt-10 pt-10 border-t border-white/10 flex items-center justify-center gap-3">
             <ShieldCheck className="text-emerald-500" size={24} />
             <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest text-center">
               Protocolo de Segurança Ativo <br/> Dados protegidos por AES-256
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistrationGate;
