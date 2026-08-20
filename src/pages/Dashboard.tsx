import { motion } from 'framer-motion';
import { Send, Paperclip, Plus, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

export const Dashboard = () => {
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains('dark'));

  // Nasłuchiwanie zmiany motywu
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="min-h-full flex flex-col items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-3xl space-y-12">
        
        <div className="text-center space-y-4">
          <div className={`inline-flex items-center gap-2 border px-3 py-1 rounded-full text-xs font-medium shadow-sm transition-colors duration-300 ${isDark ? 'bg-white/5 border-white/10 text-zinc-400' : 'bg-white border-black/10 text-zinc-500'}`}>
            <span className="bg-blue-600 text-white px-1.5 py-0.5 rounded-full text-[9px] font-bold italic">NOWOŚĆ</span>
            Integracja z GitHubem wkrótce <span className="opacity-40">→</span>
          </div>
          <h1 className={`text-4xl md:text-5xl font-extrabold tracking-tight transition-colors duration-300 ${isDark ? 'text-white' : 'text-zinc-900'}`}>Co dzisiaj budujemy?</h1>
        </div>

        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-[2rem] blur opacity-50 group-hover:opacity-100 transition duration-1000"></div>
          
          <div className={`relative border rounded-[1.5rem] shadow-xl p-2 flex flex-col gap-4 transition-colors duration-300 ${isDark ? 'bg-[#0c0c0c] border-white/10 shadow-2xl' : 'bg-white border-black/10 shadow-xl'}`}>
            <textarea
              className={`w-full h-32 bg-transparent p-6 text-lg outline-none resize-none transition-colors duration-300 ${isDark ? 'text-white placeholder:text-zinc-600' : 'text-zinc-900 placeholder:text-zinc-400'}`}
              placeholder="Połącz repozytorium GitHub i poproś o modyfikację..."
            />
            <div className="flex items-center justify-between px-4 pb-2">
              <button className={`p-2 transition-colors ${isDark ? 'text-zinc-500 hover:text-white' : 'text-zinc-400 hover:text-zinc-900'}`}><Plus size={20}/></button>
              <div className="flex items-center gap-3">
                <button className={`p-2 transition-colors ${isDark ? 'text-zinc-500 hover:text-white' : 'text-zinc-400 hover:text-zinc-900'}`}><Paperclip size={20}/></button>
                <button className="bg-blue-600 text-white p-3 rounded-2xl shadow-lg shadow-blue-600/30 hover:scale-105 transition-transform">
                  <Send size={20}/>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className={`border rounded-[2rem] p-12 text-center space-y-6 transition-colors duration-300 ${isDark ? 'bg-[#0c0c0c] border-white/10' : 'bg-white border-black/10 shadow-sm'}`}>
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto transition-colors duration-300 ${isDark ? 'bg-blue-600/10 text-blue-500' : 'bg-blue-50 text-blue-600'}`}>
              <Sparkles size={32}/>
            </div>
            <div>
              <h3 className={`text-lg font-bold transition-colors duration-300 ${isDark ? 'text-white' : 'text-zinc-900'}`}>Brak połączonych projektów</h3>
              <p className={`text-sm transition-colors duration-300 ${isDark ? 'text-zinc-500' : 'text-zinc-500'}`}>Zaloguj się przez GitHub, aby edytować repozytoria.</p>
            </div>
            <button className={`px-8 py-3 rounded-xl font-bold hover:opacity-90 transition-all flex items-center gap-2 mx-auto shadow-md ${isDark ? 'bg-blue-600 text-white' : 'bg-zinc-900 text-white'}`}>
               <Plus size={18}/> Połącz z GitHub
            </button>
        </div>

      </div>
    </motion.div>
  );
};
