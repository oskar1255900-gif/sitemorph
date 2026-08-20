import { Link, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Wand2, Users, Globe, CreditCard, LogOut, Zap, Menu, Sun, Moon } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useState, useEffect } from 'react';

export const AppLayout = () => {
  const loc = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme') || 'dark';
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    return saved;
  });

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

  const isDark = theme === 'dark';

  return (
    <div className={`flex h-screen transition-colors duration-300 ${isDark ? 'bg-[#050505] text-zinc-400' : 'bg-zinc-50 text-zinc-600'}`}>
      
      {/* MOBILE HEADER */}
      <div className={`md:hidden fixed top-0 left-0 w-full h-16 border-b z-50 flex items-center justify-between px-4 ${isDark ? 'bg-black border-white/10 text-white' : 'bg-white border-black/10 text-zinc-900'}`}>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">S</div>
          <span className="font-bold tracking-tight">SiteMorph</span>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={toggleTheme} className="p-2">
            {isDark ? <Sun size={20}/> : <Moon size={20}/>}
          </button>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}><Menu/></button>
        </div>
      </div>

      {/* SIDEBAR */}
      <aside className={`fixed md:static top-0 left-0 h-full w-64 border-r flex flex-col overflow-hidden z-40 transition-transform duration-300 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'} ${isDark ? 'bg-black border-white/5 text-zinc-400' : 'bg-white border-black/10 text-zinc-600'}`}>
        
        <div className="p-6 md:flex items-center justify-between hidden">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">S</div>
            <span className={`font-bold text-lg tracking-tight ${isDark ? 'text-white' : 'text-zinc-900'}`}>SiteMorph</span>
          </div>
          <button onClick={toggleTheme} className="p-2 hover:opacity-80 transition-opacity">
            {isDark ? <Sun size={18}/> : <Moon size={18}/>}
          </button>
        </div>

        <div className="flex-1 px-3 py-4 overflow-y-auto mt-16 md:mt-0">
          <div className="text-[10px] font-bold uppercase tracking-widest px-3 mb-2 opacity-50">Menu</div>
          <nav className="space-y-1">
            {menu.map(item => {
              const active = loc.pathname === item.path;
              return (
                <Link onClick={() => setMobileMenuOpen(false)} key={item.path} to={item.path} className={`flex items-center justify-between px-3 py-2 rounded-lg transition-all ${active ? (isDark ? 'bg-blue-600/10 text-blue-500 font-medium' : 'bg-blue-50 text-blue-600 font-medium') : (isDark ? 'hover:bg-white/5 hover:text-white' : 'hover:bg-zinc-100 hover:text-zinc-900')}`}>
                  <div className="flex items-center gap-3">
                    {item.icon} <span className="text-sm">{item.name}</span>
                  </div>
                  {item.new && <span className="text-[9px] bg-blue-600 text-white px-1.5 py-0.5 rounded-full font-bold uppercase">Nowe</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className={`p-4 border-t ${isDark ? 'border-white/5 bg-[#030303]' : 'border-black/10 bg-zinc-50'}`}>
          <div className={`border rounded-xl p-4 mb-4 ${isDark ? 'bg-white/5 border-white/5' : 'bg-white border-black/5 shadow-sm'}`}>
            <div className="flex items-center justify-between mb-2">
              <div className={`flex items-center gap-2 text-xs font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                <Zap size={14} className="text-blue-500 fill-blue-500"/> 0 kredytów
              </div>
            </div>
            <div className={`w-full h-1 rounded-full overflow-hidden ${isDark ? 'bg-zinc-800' : 'bg-zinc-200'}`}>
              <div className="bg-blue-600 h-full w-0"></div>
            </div>
            <p className="text-[10px] text-zinc-500 mt-2">Dostępne</p>
          </div>

          <button onClick={() => supabase.auth.signOut()} className="flex items-center gap-3 w-full px-3 py-2 text-sm hover:text-red-500 transition-colors">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold uppercase ${isDark ? 'bg-zinc-800 text-white' : 'bg-zinc-200 text-zinc-600'}`}>O</div>
            <div className="flex-1 text-left">
              <div className={`text-xs font-bold truncate ${isDark ? 'text-zinc-300' : 'text-zinc-900'}`}>oskar1255900</div>
              <div className="text-[10px] text-zinc-500">Plan Darmowy</div>
            </div>
            <LogOut size={16}/>
          </button>
        </div>
      </aside>

      <main className={`flex-1 overflow-auto pt-16 md:pt-0 transition-colors duration-300 ${isDark ? 'bg-[#0a0a0a]' : 'bg-zinc-50'}`}>
        <Outlet />
      </main>
      
      {mobileMenuOpen && <div onClick={() => setMobileMenuOpen(false)} className="fixed inset-0 bg-black/50 z-30 md:hidden backdrop-blur-sm"></div>}
    </div>
  );
};
