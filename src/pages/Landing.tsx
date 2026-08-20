import { Link } from 'react-router-dom';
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
);