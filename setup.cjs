const fs = require('fs');
const path = require('path');

const dirs = ['src', 'src/lib', 'src/pages', 'src/layouts', 'src/components'];
dirs.forEach(d => { if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true }); });

const files = {
'index.html': `<!DOCTYPE html>
<html lang="pl">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>SiteMorph | AI SaaS</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;600;800&display=swap" rel="stylesheet">
    <style>
      body { font-family: 'Plus Jakarta Sans', sans-serif; background: #000; }
    </style>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`,

'src/index.css': `@tailwind base; @tailwind components; @tailwind utilities;
@layer base {
  body { @apply bg-black text-white antialiased; }
}
.glass { background: rgba(255, 255, 255, 0.03); backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.05); }
.gold-glow { box-shadow: 0 0 30px -10px rgba(212, 175, 55, 0.3); }`,

'src/App.tsx': `import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';
import { Sidebar } from './layouts/Sidebar';
import { Dashboard } from './pages/Dashboard';
import { Builder } from './pages/Builder';
import { LeadFinder } from './pages/LeadFinder';
import { Landing } from './pages/Landing';
import { Auth } from './pages/Auth';
import { motion, AnimatePresence } from 'framer-motion';

export default function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => { setSession(session); setLoading(false); });
    supabase.auth.onAuthStateChange((_event, session) => setSession(session));
  }, []);

  if (loading) return (
    <div className="h-screen bg-black flex items-center justify-center">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[#D4AF37] font-black text-3xl italic tracking-tighter">SITEMORPH</motion.div>
    </div>
  );

  return (
    <BrowserRouter>
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/auth" element={!session ? <Auth /> : <Navigate to="/app" />} />
          <Route path="/app" element={session ? <Sidebar /> : <Navigate to="/auth" />}>
            <Route index element={<Dashboard />} />
            <Route path="builder" element={<Builder />} />
            <Route path="leads" element={<LeadFinder />} />
          </Route>
        </Routes>
      </AnimatePresence>
    </BrowserRouter>
  );
}`,

'src/pages/Landing.tsx': `import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
export const Landing = () => (
  <div className="min-h-screen bg-black overflow-hidden relative">
    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#D4AF37]/10 blur-[120px] rounded-full"></div>
    <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-[#D4AF37]/5 blur-[100px] rounded-full"></div>
    
    <nav className="p-8 flex justify-between items-center max-w-7xl mx-auto relative z-10">
      <div className="text-2xl font-black italic text-[#D4AF37]">SITEMORPH</div>
      <Link to="/auth" className="text-white font-bold hover:text-[#D4AF37] transition-colors">Zaloguj się</Link>
    </nav>

    <main className="flex flex-col items-center justify-center text-center px-4 pt-20 relative z-10">
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
        <h1 className="text-[12vw] md:text-[7.5rem] font-[800] italic leading-[0.85] mb-8 text-white tracking-tighter">
          BUDUJ STRONY.<br/><span className="text-[#D4AF37]">ZARABIAJ.</span>
        </h1>
      </motion.div>
      
      <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }}
        className="text-gray-400 max-w-2xl mb-12 text-lg md:text-xl font-medium leading-relaxed">
        SiteMorph to potężne narzędzie AI dla agencji i freelancerów. <br className="hidden md:block"/> 
        Generuj profesjonalne strony dla klientów w kilka minut.
      </motion.p>

      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6 }}>
        <Link to="/auth" className="bg-[#D4AF37] text-black px-12 py-5 rounded-full font-black text-xl hover:scale-105 transition-all gold-glow inline-block">
          ZACZNIJ TWORZYĆ ZA DARMO
        </Link>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
        className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full">
        <Feature title="AI Website Builder" desc="React, Tailwind i TS w Twoim stylu." />
        <Feature title="Lead Finder" desc="Znajdź firmy bez strony w okolicy." />
        <Feature title="Zarabiaj więcej" desc="Skaluj swoją agencję dzięki AI." />
      </motion.div>
    </main>
  </div>
);
const Feature = ({ title, desc }) => (
  <div className="glass p-8 rounded-3xl text-left">
    <h3 className="text-[#D4AF37] font-bold text-lg mb-2">{title}</h3>
    <p className="text-gray-500 text-sm">{desc}</p>
  </div>
);`,

'src/pages/Auth.tsx': `import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { motion } from 'framer-motion';

export const Auth = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  
  const handleAuth = async () => {
    const { error } = isLogin 
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password });
    if (error) alert(error.message);
  };

  return (
    <div className="h-screen bg-black flex items-center justify-center p-6">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        className="glass p-12 rounded-[2.5rem] w-full max-w-md text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-[#D4AF37]"></div>
        <h2 className="text-[#D4AF37] text-3xl font-black italic mb-2 tracking-tighter">SITEMORPH</h2>
        <p className="text-gray-500 mb-8 font-medium">{isLogin ? 'Witaj z powrotem' : 'Stwórz darmowe konto'}</p>
        
        <input className="w-full bg-white/5 border border-white/5 p-4 rounded-2xl mb-4 text-white focus:border-[#D4AF37] outline-none transition-all" 
          placeholder="E-mail" onChange={e => setEmail(e.target.value)} />
        <input className="w-full bg-white/5 border border-white/5 p-4 rounded-2xl mb-8 text-white focus:border-[#D4AF37] outline-none transition-all" 
          type="password" placeholder="Hasło" onChange={e => setPassword(e.target.value)} />
        
        <button onClick={handleAuth} className="w-full bg-[#D4AF37] text-black font-black py-4 rounded-2xl mb-6 hover:opacity-90 transition-all shadow-lg shadow-[#D4AF37]/20">
          {isLogin ? 'ZALOGUJ SIĘ' : 'ZAREJESTRUJ SIĘ'}
        </button>
        
        <button onClick={() => setIsLogin(!isLogin)} className="text-gray-500 font-bold text-xs uppercase tracking-widest hover:text-white transition-colors">
          {isLogin ? 'Nie masz konta? Załóż je' : 'Masz już konto? Zaloguj się'}
        </button>
      </motion.div>
    </div>
  );
};`,

'src/layouts/Sidebar.tsx': `import { Link, Outlet, useLocation } from 'react-router-dom';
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
}`,

'src/pages/Dashboard.tsx': `import { motion } from 'framer-motion';
export const Dashboard = () => (
  <div className="p-12 text-white max-w-7xl mx-auto">
    <motion.h1 initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
      className="text-5xl font-black mb-12 italic tracking-tighter">WORKSPACE</motion.h1>
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <StatCard label="Twoje Kredyty" val="100" gold />
      <StatCard label="Projekty" val="0" />
      <StatCard label="Leady" val="24" />
    </div>

    <div className="mt-12 glass p-12 rounded-[3rem] text-center border-dashed border-white/10">
      <p className="text-gray-500 font-medium">Brak aktywnych projektów. Zacznij od Buildera!</p>
    </div>
  </div>
);
const StatCard = ({ label, val, gold }) => (
  <motion.div whileHover={{ y: -5 }} className="glass p-10 rounded-[2.5rem] relative overflow-hidden">
    <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest mb-2">{label}</p>
    <p className={'text-5xl font-black ' + (gold ? 'text-[#D4AF37]' : 'text-white')}>{val}</p>
    {gold && <div className="absolute top-0 right-0 p-4 opacity-10"><Wand2 size={40}/></div>}
  </motion.div>
);
import { Wand2 } from 'lucide-react';`,

'src/pages/Builder.tsx': `import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Loader2 } from 'lucide-react';

export const Builder = () => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);

  return (
    <div className="p-12 max-w-4xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
        <h1 className="text-5xl font-black mb-4 italic tracking-tighter uppercase">AI Builder</h1>
        <p className="text-gray-500 font-medium leading-relaxed">Opisz stronę, której potrzebuje Twój klient. <br/> Gemini AI zajmie się resztą kodu.</p>
      </motion.div>

      <div className="glass p-10 rounded-[3rem] relative shadow-2xl">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-[#D4AF37]/50 blur-sm"></div>
        <textarea 
          className="w-full h-56 bg-black/50 border border-white/5 rounded-[2rem] p-8 text-white text-xl outline-none focus:border-[#D4AF37]/30 transition-all placeholder:text-zinc-800" 
          placeholder="np. Nowoczesna, mroczna strona dla luksusowego salonu zegarków. Skup się na zdjęciach i eleganckiej typografii..." 
          onChange={e => setPrompt(e.target.value)} 
        />
        
        <button 
          onClick={() => {setLoading(true); setTimeout(() => setLoading(false), 3000)}}
          className="w-full mt-8 bg-[#D4AF37] text-black font-black py-6 rounded-[2rem] text-xl flex items-center justify-center gap-3 hover:scale-[1.01] transition-all gold-glow"
        >
          {loading ? <Loader2 className="animate-spin" size={24}/> : <><Sparkles size={24}/> GENERUJ PROJEKT</>}
        </button>
      </div>
    </div>
  );
};`,

'src/pages/LeadFinder.tsx': `import { motion } from 'framer-motion';
import { Search, MapPin, Globe, Plus } from 'lucide-react';

export const LeadFinder = () => {
  const leads = [
    { name: 'Kawiarnia Retrospekcja', city: 'Poznań', industry: 'Gastronomia' },
    { name: 'Warsztat u Tomka', city: 'Warszawa', industry: 'Motoryzacja' },
    { name: 'Kancelaria Premium', city: 'Kraków', industry: 'Prawo' }
  ];

  return (
    <div className="p-12 max-w-6xl mx-auto">
      <div className="flex justify-between items-end mb-12">
        <motion.h1 initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
          className="text-6xl font-black italic tracking-tighter italic uppercase">Lead Finder</motion.h1>
        <div className="flex gap-4">
          <input className="bg-white/5 border border-white/10 rounded-xl px-6 py-3 outline-none focus:border-[#D4AF37]" placeholder="Miasto..." />
          <button className="bg-white text-black font-bold px-6 py-3 rounded-xl hover:bg-[#D4AF37] transition-all"><Search size={20}/></button>
        </div>
      </div>

      <div className="grid gap-6">
        {leads.map((l, index) => (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}
            key={l.name} className="glass p-8 rounded-[2rem] flex justify-between items-center group hover:bg-white/[0.05] transition-all">
            <div>
              <h3 className="text-2xl font-bold mb-2 group-hover:text-[#D4AF37] transition-colors">{l.name}</h3>
              <div className="flex gap-6 text-xs font-bold text-zinc-600 uppercase tracking-widest">
                <span className="flex items-center gap-2"><MapPin size={14}/> {l.city}</span>
                <span className="flex items-center gap-2"><Globe size={14}/> Brak strony</span>
              </div>
            </div>
            <button className="bg-white/5 p-5 rounded-2xl hover:bg-[#D4AF37] hover:text-black transition-all">
              <Plus size={24}/>
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};`
};

Object.entries(files).forEach(([p, c]) => {
    fs.writeFileSync(path.join(process.cwd(), p), c);
    console.log('Zaktualizowano: ' + p);
});

console.log('--- SITE MORPH PREMIUM UI GOTOWE! ---');