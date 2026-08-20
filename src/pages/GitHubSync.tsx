import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, FolderGit2, FileCode, Wand2, Loader2, Save, Send } from 'lucide-react';

interface RepoFile {
  name: string;
  path: string;
  download_url: string;
  sha: string;
}

export const GitHubSync = () => {
  const [token, setToken] = useState(import.meta.env.VITE_GITHUB_TOKEN || '');
  const [repoOwner, setRepoOwner] = useState('');
  const [repoName, setRepoName] = useState('');
  const [loading, setLoading] = useState(false);
  const [files, setFiles] = useState<RepoFile[]>([]);
  const [selectedFile, setSelectedFile] = useState<RepoFile | null>(null);
  const [fileContent, setFileContent] = useState('');
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const handleConnectAndFetch = async () => {
    if (!token || !repoOwner || !repoName) {
      alert('Wypełnij token, właściciela oraz nazwę repozytorium!');
      return;
    }

    setLoading(true);
    setStatusMsg('Łączenie z GitHubem...');

    try {
      const res = await fetch(\[https://api.github.com/repos/](https://api.github.com/repos/)\/\/git/trees/HEAD?recursive=1\, {
        headers: {
          Authorization: \Bearer \\,
          Accept: 'application/vnd.github+json'
        }
      });

      if (!res.ok) throw new Error('Nie udało się pobrać repozytorium. Sprawdź token i dane.');

      const data = await res.json();
      const codeFiles = data.tree.filter((item: any) => 
        item.type === 'blob' && /\.(tsx|ts|js|jsx|json|html|css|md)$/i.test(item.path)
      );

      setFiles(codeFiles);
      setStatusMsg(\Pomyślnie wczytano \ pliki/ów.\);
    } catch (err: any) {
      console.error(err);
      setStatusMsg(\Błąd: \\);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectFile = async (file: RepoFile) => {
    setSelectedFile(file);
    try {
      const res = await fetch(file.download_url);
      const text = await res.text();
      setFileContent(text);
    } catch (err) {
      console.error(err);
      setFileContent('Nie udało się pobrać zawartości pliku.');
    }
  };

  const handleAiEdit = async () => {
    if (!selectedFile || !aiPrompt) return;

    const apiKey = import.meta.env.VITE_GOOGLE_API_KEY;
    if (!apiKey) {
      alert('Brak klucza VITE_GOOGLE_API_KEY w pliku .env.local!');
      return;
    }

    setAiLoading(true);
    try {
      const prompt = \
        Jesteś ekspertem programistą React/TypeScript. Masz poniższy kod pliku "\".
        Wprowadź następujące zmiany na podstawie polecenia użytkownika: "\".
        Zwróć WYŁĄCZNIE zaktualizowany, kompletny kod źródłowy w formacie czystego tekstu (bez żadnych znaczników markdown typu \\\\\\\\\	sx).
        
        Oto oryginalny kod:
        \
      \;

      const response = await fetch(\[https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=](https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=)\\, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });

      const data = await response.json();
      if (data.candidates && data.candidates[0].content.parts[0].text) {
        let updatedCode = data.candidates[0].content.parts[0].text.trim();
        updatedCode = updatedCode.replace(/^`[a-z]*\s*/, '').replace(/\s*`$/, '');
        setFileContent(updatedCode);
        alert('Gemini pomyślnie zmodyfikowało kod pliku!');
      }
    } catch (err) {
      console.error(err);
      alert('Błąd podczas przetwarzania przez Gemini.');
    } finally {
      setAiLoading(false);
    }
  };

  const handleSaveToGitHub = async () => {
    if (!selectedFile) return;
    const confirmSave = window.confirm(\Czy na pewno chcesz zapisać zmiany w pliku \ na GitHubie?\);
    if (!confirmSave) return;

    try {
      const encodedContent = btoa(unescape(encodeURIComponent(fileContent)));
      const res = await fetch(\[https://api.github.com/repos/](https://api.github.com/repos/)\/\/contents/\\, {
        method: 'PUT',
        headers: {
          Authorization: \Bearer \\,
          'Content-Type': 'application/json',
          Accept: 'application/vnd.github+json'
        },
        body: JSON.stringify({
          message: \Update \ via SiteMorph AI Assistant\,
          content: encodedContent,
          sha: selectedFile.sha
        })
      });

      if (!res.ok) throw new Error('Nie udało się zapisać pliku na GitHubie.');
      
      const resData = await res.json();
      setSelectedFile({ ...selectedFile, sha: resData.content.sha });
      alert('Zmiany zostały pomyślnie zatwierdzone (commit) na GitHubie!');
    } catch (err: any) {
      console.error(err);
      alert(\Błąd zapisu: \\);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-full p-6 space-y-8 max-w-7xl mx-auto">
      <header className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <Github size={28} className="text-zinc-900 dark:text-white" />
          <h1 className="text-2xl font-black text-zinc-900 dark:text-white">GitHub Sync & AI Editor</h1>
        </div>
        <span className="text-xs text-zinc-500 font-mono">Powered by Gemini & GitHub REST API</span>
      </header>

      {files.length === 0 ? (
        <div className="bg-white dark:bg-[#0c0c0c] border border-black/10 dark:border-white/10 rounded-3xl p-8 max-w-xl mx-auto space-y-6 shadow-xl">
          <div className="space-y-2 text-center">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Połącz swoje repozytorium</h2>
            <p className="text-xs text-zinc-500">Token został wczytany z pliku konfiguracyjnego. Wpisz tylko właściciela i nazwę repozytorium.</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-[10px] font-bold text-zinc-400 uppercase">GitHub Personal Access Token</label>
              <input 
                type="password" 
                value={token} 
                onChange={(e) => setToken(e.target.value)} 
                placeholder="Wczytany z .env.local" 
                className="w-full mt-1 bg-zinc-50 dark:bg-black/50 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-xs text-zinc-900 dark:text-white outline-none"
              />
            </div>
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="text-[10px] font-bold text-zinc-400 uppercase">Właściciel (User / Org)</label>
                <input 
                  type="text" 
                  value={repoOwner} 
                  onChange={(e) => setRepoOwner(e.target.value)} 
                  placeholder="np. jan-kowalski" 
                  className="w-full mt-1 bg-zinc-50 dark:bg-black/50 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-xs text-zinc-900 dark:text-white outline-none"
                />
              </div>
              <div className="flex-1">
                <label className="text-[10px] font-bold text-zinc-400 uppercase">Nazwa Repozytorium</label>
                <input 
                  type="text" 
                  value={repoName} 
                  onChange={(e) => setRepoName(e.target.value)} 
                  placeholder="np. moje-portfolio" 
                  className="w-full mt-1 bg-zinc-50 dark:bg-black/50 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-xs text-zinc-900 dark:text-white outline-none"
                />
              </div>
            </div>

            <button 
              onClick={handleConnectAndFetch}
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-600/20"
            >
              {loading ? <Loader2 className="animate-spin" size={16} /> : <FolderGit2 size={16} />}
              Pobierz pliki projektu
            </button>

            {statusMsg && <p className="text-center text-xs text-zinc-500 font-medium">{statusMsg}</p>}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-[75vh]">
          <div className="bg-white dark:bg-[#0c0c0c] border border-black/10 dark:border-white/10 rounded-2xl p-4 overflow-y-auto space-y-2 flex flex-col">
            <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest px-2 pb-2">Pliki projektu (\)</h3>
            <div className="space-y-1 flex-1 overflow-y-auto">
              {files.map((file, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectFile(file)}
                  className={w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-2 transition-all \}
                >
                  <FileCode size={14} className="shrink-0" />
                  <span className="truncate">{file.path}</span>
                </button>
              ))}
            </div>
            <button 
              onClick={() => setFiles([])}
              className="mt-4 text-[10px] text-red-500 font-bold hover:underline text-center"
            >
              Odłącz repozytorium
            </button>
          </div>

          <div className="md:col-span-3 bg-white dark:bg-[#0c0c0c] border border-black/10 dark:border-white/10 rounded-2xl p-6 flex flex-col justify-between shadow-sm">
            {selectedFile ? (
              <div className="flex flex-col h-full space-y-4">
                <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-3">
                  <div>
                    <h3 className="font-bold text-zinc-900 dark:text-white text-sm">{selectedFile.path}</h3>
                    <p className="text-[10px] text-zinc-400">Edycja w czasie rzeczywistym z Gemini</p>
                  </div>
                  <button 
                    onClick={handleSaveToGitHub}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 text-xs transition-all shadow-md shadow-green-600/20"
                  >
                    <Save size={14} /> Zapisz na GitHub
                  </button>
                </div>

                <textarea 
                  value={fileContent} 
                  onChange={(e) => setFileContent(e.target.value)}
                  className="flex-1 w-full bg-zinc-50 dark:bg-black/60 border border-black/10 dark:border-white/10 rounded-xl p-4 font-mono text-xs text-zinc-800 dark:text-zinc-200 outline-none resize-none leading-relaxed"
                />

                <div className="bg-zinc-50 dark:bg-black/40 border border-black/10 dark:border-white/10 rounded-2xl p-3 flex items-center gap-3">
                  <Wand2 size={20} className="text-purple-500 shrink-0" />
                  <input 
                    type="text" 
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    placeholder="Powiedz Gemini co zmienić w tym pliku..."
                    className="flex-1 bg-transparent text-xs text-zinc-900 dark:text-white outline-none placeholder:text-zinc-400"
                    onKeyDown={(e) => { if (e.key === 'Enter') handleAiEdit(); }}
                  />
                  <button 
                    onClick={handleAiEdit}
                    disabled={aiLoading}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 text-xs transition-all disabled:opacity-50"
                  >
                    {aiLoading ? <Loader2 className="animate-spin" size={14} /> : <Send size={14} />}
                    Wykonaj AI
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3 text-zinc-400">
                <FileCode size={48} className="opacity-40" />
                <p className="text-sm font-medium">Wybierz plik z listy po lewej stronie, aby rozpocząć edycję.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
};
