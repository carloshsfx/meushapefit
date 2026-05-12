import { useState, useEffect, useRef } from 'react';
import { MessageSquare, Send, Bot, User, Loader2, Sparkles } from 'lucide-react';
import { UserProfile, DailyLog, Workout } from '../types';
import { getCoachResponse } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';
import { cn } from '../lib/utils';

interface CoachChatProps {
  user: UserProfile;
  dailyLog: DailyLog;
  workouts: Workout[];
}

export function CoachChat({ user, dailyLog, workouts }: CoachChatProps) {
  const [messages, setMessages] = useState<{ role: "user" | "model"; parts: { text: string }[] }[]>([
    { 
      role: "model", 
      parts: [{ text: `Olá, **${user.name}**! Eu sou seu **Coach IA**. Estou aqui para te ajudar a esculpir o corpo que você deseja. Qual sua dúvida de hoje sobre seus treinos ou sua dieta?` }] 
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input;
    setInput("");
    setMessages(prev => [...prev, { role: "user", parts: [{ text: userMsg }] }]);
    setLoading(true);

    try {
      const response = await getCoachResponse(userMsg, user, dailyLog, workouts, messages);
      setMessages(prev => [...prev, { role: "model", parts: [{ text: response }] }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { 
        role: "model", 
        parts: [{ text: "Desculpe, tive um problema ao processar seu pedido. Verifique sua conexão e tente novamente." }] 
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-[calc(100vh-180px)] lg:h-[calc(100vh-100px)] flex flex-col bg-bg-dark rounded-2xl border border-border-dark overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border-dark flex items-center gap-3 bg-card-dark">
        <div className="w-10 h-10 rounded-xl bg-brand flex items-center justify-center">
          <Bot className="text-black w-6 h-6" />
        </div>
        <div>
          <h3 className="font-bold">Coach IA</h3>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">Online e pronto</span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-hide">
        {(messages || []).map((msg, i) => (
          <div key={i} className={cn(
            "flex gap-3 max-w-[85%]",
            msg?.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
          )}>
            <div className={cn(
              "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-1",
              msg?.role === "user" ? "bg-brand/20 text-brand" : "bg-neutral-800 text-neutral-400"
            )}>
              {msg?.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>
            <div className={cn(
              "p-4 rounded-2xl text-sm leading-relaxed",
              msg?.role === "user" 
                ? "bg-brand text-black font-medium" 
                : "bg-card-dark border border-neutral-800 markdown-body"
            )}>
              <ReactMarkdown>{msg?.parts?.[0]?.text || ''}</ReactMarkdown>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-lg bg-neutral-800 flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4 text-neutral-400" />
            </div>
            <div className="bg-card-dark border border-neutral-800 p-4 rounded-2xl flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-brand" />
              <span className="text-xs text-neutral-400 italic">O Coach está digitando...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-border-dark bg-card-dark">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Ex: Como substituir o agachamento?"
            className="flex-1 bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-sm focus:border-brand outline-none transition-all"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || loading}
            className="w-12 h-12 bg-brand text-black rounded-xl flex items-center justify-center hover:scale-105 active:scale-95 disabled:opacity-50 transition-all shadow-lg shadow-brand/20"
          >
            <Send className="w-5 h-5 fill-current" />
          </button>
        </div>
        <div className="flex justify-center mt-3">
          <div className="inline-flex items-center gap-1 px-2 py-1 rounded bg-brand/10 border border-brand/20">
            <Sparkles className="w-3 h-3 text-brand" />
            <span className="text-[10px] text-brand font-bold uppercase">Potencializado por Google Gemini</span>
          </div>
        </div>
      </div>
    </div>
  );
}
