import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Eye, Code, ArrowLeft, Save, Send, Globe, Loader2, MessageSquare, Terminal, Layout, FileCode2 } from 'lucide-react';

interface Message {
  role: 'user' | 'model';
  text: string;
}

export const Builder = () => {
  const [view, setView] = useState('chat');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Cześć! Jestem Twoim Architektem AI. Co dzisiaj budujemy? Opisz swój pomysł, a ja dopytam o szczegóły takie jak backend, baza danych i design, zanim wygeneruję kod.' }
  ]);
  const [generatedFiles, setGeneratedFiles] = useState<{name: string, code: string}[]>([]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const apiKey = import.meta.env.VITE_GOOGLE_API_KEY;
    if (!apiKey) {
      setMessages(prev => [...prev, { role: 'user', text: input }, { role: 'model', text: 'BŁĄD: Brak klucza VITE_GOOGLE_API_KEY w pliku .env.local!' }]);
      setInput('');
      return;
    }

    const newMessages = [...messages, { role: 'user' as const, text: input }];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      // Przygotowanie historii dla Gemini
      const geminiHistory = newMessages.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.text }]
      }));

      const systemInstruction = `Jesteś zaawansowanym Architektem Oprogramowania (Full-Stack). 
      Twoje zadanie to pomóc użytkownikowi zbudować kompletną aplikację (Frontend w React/Tailwind, Backend w Python/Node.js/Supabase).
      ZASADY:
      1. Nigdy nie generuj od razu kodu po pierwszym pytaniu. ZAWSZE dopytaj o szczegóły: jaki design, jakie funkcjonalności, czy potrzebny jest backend (np. system rezerwacji, logowanie), jaka baza danych.
      2. Prowadź dialog krótko i konkretnie.
      3. Jeśli użytkownik odpowie na pytania i poprosi o kod, wygeneruj pełną strukturę plików. Użyj formatu:
      --- FILE: nazwa_pliku.ext ---
      tutaj kod
      --- END FILE ---`;

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemInstruction }] },
          contents: geminiHistory
        })
      });

      const data = await response.json();
      
      if (data.candidates && data.candidates[0].content.parts[0].text) {
        const aiResponse = data.candidates[0].content.parts[0].text;
        setMessages(prev => [...prev, { role: 'model', text: aiResponse }]);

        // Proste sprawdzanie czy AI wygenerowało pliki
        if (aiResponse.includes('--- FILE:')) {
           // Tutaj w przyszłości można dodać logikę parsowania plików i wyświetlania ich w edytorze
           setView('code');
        }
      } else {
        setMessages(prev => [...prev, { role: 'model', text: 'Wystąpił błąd w odpowiedzi API.' }]);
      }
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'model', text: 'Błąd połączenia z serwerem AI.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-[calc(100vh-64px)] md:h-screen flex flex-col bg-zinc-50 dark:bg-[#0a0a0a] transition-colors duration-300">
      <header className="h-14 border-b border-black/10 dark:border-white/10 bg-white dark:bg-black flex items-center justify-between px-4 transition-colors duration-300">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold"><ArrowLeft size={16}/></div>
          <span className="font-bold text-zinc-900 dark:text-white text-sm hidden md:block">SiteMorph Architekt AI</span>
        </div>

        <div className="flex bg-zinc-100 dark:bg-white/5 p-1 rounded-lg">
          <button onClick={() => setView('chat')} className={`px-3 md:px-4 py-1.5 rounded-md text-xs font-bold flex items-center gap-2 transition-all ${view === 'chat' ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-sm' : 'text-zinc-500'}`}>
            <MessageSquare size={14}/> Czat
          </button>
          <button onClick={() => setView('code')} className={`px-3 md:px-4 py-1.5 rounded-md text-xs font-bold flex items-center gap-2 transition-all ${view === 'code' ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-sm' : 'text-zinc-500'}`}>
            <Terminal size={14}/> Pliki
          </button>
          <button onClick={() => setView('preview')} className={`px-3 md:px-4 py-1.5 rounded-md text-xs font-bold flex items-center gap-2 transition-all ${view === 'preview' ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-sm' : 'text-zinc-500'}`}>
            <Eye size={14}/> Podgląd
          </button>
        </div>
      </header>

      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* LEWA STRONA: CZAT Z AGENTEM AI */}
        <aside className="w-full md:w-[450px] border-r border-black/10 dark:border-white/10 bg-white dark:bg-[#050505] flex flex-col relative h-1/2 md:h-full transition-colors duration-300">
           
           {/* HISTORIA CZATU */}
           <div className="flex-1 overflow-y-auto p-4 space-y-4">
             {messages.map((msg, i) => (
               <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-br-sm' : 'bg-zinc-100 dark:bg-white/10 text-zinc-900 dark:text-zinc-200 rounded-bl-sm'}`}>
                    <pre className="font-sans whitespace-pre-wrap">{msg.text}</pre>
                  </div>
               </div>
             ))}
             {loading && (
               <div className="flex justify-start">
                 <div className="bg-zinc-100 dark:bg-white/10 p-4 rounded-2xl rounded-bl-sm flex items-center gap-2">
                   <Loader2 size={16} className="animate-spin text-blue-500" /> <span className="text-xs text-zinc-500">AI myśli...</span>
                 </div>
               </div>
             )}
             <div ref={chatEndRef} />
           </div>

           {/* POLE WEJŚCIOWE */}
           <div className="p-4 bg-white dark:bg-[#050505] border-t border-black/5 dark:border-white/5">
              <div className="bg-zinc-50 dark:bg-[#0a0a0a] border border-black/10 dark:border-white/10 rounded-2xl p-2 flex items-end shadow-sm">
                <textarea 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => { if(e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                  placeholder="Napisz do architekta AI..." 
                  className="w-full text-sm outline-none bg-transparent resize-none max-h-32 min-h-[44px] p-2 text-zinc-900 dark:text-white placeholder:text-zinc-400" 
                />
                <button 
                  onClick={handleSend}
                  disabled={loading || !input.trim()}
                  className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl transition-all disabled:opacity-50 mb-1 mr-1"
                >
                  <Send size={16}/>
                </button>
              </div>
           </div>
        </aside>

        {/* PRAWA STRONA: KOD / PODGLĄD */}
        <main className="flex-1 bg-zinc-50 dark:bg-[#0a0a0a] p-4 md:p-8 flex items-center justify-center h-1/2 md:h-full transition-colors duration-300 overflow-auto">
           {view === 'chat' && (
             <div className="text-center space-y-4 opacity-50">
               <Layout size={64} className="mx-auto text-zinc-400" />
               <p className="text-lg font-bold text-zinc-600 dark:text-zinc-400">Architektura Projektu</p>
               <p className="text-sm">Ustal szczegóły na czacie po lewej stronie.</p>
             </div>
           )}
           {view === 'code' && (
             <div className="bg-zinc-900 w-full h-full rounded-2xl p-6 shadow-xl border border-zinc-800 text-zinc-300 font-mono text-sm overflow-auto">
               // Tutaj pojawi się struktura plików (Frontend, Backend, DB)
               // Wygenerowana przez AI po skończonym dialogu.
             </div>
           )}
        </main>
      </div>
    </motion.div>
  );
};
