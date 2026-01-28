
import React, { useState } from 'react';
import { 
  BrainCircuit, 
  Cpu, 
  Zap, 
  ShieldCheck, 
  ArrowRight, 
  Rocket, 
  Sparkles, 
  CheckCircle2,
  Lock,
  Target,
  Globe
} from 'lucide-react';

interface OnboardingFlowProps {
  onComplete: () => void;
  userName: string;
}

const steps = [
  {
    title: "Bem-vindo ao Futuro",
    description: "Olá, {name}! Você acaba de ativar a central de inteligência financeira mais avançada do mercado. O FinanceIQ não apenas rastreia, ele pensa por você.",
    icon: BrainCircuit,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    accent: "from-blue-600 to-indigo-600"
  },
  {
    title: "Nexus Sentinel",
    description: "Sua liquidez é sagrada. O Sentinel monitora as taxas bancárias e o mercado em tempo real, movendo seu saldo automaticamente para garantir o maior rendimento possível.",
    icon: Cpu,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
    accent: "from-emerald-600 to-teal-600"
  },
  {
    title: "Asset Forge",
    description: "Tem uma tese de investimento? Aqui você forja seus próprios ativos digitais. Nossa IA analisa a viabilidade via Google Finance e lista seu projeto na nossa Private Exchange.",
    icon: Zap,
    color: "text-amber-500",
    bg: "bg-amber-500/10",
    accent: "from-amber-600 to-orange-600"
  },
  {
    title: "Blindagem de Dados",
    description: "Utilizamos o protocolo Open Finance com criptografia AES-256. Suas credenciais nunca tocam nossos servidores; apenas tokens de leitura seguros são gerados.",
    icon: ShieldCheck,
    color: "text-indigo-500",
    bg: "bg-indigo-500/10",
    accent: "from-indigo-600 to-blue-700"
  },
  {
    title: "Tudo Pronto",
    description: "Sua conta está configurada com os protocolos de elite. Prepare-se para uma experiência bancária sem fronteiras e com 100% de transparência.",
    icon: CheckCircle2,
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    accent: "from-emerald-500 to-blue-600"
  }
];

const OnboardingFlow: React.FC<OnboardingFlowProps> = ({ onComplete, userName }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  const step = steps[currentStep];
  const Icon = step.icon;
  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="fixed inset-0 z-[200] bg-slate-950 flex items-center justify-center p-6 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className={`absolute -top-1/4 -left-1/4 w-[800px] h-[800px] rounded-full blur-[150px] opacity-20 transition-all duration-1000 bg-gradient-to-br ${step.accent}`}></div>
        <div className={`absolute -bottom-1/4 -right-1/4 w-[600px] h-[600px] rounded-full blur-[150px] opacity-20 transition-all duration-1000 bg-gradient-to-br ${step.accent} delay-500`}></div>
      </div>

      <div className="w-full max-w-2xl relative z-10">
        <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[64px] p-10 md:p-16 shadow-2xl relative overflow-hidden">
          {/* Progress Bar */}
          <div className="absolute top-0 left-0 w-full h-1.5 bg-white/5">
            <div 
              className={`h-full bg-gradient-to-r transition-all duration-700 ${step.accent}`} 
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          <div className="flex flex-col items-center text-center space-y-10">
            {/* Animated Icon Container */}
            <div className={`relative p-8 rounded-[40px] ${step.bg} transition-all duration-700`}>
              <div className="absolute inset-0 blur-2xl opacity-40 bg-current"></div>
              <Icon size={64} className={`${step.color} relative z-10 animate-in zoom-in duration-500`} />
              
              {/* Decorative elements based on step */}
              {currentStep === 1 && <Globe className="absolute -top-4 -right-4 text-blue-500/40 animate-spin-slow" size={32} />}
              {currentStep === 2 && <Sparkles className="absolute -top-4 -right-4 text-amber-500 animate-pulse" size={32} />}
              {currentStep === 3 && <Lock className="absolute -top-4 -right-4 text-indigo-500/40" size={32} />}
            </div>

            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <h2 className="text-4xl md:text-5xl font-black text-white italic tracking-tighter uppercase leading-none">
                {step.title}
              </h2>
              <p className="text-lg text-slate-400 font-medium leading-relaxed">
                {step.description.replace('{name}', userName)}
              </p>
            </div>

            <div className="w-full flex flex-col md:flex-row items-center gap-6 pt-6">
              <button 
                onClick={onComplete}
                className="text-slate-500 hover:text-white font-black uppercase text-xs tracking-[0.3em] transition-colors order-2 md:order-1"
              >
                Pular Introdução
              </button>
              
              <button 
                onClick={handleNext}
                className={`w-full md:flex-1 py-6 rounded-[32px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-4 transition-all shadow-2xl group order-1 md:order-2 bg-gradient-to-r text-white ${step.accent} hover:scale-[1.02] active:scale-95`}
              >
                {currentStep === steps.length - 1 ? (
                  <>
                    Iniciar Jornada
                    <Rocket size={20} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                  </>
                ) : (
                  <>
                    Continuar
                    <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                  </>
                )}
              </button>
            </div>

            {/* Step Indicators */}
            <div className="flex gap-2">
              {steps.map((_, i) => (
                <div 
                  key={i} 
                  className={`h-1.5 rounded-full transition-all duration-500 ${i === currentStep ? 'w-8 bg-white' : 'w-2 bg-white/10'}`}
                ></div>
              ))}
            </div>
          </div>
        </div>

        <p className="text-center mt-10 text-[10px] text-slate-600 font-black uppercase tracking-[0.5em]">
          FinanceIQ Security Protocol • Nexus Intelligence v5.0
        </p>
      </div>
    </div>
  );
};

export default OnboardingFlow;
