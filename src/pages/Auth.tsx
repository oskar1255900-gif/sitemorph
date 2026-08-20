import { useState } from 'react';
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
};