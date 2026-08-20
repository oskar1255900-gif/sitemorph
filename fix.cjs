const fs = require('fs');
const path = require('path');

const files = {
'src/index.css': `@import "tailwindcss";

@font-face {
  font-family: 'SF Pro Display';
  src: url('/fonts/SFPRODISPLAYREGULAR.OTF') format('opentype');
  font-weight: 400;
}
@font-face {
  font-family: 'SF Pro Display';
  src: url('/fonts/SFPRODISPLAYMEDIUM.OTF') format('opentype');
  font-weight: 500;
}
@font-face {
  font-family: 'SF Pro Display';
  src: url('/fonts/SFPRODISPLAYBOLD.OTF') format('opentype');
  font-weight: 700;
}

@layer base {
  body {
    @apply bg-[#050505] text-zinc-100 antialiased overflow-x-hidden;
    font-family: 'SF Pro Display', sans-serif;
  }
}

.glass {
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.05);
}
.hide-scrollbar::-webkit-scrollbar {
  display: none;
}`,

'src/App.tsx': `import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AppLayout } from './layouts/AppLayout';
import { Dashboard } from './pages/Dashboard';
import { Builder } from './pages/Builder';
import { LeadFinder } from './pages/LeadFinder';

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="builder" element={<Builder />} />
          <Route path="leads" element={<LeadFinder />} />
        </Route>
        <Route path="*" element={<Navigate to="/app" />} />
      </Routes>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  );
}`,

'src/layouts/AppLayout.tsx': `import { Link, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Wand2, Users, Globe, CreditCard, LogOut, Zap, Menu } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useState } from 'react';

export const AppLayout = () => {
  const loc = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menu = [
    { name: 'Panel Główny', path: '/app', icon: <LayoutDashboard size={18}/> },
    { name: 'Kreator AI', path: '/app/builder', icon: <Wand2 size={18}/>, new: true },
    { name: 'Szukanie Leadów', path: '/app/leads', icon: <Users size={18}/> },
    { name: 'Domeny', path: '/app/domains', icon: <Globe size={18}/> },
    { name: 'Finanse', path: '/app/finance', icon: <CreditCard size={18}/> },
  ];

  return (
    <div className="flex h-screen bg-[#050505] text-zinc-400">
      {/* MOBILE HEADER */}
      <div className="md:hidden fixed top-0 left-0 w-full h-16 bg-black border-b border-white/10 z-50 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">S</div>
          <span className="text-white font-bold tracking-tight">SiteMorph</span>
        </div>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white"><Menu/></button>
      </div>

      {/* SIDEBAR */}
      <aside className={\`fixed md:static top-0 left-0 h-full w-64 border-r border-white/5 flex flex-col bg-black overflow-hidden z-40 transition-transform duration-300 \${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}\`}>
        <div className="p-6 flex items-center gap-3 hidden md:flex">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">S</div>
          <span className="text-white font-bold text-lg tracking-tight">SiteMorph</span>
        </div>

        <div className="flex-1 px-3 py-4 overflow-y-auto mt-16 md:mt-0">
          <div className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest px-3 mb-2">Menu</div>
          <nav className="space-y-1">
            {menu.map(item => (
              <Link onClick={() => setMobileMenuOpen(false)} key={item.path} to={item.path} className={"flex items-center justify-between px-3 py-2 rounded-lg transition-all " + (loc.pathname === item.path ? 'bg-blue-600/10 text-blue-500' : 'hover:bg-white/5 hover:text-white')}>
                <div className="flex items-center gap-3">
                  {item.icon} <span className="text-sm font-medium">{item.name}</span>
                </div>
                {item.new && <span className="text-[9px] bg-blue-600 text-white px-1.5 py-0.5 rounded-full font-bold uppercase">Nowe</span>}
              </Link>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-white/5 bg-[#030303]">
          <div className="bg-white/5 border border-white/5 rounded-xl p-4 mb-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-xs font-bold text-white">
                <Zap size={14} className="text-blue-500 fill-blue-500"/> 0 kredytów
              </div>
            </div>
            <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden">
              <div className="bg-blue-600 h-full w-0"></div>
            </div>
            <p className="text-[10px] text-zinc-500 mt-2">Dostępne</p>
          </div>

          <button onClick={() => supabase.auth.signOut()} className="flex items-center gap-3 w-full px-3 py-2 text-sm hover:text-white transition-colors">
            <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-bold text-white uppercase">O</div>
            <div className="flex-1 text-left">
              <div className="text-xs font-bold text-zinc-300 truncate">oskar1255900</div>
              <div className="text-[10px] text-zinc-600">Plan Darmowy</div>
            </div>
            <LogOut size={16}/>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 overflow-auto bg-[#0a0a0a] pt-16 md:pt-0">
        <Outlet />
      </main>
      
      {/* Mobile overlay */}
      {mobileMenuOpen && <div onClick={() => setMobileMenuOpen(false)} className="fixed inset-0 bg-black/50 z-30 md:hidden backdrop-blur-sm"></div>}
    </div>
  );
};`,

'src/pages/Dashboard.tsx': `import { motion } from 'framer-motion';
import { Send, Paperclip, Plus, Sparkles } from 'lucide-react';

export const Dashboard = () => {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="min-h-full flex flex-col items-center justify-center p-4 md:p-8 bg-[#0a0a0a]">
      <div className="w-full max-w-3xl space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-xs font-medium text-zinc-400">
            <span className="bg-blue-600 text-white px-1.5 py-0.5 rounded-full text-[9px] font-bold italic">NOWOŚĆ</span>
            Kodujemy więcej niż strony <span className="opacity-40">→</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">Co dzisiaj budujemy?</h1>
        </div>

        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-[2rem] blur opacity-25 group-hover:opacity-100 transition duration-1000"></div>
          <div className="relative glass rounded-[1.5rem] shadow-2xl p-2 flex flex-col gap-4">
            <textarea
              className="w-full h-32 bg-transparent p-6 text-lg text-white outline-none resize-none placeholder:text-zinc-600"
              placeholder="Zbuduj mi stronę dla siłowni z systemem rezerwacji online..."
            />
            <div className="flex items-center justify-between px-4 pb-2">
              <button className="p-2 text-zinc-500 hover:text-white transition-colors"><Plus size={20}/></button>
              <div className="flex items-center gap-3">
                <button className="p-2 text-zinc-500 hover:text-white transition-colors"><Paperclip size={20}/></button>
                <button className="bg-blue-600 text-white p-3 rounded-2xl shadow-lg shadow-blue-600/30 hover:scale-105 transition-transform">
                  <Send size={20}/>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="glass rounded-[2rem] p-12 text-center space-y-6">
            <div className="w-16 h-16 bg-blue-600/10 text-blue-500 rounded-2xl flex items-center justify-center mx-auto">
              <Sparkles size={32}/>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Brak projektów</h3>
              <p className="text-sm text-zinc-500">Utwórz swój pierwszy projekt, aby zacząć.</p>
            </div>
            <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:opacity-90 transition-all flex items-center gap-2 mx-auto">
               <Plus size={18}/> Nowy Projekt
            </button>
        </div>
      </div>
    </motion.div>
  );
};`,

'src/pages/Builder.tsx': `import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Code, ArrowLeft, Save, Maximize, RotateCcw, Send, Sparkles, Globe } from 'lucide-react';

export const Builder = () => {
  const [view, setView] = useState('preview');

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-[calc(100vh-64px)] md:h-screen flex flex-col bg-[#0a0a0a]">
      <header className="h-14 border-b border-white/10 bg-black flex items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold"><ArrowLeft size={16}/></div>
          <span className="font-bold text-white text-sm hidden md:block">Kreator AI</span>
          <span className="flex items-center gap-1.5 text-zinc-500 text-[11px]"><Save size={12}/> Autozapis</span>
        </div>

        <div className="flex bg-white/5 p-1 rounded-lg">
          <button onClick={() => setView('preview')} className={"px-3 md:px-4 py-1.5 rounded-md text-xs font-bold flex items-center gap-2 transition-all " + (view === 'preview' ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-500')}>
            <Eye size={14}/> Podgląd
          </button>
          <button onClick={() => setView('code')} className={"px-3 md:px-4 py-1.5 rounded-md text-xs font-bold flex items-center gap-2 transition-all " + (view === 'code' ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-500')}>
            <Code size={14}/> Kod
          </button>
        </div>

        <div className="flex items-center gap-3">
           <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs font-medium text-zinc-400">
             <span>/ route — np. admin</span> <RotateCcw size={12}/> <Maximize size={12}/>
           </div>
        </div>
      </header>

      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        <aside className="w-full md:w-[380px] border-r border-white/10 bg-[#050505] overflow-y-auto p-6 space-y-8 flex-shrink-0 relative h-1/2 md:h-full">
           <div className="text-center space-y-4 py-4 md:py-8">
              <div className="w-16 h-16 bg-blue-600/10 text-blue-500 rounded-3xl flex items-center justify-center mx-auto">
                 <Globe size={32}/>
              </div>
              <h2 className="text-xl font-bold text-white">Zbuduj swoją stronę</h2>
              <p className="text-xs text-zinc-500 leading-relaxed">Kompletna strona internetowa wygenerowana, zaprojektowana i gotowa do publikacji.</p>
           </div>

           <div className="space-y-4 pb-24">
              <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Wybierz szablon</p>
              <OptionCard title="Agencja nieruchomości" category="NIERUCHOMOŚCI" icon="🏢" />
              <OptionCard title="Nowoczesny startup SaaS" category="SAAS" icon="🚀" />
              <OptionCard title="Restauracja z rezerwacjami" category="GASTRONOMIA" icon="🍽️" />
           </div>

           <div className="absolute bottom-6 left-6 right-6 bg-[#0a0a0a] border border-white/10 rounded-2xl p-4 shadow-2xl">
              <textarea placeholder="Wpisz poprawki do AI..." className="w-full text-xs outline-none bg-transparent resize-none h-12 text-white placeholder:text-zinc-600" />
              <div className="flex justify-between items-center mt-2 border-t border-white/5 pt-3">
                 <div className="flex gap-2 text-zinc-500">
                    <Sparkles size={14}/> <Globe size={14}/>
                 </div>
                 <button className="bg-white/5 p-2 rounded-lg text-zinc-400 hover:bg-blue-600 hover:text-white transition-all"><Send size={14}/></button>
              </div>
           </div>
        </aside>

        <main className="flex-1 bg-[#0a0a0a] p-4 md:p-12 flex items-center justify-center h-1/2 md:h-full">
           <div className="bg-[#050505] rounded-3xl shadow-2xl border border-white/5 w-full max-w-4xl h-full flex flex-col items-center justify-center space-y-4 text-center">
              <div className="w-20 h-20 bg-white/5 text-zinc-600 rounded-3xl flex items-center justify-center mx-auto">
                <Eye size={40}/>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Brak podglądu</h3>
                <p className="text-sm text-zinc-500">Twoja strona pojawi się tutaj po wygenerowaniu.</p>
              </div>
           </div>
        </main>
      </div>
    </motion.div>
  );
};

const OptionCard = ({ title, category, icon }) => (
  <button className="w-full text-left p-4 rounded-2xl border border-white/5 hover:border-blue-500/30 hover:bg-blue-500/10 transition-all flex items-center gap-4 group">
    <div className={"w-10 h-10 rounded-xl flex items-center justify-center text-lg bg-white/5"}>{icon}</div>
    <div className="flex-1">
      <div className="text-[9px] font-black text-zinc-500 tracking-tighter mb-0.5">{category}</div>
      <div className="text-xs font-bold text-zinc-300 group-hover:text-blue-400">{title}</div>
    </div>
    <ArrowLeft size={14} className="rotate-180 text-zinc-600 group-hover:text-blue-500 transition-colors" />
  </button>
);`,

'src/pages/LeadFinder.tsx': `import { motion } from 'framer-motion';
import { Search, MapPin, Globe, Sparkles, Info, X, Plus } from 'lucide-react';

export const LeadFinder = () => {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="min-h-full bg-[#0a0a0a]">
       <header className="px-4 md:px-8 py-4 border-b border-white/5 flex items-center justify-between overflow-x-auto hide-scrollbar">
          <div className="flex items-center gap-3 text-xs text-zinc-500 font-medium whitespace-nowrap">
             Panel Główny / Szukanie Leadów
          </div>
          <div className="flex items-center gap-4 whitespace-nowrap ml-4">
             <button className="flex items-center gap-2 px-3 py-1.5 border border-white/10 rounded-full text-xs font-bold text-zinc-400 hover:bg-white/5">
                Historia <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
             </button>
             <button className="text-xs font-bold text-zinc-400">Moje listy</button>
             <button className="flex items-center gap-2 px-3 py-1.5 border border-white/10 rounded-full text-xs font-bold text-zinc-400 hover:bg-white/5">
                <Info size={14}/> Jak to działa?
             </button>
          </div>
       </header>

       <main className="max-w-6xl mx-auto px-4 md:px-8 py-10 md:py-20 text-center space-y-12">
          <div className="space-y-6">
             <div className="inline-flex items-center gap-2 bg-blue-600/20 border border-blue-600/30 text-blue-400 px-3 py-1 rounded-full text-[10px] font-bold">
               LIVE <span className="opacity-80">Wyszukiwarka Leadów</span>
             </div>
             <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight">Znajdź klienta za <span className="text-blue-500">5,000 PLN</span>.</h1>
             <p className="text-zinc-400 max-w-lg mx-auto leading-relaxed">Wyszukaj dowolną branżę w każdym mieście. Otrzymaj zweryfikowane adresy, telefony i info kto nie ma jeszcze strony.</p>
          </div>

          <div className="glass rounded-[2rem] p-4 flex flex-col gap-6 relative z-10">
             <div className="flex flex-col md:flex-row gap-2">
                <div className="flex-1 bg-black/50 border border-white/10 rounded-2xl px-6 py-4 flex items-center gap-4 text-left">
                   <div className="w-10 h-10 bg-blue-600/20 text-blue-500 rounded-xl flex items-center justify-center shrink-0"><Search size={20}/></div>
                   <div className="flex-1">
                      <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Branża</div>
                      <input className="bg-transparent w-full text-white font-medium outline-none placeholder:text-zinc-600" placeholder="np. Prawnik, Fryzjer, Dentysta" />
                   </div>
                </div>
                <div className="flex-1 bg-black/50 border border-white/10 rounded-2xl px-6 py-4 flex items-center gap-4 text-left">
                   <div className="w-10 h-10 bg-purple-600/20 text-purple-500 rounded-xl flex items-center justify-center shrink-0"><MapPin size={20}/></div>
                   <div className="flex-1">
                      <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Lokalizacja</div>
                      <input className="bg-transparent w-full text-white font-medium outline-none placeholder:text-zinc-600" placeholder="Miasto lub region" />
                   </div>
                </div>
                <button className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold flex justify-center items-center gap-3 shadow-lg shadow-blue-600/30 hover:opacity-90 transition-all">
                   Szukaj <Globe size={18}/>
                </button>
             </div>
             <div className="flex items-center gap-4 px-4 overflow-x-auto hide-scrollbar pb-2">
                <span className="text-[10px] font-black text-zinc-500 uppercase">Popularne</span>
                {['Siłownie', 'Fryzjerzy', 'Gabinety Dentystyczne', 'Warsztaty samochodowe', 'Restauracje'].map(t => (
                  <button key={t} className="text-xs font-bold text-zinc-400 border border-white/10 bg-white/5 px-3 py-1 rounded-full hover:bg-white/10 hover:text-white transition-all whitespace-nowrap">{t}</button>
                ))}
             </div>
          </div>

          <div className="bg-blue-900/10 border border-blue-500/20 rounded-[1.5rem] p-6 flex items-start gap-6 text-left relative overflow-hidden">
             <div className="w-10 h-10 bg-blue-600/20 rounded-xl flex items-center justify-center text-blue-400 shrink-0"><Sparkles size={20}/></div>
             <div className="flex-1">
                <p className="text-zinc-400 text-sm font-medium leading-relaxed">
                   <span className="font-black text-zinc-200">Wskazówka:</span> Największy sukces osiągniesz celując w wąskie nisze w mniejszych miastach, zamiast popularnych branż w stolicy. Mają mniejszą konkurencję i szybciej decydują się na zakup strony.
                </p>
             </div>
             <button className="text-blue-500/50 hover:text-blue-400 transition-colors"><X size={18}/></button>
          </div>

          <div className="glass rounded-[3rem] p-10 md:p-24 text-center space-y-6">
             <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center mx-auto shadow-xl shadow-blue-600/20">
                <Plus size={32}/>
             </div>
             <div className="space-y-2">
                <h3 className="text-2xl font-black text-white">Znajdź firmy, które potrzebują strony</h3>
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
    console.log('Zaktualizowano: ' + p);
});
console.log('--- GOTOWE! CIEMNY MOTYW, POLSKI JEZYK I NAPRAWIONE BLEDY! ---');