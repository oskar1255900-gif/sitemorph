import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Globe, Info, Plus, Loader2, Building2, Phone, Wand2 } from 'lucide-react';

interface Lead {
  name: string;
  address: string;
  phone: string;
  hasWebsite: boolean;
  notes: string;
}

export const LeadFinder = () => {
  const [industry, setIndustry] = useState('');
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [error, setError] = useState('');
  const [generatingMVP, setGeneratingMVP] = useState<string | null>(null);

  const handleSearch = async (searchIndustry?: string, searchLocation?: string) => {
    const ind = searchIndustry || industry;
    const loc = searchLocation || location;

    if (!ind.trim() || !loc.trim()) {
      alert('Wpisz branżę oraz lokalizację!');
      return;
    }

    const apiKey = import.meta.env.VITE_GOOGLE_API_KEY;
    if (!apiKey) {
      setError('Brak klucza VITE_GOOGLE_API_KEY w pliku .env.local!');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const prompt = `Jesteś ekspertem ds. pozyskiwania klientów (Lead Generation) dla agencji webowych.
      Znajdź 5 prawdziwych, istniejących firm w lokalizacji: "${loc}", z branży: "${ind}", korzystając z aktualnych danych z internetu.
      Oceń, czy według Twojej wiedzy posiadają one profesjonalną stronę internetową.
      Zwróć wynik WYŁĄCZNIE w formacie czystego JSON (bez żadnych znaczników markdown typu \`\`\`json), jako tablica obiektów o strukturze:
      [
        {
          "name": "Nazwa Firmy",
          "address": "Adres w mieście",
          "phone": "Numer telefonu",
          "hasWebsite": false,
          "notes": "Krótki powód dlaczego potrzebują strony"
        }
      ]`;

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          contents: [{ parts: [{ text: prompt }] }],
          tools: [{ "googleSearch": {} }]
        })
      });

      const data = await response.json();
      
      if (data.candidates && data.candidates[0].content.parts[0].text) {
        let textResponse = data.candidates[0].content.parts[0].text.trim();
        textResponse = textResponse.replace(/^```json\s*/, '').replace(/^```\s*/, '').replace(/\s*```$/, '');
        
        const parsedLeads = JSON.parse(textResponse);
        setLeads(parsedLeads);
      } else {
        setError('Nie udało się pobrać leadów z API.');
      }
    } catch (err) {
      console.error(err);
      setError('Błąd podczas przetwarzania odpowiedzi AI.');
    } finally {
      setLoading(false);
    }
  };

  const generateMVPforBuilder = async (lead: Lead) => {
    setGeneratingMVP(lead.name);
    const apiKey = import.meta.env.VITE_GOOGLE_API_KEY;

    const prompt = `
      Jesteś ekspertem UX/UI. Stwórz szczegółowy, gotowy prompt dla generatora stron (Builder), który stworzy idealną stronę MVP dla firmy: "${lead.name}" z branży "${industry}" w mieście "${location}".
      Uwzględnij:
      - Styl i kolorystykę pasującą do branży.
      - Główne sekcje (Hero, O nas, Usługi, Kontakt).
      - Tekst nagłówka H1 i główne CTA (Call to Action).
    `;

    try {
      const response = await fetch(`[https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=$](https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=$){apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });

      const data = await response.json();
      const mvpPrompt = data.candidates[0].content.parts[0].text;

      await navigator.clipboard.writeText(mvpPrompt);
      alert(`Sukces! Prompt MVP dla firmy "${lead.name}" został wygenerowany i skopiowany do schowka.`);
    } catch (err) {
      console.error(err);
      alert('Nie udało się wygenerować promptu MVP.');
    } finally {
      setGeneratingMVP(null);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="min-h-full pb-12">
       <header className="px-4 md:px-8 py-4 border-b border-black/10 dark:border-white/5 flex items-center justify-between overflow-x-auto hide-scrollbar">
          <div className="flex items-center gap-3 text-xs text-zinc-500 font-medium whitespace-nowrap">
             Panel Główny / Szukanie Leadów
          </div>
       </header>

       <main className="max-w-6xl mx-auto px-4 md:px-8 py-10 md:py-16 text-center space-y-12">
          <div className="space-y-6">
             <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-600/20 border border-blue-200 dark:border-blue-600/30 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full text-[10px] font-bold">
               AI SEARCH GROUNDING <span className="opacity-80">Wyszukiwarka Leadów</span>
             </div>
             <h1 className="text-4xl md:text-6xl font-extrabold text-zinc-900 dark:text-white tracking-tight">Znajdź klienta za <span className="text-blue-600 dark:text-blue-500">5,000 PLN</span>.</h1>
          </div>

          <div className="bg-white dark:bg-[#0c0c0c] border border-black/10 dark:border-white/10 rounded-[2rem] p-4 flex flex-col gap-6 relative z-10 shadow-xl">
             <div className="flex flex-col md:flex-row gap-2">
                <div className="flex-1 bg-zinc-50 dark:bg-black/50 border border-black/5 dark:border-white/10 rounded-2xl px-6 py-4 flex items-center gap-4 text-left">
                   <div className="w-10 h-10 bg-blue-100 dark:bg-blue-600/20 text-blue-600 dark:text-blue-500 rounded-xl flex items-center justify-center shrink-0"><Search size={20}/></div>
                   <div className="flex-1">
                      <div className="text-[10px] font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">Branża</div>
                      <input 
                        value={industry}
                        onChange={(e) => setIndustry(e.target.value)}
                        className="bg-transparent w-full text-zinc-900 dark:text-white font-medium outline-none placeholder:text-zinc-400" 
                        placeholder="np. Prawnik, Fryzjer, Dentysta" 
                      />
                   </div>
                </div>
                <div className="flex-1 bg-zinc-50 dark:bg-black/50 border border-black/5 dark:border-white/10 rounded-2xl px-6 py-4 flex items-center gap-4 text-left">
                   <div className="w-10 h-10 bg-purple-100 dark:bg-purple-600/20 text-purple-600 dark:text-purple-500 rounded-xl flex items-center justify-center shrink-0"><MapPin size={20}/></div>
                   <div className="flex-1">
                      <div className="text-[10px] font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">Lokalizacja</div>
                      <input 
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="bg-transparent w-full text-zinc-900 dark:text-white font-medium outline-none placeholder:text-zinc-400" 
                        placeholder="Miasto lub region" 
                      />
                   </div>
                </div>
                <button 
                  onClick={() => handleSearch()}
                  disabled={loading}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold flex justify-center items-center gap-3 shadow-lg shadow-blue-600/30 transition-all disabled:opacity-50"
                >
                  {loading ? <Loader2 className="animate-spin" size={18} /> : <>Szukaj <Globe size={18}/></>}
                </button>
             </div>
          </div>

          {error && <div className="text-red-500 text-sm font-bold">{error}</div>}

          {leads.length > 0 ? (
            <div className="space-y-4 text-left">
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white px-2">Znalezione leady ({leads.length}):</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {leads.map((lead, idx) => (
                  <div key={idx} className="bg-white dark:bg-[#0c0c0c] border border-black/10 dark:border-white/10 rounded-2xl p-6 space-y-4 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-600/10 text-blue-600 flex items-center justify-center font-bold">
                            <Building2 size={20} />
                          </div>
                          <div>
                            <h4 className="font-bold text-zinc-900 dark:text-white">{lead.name}</h4>
                            <p className="text-xs text-zinc-500 flex items-center gap-1 mt-0.5"><MapPin size={12}/> {lead.address}</p>
                          </div>
                        </div>
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${lead.hasWebsite ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                          {lead.hasWebsite ? 'Posiada stronę' : 'Brak strony (OKAZJA!)'}
                        </span>
                      </div>
                      <div className="text-xs text-zinc-600 dark:text-zinc-400 bg-zinc-50 dark:bg-black/40 p-3 rounded-xl border border-black/5 dark:border-white/5 mt-4">
                        <p><strong>Potencjał:</strong> {lead.notes}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-black/5 dark:border-white/5 text-xs">
                      <span className="text-zinc-500 flex items-center gap-1"><Phone size={14}/> {lead.phone}</span>
                      <button 
                        onClick={() => generateMVPforBuilder(lead)}
                        disabled={generatingMVP === lead.name}
                        className="bg-purple-600 hover:bg-purple-700 text-white px-3.5 py-2 rounded-xl font-bold flex items-center gap-1.5 transition-all shadow-md shadow-purple-600/20 disabled:opacity-50"
                      >
                        {generatingMVP === lead.name ? <Loader2 className="animate-spin" size={14}/> : <Wand2 size={14}/>}
                        Generuj MVP dla Buildera
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            !loading && (
              <div className="bg-white dark:bg-[#0c0c0c] border border-black/10 dark:border-white/10 rounded-[3rem] p-10 md:p-24 text-center space-y-6">
                 <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center mx-auto shadow-xl shadow-blue-600/20">
                    <Plus size={32}/>
                 </div>
                 <div className="space-y-2">
                    <h3 className="text-2xl font-black text-zinc-900 dark:text-white">Znajdź firmy, które potrzebują strony</h3>
                 </div>
              </div>
            )
          )}
       </main>
    </motion.div>
  );
};