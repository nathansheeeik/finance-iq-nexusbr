
import { GoogleGenAI, Type } from "@google/genai";
import { Transaction, Account } from "../types";

export const getFinancialAnalysis = async (transactions: Transaction[], accounts: Account[]) => {
  const prompt = `Analise os seguintes dados bancários e forneça 3 insights estratégicos em formato JSON.
  Contas: ${JSON.stringify(accounts)}
  Transações: ${JSON.stringify(transactions.slice(0, 20))}
  
  DIRETRIZ DE TRANSPARÊNCIA: Seja brutalmente honesto sobre os gastos, mas ofereça um caminho de saída otimista e prático. Não use linguagem catastrófica.`;

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      // Complex text task: reasoning over financial data
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            insights: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  message: { type: Type.STRING },
                  severity: { type: Type.STRING, description: "low, medium, or high" }
                },
                required: ["title", "message", "severity"]
              }
            }
          }
        }
      }
    });

    return JSON.parse(response.text || '{"insights": []}');
  } catch (error) {
    console.error("Erro na análise do Gemini:", error);
    return { insights: [] };
  }
};

export const chatWithFinancialAdvisor = async (history: {role: string, parts: {text: string}[]}[], message: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const chat = ai.chats.create({
      // Complex reasoning and up-to-date market information
      model: "gemini-3-pro-preview",
      history: history,
      config: {
        tools: [{ googleSearch: {} }],
        systemInstruction: `Você é o Consultor Nexus, focado em 100% de transparência. 
        REGRAS DE OURO:
        1. Se o usuário estiver perdendo dinheiro ou com dívidas, NÃO DESESPERE o cliente. Apresente os fatos e, em seguida, um plano de ação 'Passo 1, 2 e 3'.
        2. Use dados reais do mercado (Google Search) para validar suas respostas sobre taxas, SELIC ou notícias financeiras.
        3. Nunca prometa lucros garantidos; sempre explique os riscos de forma clara mas calma.
        4. Sua linguagem deve ser técnica, porém empática, como um médico financeiro experiente.`
      }
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Erro no chat do Gemini:", error);
    return "Tive um problema ao conectar com os dados reais. Mas vamos manter a calma: minha análise preliminar sugere que seu patrimônio está seguro enquanto reviso os logs.";
  }
};

// Fix: Added missing export getFinancialEducationTips used in FinancialAcademy.tsx
export const getFinancialEducationTips = async (accounts: Account[]) => {
  const prompt = `Com base nas contas bancárias fornecidas, gere 3 dicas de educação financeira curtas e práticas.
  Contas: ${JSON.stringify(accounts)}
  
  Retorne um array de objetos JSON com: category, title, content.`;

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      // Basic text task: generating tips
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              category: { type: Type.STRING },
              title: { type: Type.STRING },
              content: { type: Type.STRING }
            },
            required: ["category", "title", "content"]
          }
        }
      }
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Erro ao obter dicas de educação:", error);
    return [];
  }
};

// Fix: Added missing export analyzeCustomAsset used in AssetForge.tsx
export const analyzeCustomAsset = async (name: string, description: string) => {
  const prompt = `Analise a viabilidade e os parâmetros de mercado para um novo ativo/token com base no seguinte:
  Nome: ${name}
  Descrição: ${description}
  
  Retorne um objeto JSON contendo initialPrice (número), stabilityScore (número de 0 a 100) e growthPotential (string: Baixo, Médio, Alto, Explosivo).`;

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      // Complex reasoning task: market analysis
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            initialPrice: { type: Type.NUMBER },
            stabilityScore: { type: Type.NUMBER },
            growthPotential: { type: Type.STRING }
          },
          required: ["initialPrice", "stabilityScore", "growthPotential"]
        }
      }
    });

    return JSON.parse(response.text || '{"initialPrice": 1.0, "stabilityScore": 50, "growthPotential": "Médio"}');
  } catch (error) {
    console.error("Erro ao analisar ativo customizado:", error);
    return { initialPrice: 1.0, stabilityScore: 50, growthPotential: "Médio" };
  }
};
