const fs = require('fs');
const path = require('path');

const files = {
'tailwind.config.js': `/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          gold: "#D4AF37",
          dark: "#050505",
          blue: "#2563eb",
        }
      },
    },
  },
  plugins: [],
}`,

'src/index.css': `@import "tailwindcss";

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

.glass {
  @apply bg-white/70 dark:bg-white/[0.03] backdrop-blur-md border border-black/10 dark:border-white/5;
}
.hide-scrollbar::-webkit-scrollbar {
  display: none;
}`,

'src/layouts/AppLayout.tsx': `import { Link, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Wand2, Users, Globe, CreditCard, LogOut, Zap, Menu, Sun, Moon } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useState, useEffect } from 'react';

export const AppLayout = () => {
  const loc = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

  // Obsługa zmiany motywu
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  const menu = [
    { name: 'Panel Główny', path: '/app', icon: <LayoutDashboard size={18}/> },
    { name: 'Kreator AI', path: '/app/builder', icon: <Wand2 size={18}/>, new: true },
    { name: 'Szukanie Leadów', path: '/app/leads', icon: <Users size={18}/> },
    { name: 'Domeny', path: '/app/domains', icon: <Globe size={18}/> },
    { name: 'Finanse', path: '/app/finance', icon: <CreditCard size={18}/> },
  ];

  return (
    <div className="flex h-screen bg-zinc-50 dark:bg-[#050505] text-zinc-600 dark:text-zinc-400 transition-colors duration-300">
      
      {/* MOBILE HEADER */}
      <div className="md:hidden fixed top-0 left-0 w-full h-16 bg-white dark:bg-black border-b border-black/10 dark:border-white/10 z-50 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">S</div>
          <span className="text-zinc-900 dark:text-white font-bold tracking-tight">SiteMorph</span>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={toggleTheme} className="p-2 text-zinc-500 dark:text-zinc-400">
            {theme === 'dark' ? <Sun size={20}/> : <Moon size={20}/>}
          </button>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-zinc-900 dark:text-white"><Menu/></button>
        </div>
      </div>

      {/* SIDEBAR */}
      <aside className={\`fixed md:static top-0 left-0 h-full w-64 border-r border-black/10 dark:border-white/5 flex flex-col bg-white dark:bg-black overflow-hidden z-40 transition-transform duration-300 \${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}\`}>
        
        <div className="p-6 flex items-center justify-between hidden md:flex">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">S</div>
            <span className="text-zinc-900 dark:text-white font-bold text-lg tracking-tight">SiteMorph</span>
          </div>
          <button onClick={toggleTheme} className="p-2 text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
            {theme === 'dark' ? <Sun size={18}/> : <Moon size={18}/>}
          </button>
        </div>

        <div className="flex-1 px-3 py-4 overflow-y-auto mt-16 md:mt-0">
          <div className="text-[10px] font-bold text-zinc-400 dark:text-zinc-600 uppercase tracking-widest px-3 mb-2">Menu</div>
          <nav className="space-y-1">
            {menu.map(item => (
              <Link onClick={() => setMobileMenuOpen(false)} key={item.path} to={item.path} className={"flex items-center justify-between px-3 py-2 rounded-lg transition-all " + (loc.pathname === item.path ? 'bg-blue-50 dark:bg-blue-600/10 text-blue-600 dark:text-blue-500 font-medium' : 'hover:bg-zinc-100 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-white')}>
                <div className="flex items-center gap-3">
                  {item.icon} <span className="text-sm">{item.name}</span>
                </div>
                {item.new && <span className="text-[9px] bg-blue-600 text-white px-1.5 py-0.5 rounded-full font-bold uppercase">Nowe</span>}
              </Link>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-black/10 dark:border-white/5 bg-zinc-50 dark:bg-[#030303]">
          <div className="bg-white dark:bg-white/5 border border-black/5 dark:border-white/5 rounded-xl p-4 mb-4 shadow-sm dark:shadow-none">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-xs font-bold text-zinc-900 dark:text-white">
                <Zap size={14} className="text-blue-500 fill-blue-500"/> 0 kredytów
              </div>
            </div>
            <div className="w-full bg-zinc-200 dark:bg-zinc-800 h-1 rounded-full overflow-hidden">
              <div className="bg-blue-600 h-full w-0"></div>
            </div>
            <p className="text-[10px] text-zinc-500 mt-2">Dostępne</p>
          </div>

          <button onClick={() => supabase.auth.signOut()} className="flex items-center gap-3 w-full px-3 py-2 text-sm hover:text-red-500 dark:hover:text-white transition-colors">
            <div className="w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center text-xs font-bold text-zinc-600 dark:text-white uppercase">O</div>
            <div className="flex-1 text-left">
              <div className="text-xs font-bold text-zinc-900 dark:text-zinc-300 truncate">oskar1255900</div>
              <div className="text-[10px] text-zinc-500 dark:text-zinc-600">Plan Darmowy</div>
            </div>
            <LogOut size={16}/>
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-auto bg-zinc-50 dark:bg-[#0a0a0a] pt-16 md:pt-0 transition-colors duration-300">
        <Outlet />
      </main>
      
      {mobileMenuOpen && <div onClick={() => setMobileMenuOpen(false)} className="fixed inset-0 bg-black/20 dark:bg-black/50 z-30 md:hidden backdrop-blur-sm"></div>}
    </div>
  );
};`,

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
          <div className="relative glass rounded-[1.5rem] shadow-xl dark:shadow-2xl p-2 flex flex-col gap-4">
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

        <div className="glass rounded-[2rem] p-12 text-center space-y-6">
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
};`
};

Object.entries(files).forEach(([p, c]) => {
    fs.writeFileSync(path.join(process.cwd(), p), c);
    console.log('Zaktualizowano (Tryb Jasny/Ciemny): ' + p);
});