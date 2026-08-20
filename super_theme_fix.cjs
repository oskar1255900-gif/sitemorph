const fs = require('fs');
const path = require('path');

// 1. CZYŚCIMY INDEX.HTML Z TWARDEGO CZARNEGO TŁA
let html = fs.readFileSync('index.html', 'utf-8');
html = html.replace(/<style>[\s\S]*?<\/style>/, '');
fs.writeFileSync('index.html', html);

// 2. NAPRAWIAMY PLIKI
const files = {
'src/index.css': `@import "tailwindcss";

/* Poprawna komenda w Tailwind v4 do wymuszania trybu ciemnego */
@variant dark (&:where(.dark, .dark *));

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

body {
  font-family: 'SF Pro Display', sans-serif;
  @apply bg-zinc-50 text-zinc-900 dark:bg-[#050505] dark:text-zinc-100 antialiased overflow-x-hidden transition-colors duration-300;
}

.hide-scrollbar::-webkit-scrollbar {
  display: none;
}`,

'src/pages/Builder.tsx': `import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Code, ArrowLeft, Save, Maximize, RotateCcw, Send, Sparkles, Globe } from 'lucide-react';

export const Builder = () => {
  const [view, setView] = useState('preview');

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-[calc(100vh-64px)] md:h-screen flex flex-col bg-zinc-50 dark:bg-[#0a0a0a] transition-colors duration-300">
      <header className="h-14 border-b border-black/10 dark:border-white/10 bg-white dark:bg-black flex items-center justify-between px-4 transition-colors duration-300">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold"><ArrowLeft size={16}/></div>
          <span className="font-bold text-zinc-900 dark:text-white text-sm hidden md:block">Kreator AI</span>
          <span className="flex items-center gap-1.5 text-zinc-500 text-[11px]"><Save size={12}/> Autozapis</span>
        </div>

        <div className="flex bg-zinc-100 dark:bg-white/5 p-1 rounded-lg">
          <button onClick={() => setView('preview')} className={"px-3 md:px-4 py-1.5 rounded-md text-xs font-bold flex items-center gap-2 transition-all " + (view === 'preview' ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-sm' : 'text-zinc-500')}>
            <Eye size={14}/> Podgląd
          </button>
          <button onClick={() => setView('code')} className={"px-3 md:px-4 py-1.5 rounded-md text-xs font-bold flex items-center gap-2 transition-all " + (view === 'code' ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-sm' : 'text-zinc-500')}>
            <Code size={14}/> Kod
          </button>
        </div>

        <div className="flex items-center gap-3">
           <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-zinc-100 dark:bg-white/5 border border-black/5 dark:border-white/10 rounded-lg text-xs font-medium text-zinc-500 dark:text-zinc-400">
             <span>/ route — np. admin</span> <RotateCcw size={12}/> <Maximize size={12}/>
           </div>
        </div>
      </header>

      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        <aside className="w-full md:w-[380px] border-r border-black/10 dark:border-white/10 bg-white dark:bg-[#050505] overflow-y-auto p-6 space-y-8 flex-shrink-0 relative h-1/2 md:h-full transition-colors duration-300">
           <div className="text-center space-y-4 py-4 md:py-8">
              <div className="w-16 h-16 bg-blue-50 dark:bg-blue-600/10 text-blue-600 dark:text-blue-500 rounded-3xl flex items-center justify-center mx-auto">
                 <Globe size={32}/>
              </div>
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Zbuduj swoją stronę</h2>
              <p className="text-xs text-zinc-500 leading-relaxed">Kompletna strona internetowa wygenerowana, zaprojektowana i gotowa do publikacji.</p>
           </div>

           <div className="space-y-4 pb-24">
              <p className="text-[10px] font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">Wybierz szablon</p>
              <OptionCard title="Agencja nieruchomości" category="NIERUCHOMOŚCI" icon="🏢" />
              <OptionCard title="Nowoczesny startup SaaS" category="SAAS" icon="🚀" />
              <OptionCard title="Restauracja z rezerwacjami" category="GASTRONOMIA" icon="🍽️" />
           </div>

           <div className="absolute bottom-6 left-6 right-6 bg-white dark:bg-[#0a0a0a] border border-black/10 dark:border-white/10 rounded-2xl p-4 shadow-2xl transition-colors duration-300">
              <textarea placeholder="Wpisz poprawki do AI..." className="w-full text-xs outline-none bg-transparent resize-none h-12 text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600" />
              <div className="flex justify-between items-center mt-2 border-t border-black/5 dark:border-white/5 pt-3">
                 <div className="flex gap-2 text-zinc-400 dark:text-zinc-500">
                    <Sparkles size={14}/> <Globe size={14}/>
                 </div>
                 <button className="bg-zinc-100 dark:bg-white/5 p-2 rounded-lg text-zinc-500 dark:text-zinc-400 hover:bg-blue-600 hover:text-white transition-all"><Send size={14}/></button>
              </div>
           </div>
        </aside>

        <main className="flex-1 bg-zinc-50 dark:bg-[#0a0a0a] p-4 md:p-12 flex items-center justify-center h-1/2 md:h-full transition-colors duration-300">
           <div className="bg-white dark:bg-[#050505] rounded-3xl shadow-xl dark:shadow-2xl border border-black/10 dark:border-white/5 w-full max-w-4xl h-full flex flex-col items-center justify-center space-y-4 text-center transition-colors duration-300">
              <div className="w-20 h-20 bg-zinc-50 dark:bg-white/5 text-zinc-400 dark:text-zinc-600 rounded-3xl flex items-center justify-center mx-auto">
                <Eye size={40}/>
              </div>
              <div>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white">Brak podglądu</h3>
                <p className="text-sm text-zinc-500">Twoja strona pojawi się tutaj po wygenerowaniu.</p>
              </div>
           </div>
        </main>
      </div>
    </motion.div>
  );
};

const OptionCard = ({ title, category, icon }) => (
  <button className="w-full text-left p-4 rounded-2xl border border-black/5 dark:border-white/5 hover:border-blue-500/30 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-all flex items-center gap-4 group">
    <div className={"w-10 h-10 rounded-xl flex items-center justify-center text-lg bg-zinc-50 dark:bg-white/5"}>{icon}</div>
    <div className="flex-1">
      <div className="text-[9px] font-black text-zinc-400 dark:text-zinc-500 tracking-tighter mb-0.5">{category}</div>
      <div className="text-xs font-bold text-zinc-900 dark:text-zinc-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">{title}</div>
    </div>
    <ArrowLeft size={14} className="rotate-180 text-zinc-400 dark:text-zinc-600 group-hover:text-blue-500 transition-colors" />
  </button>
);`
};

Object.entries(files).forEach(([p, c]) => {
    fs.writeFileSync(path.join(process.cwd(), p), c);
    console.log('Zaktualizowano: ' + p);
});
console.log('Gotowe! Odśwież stronę (Ctrl+R) i sprawdź przełącznik.');