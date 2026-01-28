
import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, Sparkles, ShieldCheck, AlertCircle } from 'lucide-react';
import { getFinancialAnalysis, chatWithFinancialAdvisor } from '../services/geminiService';
import { Transaction, Account, ChatMessage, FinancialInsight } from '../types';

interface AIConsultantProps {
  transactions: Transaction[];
  accounts: Account[];
}

const AIConsultant: React.FC<AIConsultantProps> = ({ transactions, accounts }) => {
  const [insights, setInsights] = useState<FinancialInsight[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Olá! Sou seu assistente de inteligência bancária. Já analisei seus dados e identifiquei alguns pontos importantes. Como posso te ajudar hoje?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchInsights = async () => {
      const result = await getFinancialAnalysis(transactions, accounts);
      setInsights(result.insights);
    };
    fetchInsights();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    const history = messages.map(m => ({ role: m.role, parts: [{ text: m.text }] }));
    const aiResponse = await chatWithFinancialAdvisor(history, userMessage);
    
    setMessages(prev => [...prev, { role: 'model', text: aiResponse }]);
    setIsLoading(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[calc(100vh-160px)]">
      {/* Left side: AI Insights */}
      <div className="lg:col-span-1 space-y-6 overflow-y-auto pr-2">
        <h3 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
          <Sparkles className="text-yellow-500" size={24} />
          <span>Insights da IA</span>
        </h3>
        
        {insights.length > 0 ? (
          insights.map((insight, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border-l-4 border-l-blue-500 shadow-sm border border-slate-100">
              <div className="flex items-center space-x-2 mb-2">
                <AlertCircle className={
                  insight.severity === 'high' ? 'text-red-500' : 
                  insight.severity === 'medium' ? 'text-amber-500' : 'text-blue-500'
                } size={18} />
                <h4 className="font-bold text-slate-900">{insight.title}</h4>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{insight.message}</p>
            </div>
          ))
        ) : (
          <div className="animate-pulse space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-24 bg-slate-200 rounded-2xl"></div>
            ))}
          </div>
        )}

        <div className="bg-blue-600 p-6 rounded-2xl text-white shadow-xl shadow-blue-200">
          <ShieldCheck className="mb-4" size={32} />
          <h4 className="font-bold text-lg mb-2">Privacidade Total</h4>
          <p className="text-sm text-blue-100">Seus dados são criptografados e utilizados apenas para gerar estes insights. Não compartilhamos informações com terceiros.</p>
        </div>
      </div>

      {/* Right side: Chat Interface */}
      <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-slate-100 flex flex-col overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center space-x-4">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
            <Bot size={28} />
          </div>
          <div>
            <h3 className="font-bold text-slate-900">Consultor Financeiro IQ</h3>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-slate-500">Pronto para analisar</span>
            </div>
          </div>
        </div>

        <div ref={scrollRef} className="flex-1 p-6 overflow-y-auto space-y-6">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-4 rounded-2xl ${
                m.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-tr-none' 
                  : 'bg-slate-100 text-slate-800 rounded-tl-none'
              }`}>
                <p className="text-sm whitespace-pre-wrap leading-relaxed">{m.text}</p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-slate-100 p-4 rounded-2xl rounded-tl-none flex space-x-1">
                <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 bg-slate-50 border-t border-slate-100">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Pergunte algo como 'Onde posso economizar este mês?'"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="w-full bg-white border border-slate-200 rounded-2xl pl-4 pr-12 py-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading}
              className={`absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-xl transition-all ${
                input.trim() ? 'bg-blue-600 text-white' : 'text-slate-400'
              }`}
            >
              <Send size={20} />
            </button>
          </div>
          <p className="text-[10px] text-center text-slate-400 mt-4 uppercase tracking-widest font-bold">
            Powered by Google Gemini Flash
          </p>
        </div>
      </div>
    </div>
  );
};

export default AIConsultant;
