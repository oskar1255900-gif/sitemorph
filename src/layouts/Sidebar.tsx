import { Link, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Wand2, Users, LogOut } from 'lucide-react';
import { supabase } from '../lib/supabase';

export const Sidebar = () => {
  const loc = useLocation();
  const menu = [
    { name: 'Dashboard', path: '/app', icon: <LayoutDashboard size={20}/> },
    { name: 'AI Builder', path: '/app/builder', icon: <Wand2 size={20}/> },
    { name: 'Lead Finder', path: '/app/leads', icon: <Users size={20}/> },
  ];

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden">
      <aside className="w-72 border-r border-white/5 flex flex-col p-8 bg-[#050505]">
        <div className="text-2xl font-black italic text-[#D4AF37] mb-12 tracking-tighter text-center">SITEMORPH</div>
        <nav className="flex-1 space-y-3">
          {menu.map(item => (
            <Link key={item.path} to={item.path} className={'flex items-center gap-4 p-4 rounded-2xl font-bold transition-all ' + (loc.pathname === item.path ? 'bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/20' : 'text-gray-500 hover:bg-white/5 hover:text-white')}>
              {item.icon} {item.name}
            </Link>
          ))}
        </nav>
        <button onClick={() => supabase.auth.signOut()} className="flex items-center gap-3 text-gray-600 font-bold hover:text-red-500 transition-colors p-4">
          <LogOut size={20}/> Wyloguj
        </button>
      </aside>
      <main className="flex-1 overflow-auto bg-[#080808]"><Outlet /></main>
    </div>
  );
}