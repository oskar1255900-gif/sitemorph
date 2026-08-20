const fs = require('fs');
const path = require('path');

const dirs = ['src/components', 'src/pages', 'src/layouts', 'src/lib'];
dirs.forEach(d => { if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true }); });

const files = {
'src/layouts/AppLayout.tsx': `
import { Link, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Wand2, Users,Globe, CreditCard, Settings, HelpCircle, LogOut, Zap } from 'lucide-react';
import { supabase } from '../lib/supabase';

export const AppLayout = () => {
  const loc = useLocation();
  const menu = [
    { name: 'Dashboard', path: '/app', icon: <LayoutDashboard size={18}/> },
    { name: 'Builder', path: '/app/builder', icon: <Wand2 size={18}/>, new: true },
    { name: 'Lead Finder', path: '/app/leads', icon: <Users size={18}/> },
    { name: 'Domains', path: '/app/domains', icon: <Globe size={18}/> },
    { name: 'Finance', path: '/app/finance', icon: <CreditCard size={18}/> },
  ];

  return (
    <div className="flex h-screen bg-brand-dark text-zinc-400 font-sans">
      {/* SIDEBAR */}
      <aside className="w-64 border-r border-white/5 flex flex-col bg-black overflow-hidden">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">S</div>
          <span className="text-white font-bold text-lg tracking-tight">SiteMorph</span>
        </div>

        <div className="flex-1 px-3 py-4 overflow-y-auto">
          <div className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest px-3 mb-2">Menu</div>
          <nav className="space-y-1">
            {menu.map(item => (
              <Link key={item.path} to={item.path} className={"flex items-center justify-between px-3 py-2 rounded-lg transition-all " + (loc.pathname === item.path ? 'bg-blue-600/10 text-blue-500' : 'hover:bg-white/5 hover:text-white')}>
                <div className="flex items-center gap-3">
                  {item.icon} <span className="text-sm font-medium">{item.name}</span>
                </div>
                {item.new && <span className="text-[9px] bg-blue-600 text-white px-1.5 py-0.5 rounded-full font-bold uppercase">New</span>}
              </Link>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-white/5 bg-zinc-950">
          <div className="bg-zinc-900/50 border border-white/5 rounded-xl p-4 mb-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-xs font-bold text-white">
                <Zap size={14} className="text-blue-500 fill-blue-500"/> 0 credits
              </div>
            </div>
            <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden">
              <div className="bg-blue-600 h-full w-0"></div>
            </div>
            <p className="text-[10px] text-zinc-500 mt-2">Remaining</p>
          </div>
          
          <button onClick={() => supabase.auth.signOut()} className="flex items-center gap-3 w-full px-3 py-2 text-sm hover:text-white transition-colors">
            <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-bold text-white uppercase">O</div>
            <div className="flex-1 text-left">
              <div className="text-xs font-bold text-white truncate text-zinc-400">oskar1255900</div>
              <div className="text-[10px] text-zinc-600">Free plan</div>
            </div>
            <LogOut size={16}/>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 overflow-auto bg-[#f8fafc]">
        <Outlet />
      </main>
    </div>
  );
};`,

'src/pages/Dashboard.tsx': `
import { motion } from 'framer-motion';
import { Send, Paperclip, Plus, Sparkles } from 'lucide-react';

export const Dashboard = () => {
  return (
    <div className="min-h-full flex flex-col items-center justify-center p-8 bg-gradient-to-b from-blue-50/50 to-white">
      <div className="w-full max-w-3xl space-y-12">
        
        {/* HERO SECTION */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-white border border-zinc-200 px-3 py-1 rounded-full text-xs font-medium text-zinc-600 shadow-sm">
            <span className="bg-blue-600 text-white px-1.5 py-0.5 rounded-full text-[9px] font-bold italic">NEW</span>
            Building beyond websites <span className="opacity-40">→</span>
          </div>
          <h1 className="text-5xl font-extrabold text-zinc-900 tracking-tight">What's on your mind?</h1>
        </div>

        {/* SEARCH BAR */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-[2rem] blur opacity-25 group-hover:opacity-100 transition duration-1000"></div>
          <div className="relative bg-white border border-zinc-200 rounded-[1.5rem] shadow-xl p-2 flex flex-col gap-4">
            <textarea 
              className="w-full h-32 bg-transparent p-6 text-lg text-zinc-900 outline-none resize-none placeholder:text-zinc-400"
              placeholder="Build me a gym website with online booking"
            />
            <div className="flex items-center justify-between px-4 pb-2">
              <button className="p-2 text-zinc-400 hover:text-zinc-600"><Plus size={20}/></button>
              <div className="flex items-center gap-3">
                <button className="p-2 text-zinc-400 hover:text-zinc-600"><Paperclip size={20}/></button>
                <button className="bg-blue-600 text-white p-3 rounded-2xl shadow-lg shadow-blue-600/30 hover:scale-105 transition-transform">
                  <Send size={20}/>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* EMPTY STATE PROJECTS */}
        <div className="bg-white/50 border border-zinc-200 rounded-[2rem] p-12 text-center space-y-6">
            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
              <Sparkles size={32}/>
            </div>
            <div>
              <h3 className="text-lg font-bold text-zinc-900">No projects yet</h3>
              <p className="text-sm text-zinc-500">Create your first landing page to get started</p>
            </div>
            <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:opacity-90 transition-all flex items-center gap-2 mx-auto">
               <Plus size={18}/> Create Project
            </button>
        </div>
      </div>
    </div>
  );
};`,

'src/pages/Builder.tsx': `
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Code, ArrowLeft, Save, Maximize, RotateCcw, Send, Sparkles } from 'lucide-react';

export const Builder = () => {
  const [view, setView] = useState('preview');

  return (
    <div className="h-screen flex flex-col bg-[#f1f5f9]">
      {/* EDITOR HEADER */}
      <header className="h-14 border-b border-zinc-200 bg-white flex items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold"><ArrowLeft size={16}/></div>
          <span className="font-bold text-zinc-900 text-sm">Website Builder</span>
          <span className="flex items-center gap-1.5 text-zinc-400 text-[11px]"><Save size={12}/> Auto-saving</span>
        </div>

        <div className="flex bg-zinc-100 p-1 rounded-lg">
          <button onClick={() => setView('preview')} className={"px-4 py-1.5 rounded-md text-xs font-bold flex items-center gap-2 transition-all " + (view === 'preview' ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-500')}>
            <Eye size={14}/> Preview
          </button>
          <button onClick={() => setView('code')} className={"px-4 py-1.5 rounded-md text-xs font-bold flex items-center gap-2 transition-all " + (view === 'code' ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-500')}>
            <Code size={14}/> Code
          </button>
        </div>

        <div className="flex items-center gap-3">
           <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-50 border border-zinc-200 rounded-lg text-xs font-medium text-zinc-500">
             <span>/ route — e.g. admin</span> <RotateCcw size={12}/> <Maximize size={12}/>
           </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* LEFT TOOLBAR */}
        <aside className="w-[380px] border-r border-zinc-200 bg-white overflow-y-auto p-6 space-y-8">
           <div className="text-center space-y-4 py-8">
              <div className="w-16 h-16 bg-blue-600/10 text-blue-600 rounded-3xl flex items-center justify-center mx-auto">
                 <Globe size={32}/>
              </div>
              <h2 className="text-xl font-bold text-zinc-900">Build your website</h2>
              <p className="text-xs text-zinc-500 leading-relaxed">A complete site with every page your business needs — designed, written and ready to publish.</p>
           </div>

           <div className="space-y-4">
              <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Start with an idea</p>
              <OptionCard title="Luxury real estate agency" category="REAL ESTATE" icon="🏠" color="blue" />
              <OptionCard title="Modern SaaS startup landing" category="SAAS" icon="⚡" color="purple" />
              <OptionCard title="Restaurant with reservations" category="HOSPITALITY" icon="🍴" color="orange" />
           </div>

           <div className="absolute bottom-6 left-6 right-[calc(100%-350px)] bg-white border border-zinc-200 rounded-2xl p-4 shadow-xl shadow-blue-500/5">
              <textarea placeholder="Describe changes..." className="w-full text-xs outline-none bg-transparent resize-none h-12" />
              <div className="flex justify-between items-center mt-2 border-t border-zinc-100 pt-3">
                 <div className="flex gap-2 text-zinc-400">
                    <Sparkles size={14}/> <Globe size={14}/>
                 </div>
                 <button className="bg-zinc-100 p-2 rounded-lg text-zinc-400 hover:bg-blue-600 hover:text-white transition-all"><Send size={14}/></button>
              </div>
           </div>
        </aside>

        {/* PREVIEW STAGE */}
        <main className="flex-1 bg-[#f8fafc] p-12 flex items-center justify-center">
           <div className="bg-white rounded-3xl shadow-2xl border border-zinc-200 w-full max-w-4xl h-full flex flex-col items-center justify-center space-y-4 text-center">
              <div className="w-20 h-20 bg-zinc-50 text-zinc-200 rounded-3xl flex items-center justify-center mx-auto">
                <Eye size={40}/>
              </div>
              <div>
                <h3 className="text-xl font-bold text-zinc-900">No preview yet</h3>
                <p className="text-sm text-zinc-500">Your site will appear here after generation.</p>
              </div>
           </div>
        </main>
      </div>
    </div>
  );
};

const OptionCard = ({ title, category, icon, color }) => (
  <button className="w-full text-left p-4 rounded-2xl border border-zinc-100 hover:border-blue-500/30 hover:bg-blue-50/20 transition-all flex items-center gap-4 group">
    <div className={"w-10 h-10 rounded-xl flex items-center justify-center text-lg shadow-sm bg-white"}>{icon}</div>
    <div className="flex-1">
      <div className="text-[9px] font-black text-zinc-400 tracking-tighter mb-0.5">{category}</div>
      <div className="text-xs font-bold text-zinc-900 group-hover:text-blue-600">{title}</div>
    </div>
    <ArrowLeft size={14} className="rotate-180 text-zinc-300 group-hover:text-blue-500 transition-colors" />
  </button>
);`,

'src/pages/LeadFinder.tsx': `
import { Search, MapPin, Globe, Sparkles, Filter, Info, X } from 'lucide-react';

export const LeadFinder = () => {
  return (
    <div className="min-h-screen bg-white">
       <header className="px-8 py-4 border-b border-zinc-100 flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs text-zinc-400 font-medium">
             Dashboard / Lead Finder
          </div>
          <div className="flex items-center gap-4">
             <button className="flex items-center gap-2 px-3 py-1.5 border border-zinc-200 rounded-full text-xs font-bold text-zinc-600 hover:bg-zinc-50">
                History <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
             </button>
             <button className="text-xs font-bold text-zinc-600">My saved lists</button>
             <button className="flex items-center gap-2 px-3 py-1.5 border border-zinc-200 rounded-full text-xs font-bold text-zinc-600 hover:bg-zinc-50">
                <Info size={14}/> How it works
             </button>
          </div>
       </header>

       <main className="max-w-6xl mx-auto px-8 py-20 text-center space-y-12">
          <div className="space-y-6">
             <div className="inline-flex items-center gap-2 bg-blue-600 text-white px-3 py-1 rounded-full text-[10px] font-bold">
               LIVE <span className="opacity-80">Lead Finder</span>
             </div>
             <h1 className="text-6xl font-extrabold text-zinc-900 tracking-tight">Find your next <span className="text-blue-600">$1,000</span> client.</h1>
             <p className="text-zinc-500 max-w-lg mx-auto leading-relaxed">Search any business category in any city. Get verified phone, address, and website data — plus a flag for who's ready to buy.</p>
          </div>

          <div className="bg-white border border-zinc-200 rounded-[2rem] shadow-2xl p-4 flex flex-col gap-6">
             <div className="flex flex-col md:flex-row gap-2">
                <div className="flex-1 bg-zinc-50 border border-zinc-100 rounded-2xl px-6 py-4 flex items-center gap-4 text-left">
                   <div className="w-10 h-10 bg-blue-600/10 text-blue-600 rounded-xl flex items-center justify-center"><Search size={20}/></div>
                   <div className="flex-1">
                      <div className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Business Type</div>
                      <input className="bg-transparent w-full text-zinc-900 font-medium outline-none" placeholder="e.g. Gyms, Barbershops, Dentists" />
                   </div>
                </div>
                <div className="flex-1 bg-zinc-50 border border-zinc-100 rounded-2xl px-6 py-4 flex items-center gap-4 text-left text-zinc-900">
                   <div className="w-10 h-10 bg-purple-600/10 text-purple-600 rounded-xl flex items-center justify-center"><MapPin size={20}/></div>
                   <div className="flex-1">
                      <div className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Location</div>
                      <input className="bg-transparent w-full text-zinc-900 font-medium outline-none" placeholder="City, country, or region" />
                   </div>
                </div>
                <button className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-bold flex items-center gap-3 shadow-lg shadow-blue-600/30 hover:opacity-90">
                   Find Leads <Globe size={18}/>
                </button>
             </div>
             <div className="flex items-center gap-4 px-4 overflow-x-auto whitespace-nowrap pb-2">
                <span className="text-[10px] font-black text-zinc-400 uppercase">Popular</span>
                {['Gyms & Fitness', 'Barbershops', 'Dental Practices', 'Yoga Studios', 'Restaurants'].map(t => (
                  <button key={t} className="text-xs font-bold text-zinc-500 border border-zinc-200 px-3 py-1 rounded-full hover:bg-zinc-50 hover:text-zinc-900">{t}</button>
                ))}
             </div>
          </div>

          <div className="bg-blue-50 border border-blue-100 rounded-[1.5rem] p-6 flex items-start gap-6 text-left relative overflow-hidden">
             <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm shrink-0"><Sparkles size={20}/></div>
             <div className="flex-1">
                <p className="text-zinc-700 text-sm font-medium leading-relaxed">
                   <span className="font-black">Tip:</span> You'll have the most success targeting specific niches and smaller towns rather than common categories in major cities. Less-saturated businesses get fewer pitches and convert far better.
                </p>
             </div>
             <button className="text-blue-600/40 hover:text-blue-600 transition-colors"><X size={18}/></button>
          </div>

          <div className="bg-zinc-50/50 border border-zinc-100 rounded-[3rem] p-24 text-center space-y-6">
             <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center mx-auto shadow-xl shadow-blue-600/20">
                <Plus size={32}/>
             </div>
             <div className="space-y-2">
                <h3 className="text-2xl font-black text-zinc-900 italic">Find local businesses that need a website</h3>
                <p className="text-sm text-zinc-500 max-w-md mx-auto leading-relaxed">Enter a business type and a location above, or pick one of these starter searches to see how Lead Finder works.</p>
             </div>
          </div>
       </main>
    </div>
  );
};`,

'src/App.tsx': `
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from './layouts/AppLayout';
import { Dashboard } from './pages/Dashboard';
import { Builder } from './pages/Builder';
import { LeadFinder } from './pages/LeadFinder';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="builder" element={<Builder />} />
          <Route path="leads" element={<LeadFinder />} />
        </Route>
        <Route path="*" element={<Navigate to="/app" />} />
      </Routes>
    </BrowserRouter>
  );
}`
};

Object.entries(files).forEach(([p, c]) => {
    fs.writeFileSync(path.join(process.cwd(), p), c);
    console.log('Zapisano: ' + p);
});

console.log('--- GOTOWE! INTERFEJS PREMIUM ZAŁADOWANY! ---');