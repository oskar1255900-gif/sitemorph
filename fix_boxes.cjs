const fs = require('fs');
const path = require('path');

const files = {
'src/index.css': `@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

@font-face {
  font-family: 'SF Pro Display';
  src: url('/fonts/SFPRODISPLAYREGULAR.OTF') format('opentype');
  font-weight: 400;
}
@font-face {
  font-family: 'SF Pro Display';
  src: url('/fonts/SFPRODISPLAYBOLD.OTF') format('opentype');
  font-weight: 700;
}

@layer base {
  body {
    @apply bg-zinc-50 text-zinc-900 dark:bg-[#050505] dark:text-zinc-100 antialiased overflow-x-hidden transition-colors duration-300;
    font-family: 'SF Pro Display', sans-serif;
  }
}

.hide-scrollbar::-webkit-scrollbar {
  display: none;
}`,

'src/pages/Dashboard.tsx': `import { motion } from 'framer-motion';
import { Send, Paperclip, Plus, Sparkles } from 'lucide-react';

export const Dashboard = () => {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="min-h-full flex flex-col items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-3xl space-y-12">
        
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 px-3 py-1 rounded-full text-xs font-medium text-zinc-500 dark:text-zinc-400 shadow-sm dark:shadow-none">
            <span className="bg-blue-600 text-white px-1.5 py-0.5 rounded-full text-[9px] font-bold italic">NOWOŚĆ</span>
            Integracja z GitHubem wkrótce <span className="opacity-40">→</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-zinc-900 dark:text-white tracking-tight">Co dzisiaj budujemy?</h1>
        </div>

        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-[2rem] blur opacity-50 dark:opacity-25 group-hover:opacity-100 transition duration-1000"></div>
          
          {/* POPRAWIONY BOX */}
          <div className="relative bg-white dark:bg-[#0c0c0c] border border-black/10 dark:border-white/10 rounded-[1.5rem] shadow-xl dark:shadow-2xl p-2 flex flex-col gap-4 transition-colors duration-300">
            <textarea
              className="w-full h-32 bg-transparent p-6 text-lg text-zinc-900 dark:text-white outline-none resize-none placeholder:text-zinc-400 dark:placeholder:text-zinc-600"
              placeholder="Połącz repozytorium GitHub i poproś o modyfikację..."
            />
            <div className="flex items-center justify-between px-4 pb-2">
              <button className="p-2 text-zinc-400 dark:text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"><Plus size={20}/></button>
              <div className="flex items-center gap-3">
                <button className="p-2 text-zinc-400 dark:text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"><Paperclip size={20}/></button>
                <button className="bg-blue-600 text-white p-3 rounded-2xl shadow-lg shadow-blue-600/30 hover:scale-105 transition-transform">
                  <Send size={20}/>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* DRUGI POPRAWIONY BOX */}
        <div className="bg-white dark:bg-[#0c0c0c] border border-black/10 dark:border-white/10 rounded-[2rem] p-12 text-center space-y-6 transition-colors duration-300 shadow-sm dark:shadow-none">
            <div className="w-16 h-16 bg-blue-50 dark:bg-blue-600/10 text-blue-600 dark:text-blue-500 rounded-2xl flex items-center justify-center mx-auto">
              <Sparkles size={32}/>
            </div>
            <div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Brak połączonych projektów</h3>
              <p className="text-sm text-zinc-500">Zaloguj się przez GitHub, aby edytować repozytoria.</p>
            </div>
            <button className="bg-zinc-900 dark:bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:opacity-90 transition-all flex items-center gap-2 mx-auto shadow-md">
               <Plus size={18}/> Połącz z GitHub
            </button>
        </div>

      </div>
    </motion.div>
  );
};`,

'src/pages/LeadFinder.tsx': `import { motion } from 'framer-motion';
import { Search, MapPin, Globe, Sparkles, Info, X, Plus } from 'lucide-react';

export const LeadFinder = () => {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="min-h-full">
       <header className="px-4 md:px-8 py-4 border-b border-black/10 dark:border-white/5 flex items-center justify-between overflow-x-auto hide-scrollbar">
          <div className="flex items-center gap-3 text-xs text-zinc-500 font-medium whitespace-nowrap">
             Panel Główny / Szukanie Leadów
          </div>
          <div className="flex items-center gap-4 whitespace-nowrap ml-4">
             <button className="flex items-center gap-2 px-3 py-1.5 border border-black/10 dark:border-white/10 rounded-full text-xs font-bold text-zinc-500 dark:text-zinc-400 hover:bg-black/5 dark:hover:bg-white/5">
                Historia <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
             </button>
             <button className="text-xs font-bold text-zinc-500 dark:text-zinc-400">Moje listy</button>
             <button className="flex items-center gap-2 px-3 py-1.5 border border-black/10 dark:border-white/10 rounded-full text-xs font-bold text-zinc-500 dark:text-zinc-400 hover:bg-black/5 dark:hover:bg-white/5">
                <Info size={14}/> Jak to działa?
             </button>
          </div>
       </header>

       <main className="max-w-6xl mx-auto px-4 md:px-8 py-10 md:py-20 text-center space-y-12">
          <div className="space-y-6">
             <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-600/20 border border-blue-200 dark:border-blue-600/30 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full text-[10px] font-bold">
               LIVE <span className="opacity-80">Wyszukiwarka Leadów</span>
             </div>
             <h1 className="text-4xl md:text-6xl font-extrabold text-zinc-900 dark:text-white tracking-tight">Znajdź klienta za <span className="text-blue-600 dark:text-blue-500">5,000 PLN</span>.</h1>
             <p className="text-zinc-500 dark:text-zinc-400 max-w-lg mx-auto leading-relaxed">Wyszukaj dowolną branżę w każdym mieście. Otrzymaj zweryfikowane adresy, telefony i info kto nie ma jeszcze strony.</p>
          </div>

          <div className="bg-white dark:bg-[#0c0c0c] border border-black/10 dark:border-white/10 rounded-[2rem] p-4 flex flex-col gap-6 relative z-10 transition-colors duration-300">
             <div className="flex flex-col md:flex-row gap-2">
                <div className="flex-1 bg-zinc-50 dark:bg-black/50 border border-black/5 dark:border-white/10 rounded-2xl px-6 py-4 flex items-center gap-4 text-left">
                   <div className="w-10 h-10 bg-blue-100 dark:bg-blue-600/20 text-blue-600 dark:text-blue-500 rounded-xl flex items-center justify-center shrink-0"><Search size={20}/></div>
                   <div className="flex-1">
                      <div className="text-[10px] font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">Branża</div>
                      <input className="bg-transparent w-full text-zinc-900 dark:text-white font-medium outline-none placeholder:text-zinc-400 dark:placeholder:text-zinc-600" placeholder="np. Prawnik, Fryzjer, Dentysta" />
                   </div>
                </div>
                <div className="flex-1 bg-zinc-50 dark:bg-black/50 border border-black/5 dark:border-white/10 rounded-2xl px-6 py-4 flex items-center gap-4 text-left">
                   <div className="w-10 h-10 bg-purple-100 dark:bg-purple-600/20 text-purple-600 dark:text-purple-500 rounded-xl flex items-center justify-center shrink-0"><MapPin size={20}/></div>
                   <div className="flex-1">
                      <div className="text-[10px] font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">Lokalizacja</div>
                      <input className="bg-transparent w-full text-zinc-900 dark:text-white font-medium outline-none placeholder:text-zinc-400 dark:placeholder:text-zinc-600" placeholder="Miasto lub region" />
                   </div>
                </div>
                <button className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold flex justify-center items-center gap-3 shadow-lg shadow-blue-600/30 hover:opacity-90 transition-all">
                   Szukaj <Globe size={18}/>
                </button>
             </div>
             <div className="flex items-center gap-4 px-4 overflow-x-auto hide-scrollbar pb-2">
                <span className="text-[10px] font-black text-zinc-400 dark:text-zinc-500 uppercase">Popularne</span>
                {['Siłownie', 'Fryzjerzy', 'Gabinety Dentystyczne', 'Warsztaty samochodowe', 'Restauracje'].map(t => (
                  <button key={t} className="text-xs font-bold text-zinc-500 dark:text-zinc-400 border border-black/10 dark:border-white/10 bg-zinc-50 dark:bg-white/5 px-3 py-1 rounded-full hover:bg-zinc-100 dark:hover:bg-white/10 hover:text-zinc-900 dark:hover:text-white transition-all whitespace-nowrap">{t}</button>
                ))}
             </div>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-500/20 rounded-[1.5rem] p-6 flex items-start gap-6 text-left relative overflow-hidden transition-colors duration-300">
             <div className="w-10 h-10 bg-white dark:bg-blue-600/20 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0 shadow-sm dark:shadow-none"><Sparkles size={20}/></div>
             <div className="flex-1">
                <p className="text-zinc-600 dark:text-zinc-400 text-sm font-medium leading-relaxed">
                   <span className="font-black text-zinc-900 dark:text-zinc-200">Wskazówka:</span> Największy sukces osiągniesz celując w wąskie nisze w mniejszych miastach, zamiast popularnych branż w stolicy. Mają mniejszą konkurencję i szybciej decydują się na zakup strony.
                </p>
             </div>
             <button className="text-blue-600/40 dark:text-blue-500/50 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"><X size={18}/></button>
          </div>

          <div className="bg-white dark:bg-[#0c0c0c] border border-black/10 dark:border-white/10 rounded-[3rem] p-10 md:p-24 text-center space-y-6 transition-colors duration-300">
             <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center mx-auto shadow-xl shadow-blue-600/20">
                <Plus size={32}/>
             </div>
             <div className="space-y-2">
                <h3 className="text-2xl font-black text-zinc-900 dark:text-white">Znajdź firmy, które potrzebują strony</h3>
                <p className="text-sm text-zinc-500 max-w-md mx-auto leading-relaxed">Wpisz branżę i miasto powyżej, lub wybierz jedno z przykładowych zapytań, aby zobaczyć jak działa wyszukiwarka.</p>
             </div>
          </div>
       </main>
    </motion.div>
  );
};`
};

Object.entries(files).forEach(([p, c]) => {
    fs.writeFileSync(path.join(process.cwd(), p), c);
    console.log('Naprawiono boxy w: ' + p);
});