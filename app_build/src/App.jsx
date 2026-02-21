import { useState } from 'react';

function App() {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [isHumanizing, setIsHumanizing] = useState(false);
  const [engine, setEngine] = useState('local'); // 'local' or 'api'
  const [tone, setTone] = useState('professional');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [ollamaUrl, setOllamaUrl] = useState('http://localhost:11434');
  const [apiKey, setApiKey] = useState('');

  // Detection Score State (0-100)
  const [aiScore, setAiScore] = useState(null);

  const handleHumanize = async () => {
    if (!inputText.trim()) return;

    setIsHumanizing(true);
    setAiScore(null); // Reset score during processing
    try {
      let result = '';
      if (engine === 'local') {
        result = await window.api.humanizeLocal(inputText, tone, ollamaUrl);
      } else {
        result = await window.api.humanizeAPI(inputText, tone, apiKey);
      }
      setOutputText(result);

      // Fire off background detection analysis using the generated output
      const score = await window.api.detect(engine, result, engine === 'local' ? ollamaUrl : apiKey);
      setAiScore(score);

    } catch (error) {
      console.error(error);
      const cleanMessage = error.message?.replace(/^Error invoking remote method '.*?':\s*Error:\s*/, '') || 'Error occurred during humanization.';
      setOutputText(cleanMessage);
    } finally {
      setIsHumanizing(false);
    }
  };

  // Helper renderer for dynamic badge coloring based on AI score
  const renderScoreBadge = () => {
    if (aiScore === null || isHumanizing) return null;

    let colorClass = 'text-green-400 bg-green-500/10 border-green-500/20'; // Default safe (low AI)
    let dotClass = 'bg-green-500';

    if (aiScore > 75) {
      colorClass = 'text-red-400 bg-red-500/10 border-red-500/20';
      dotClass = 'bg-red-500';
    } else if (aiScore > 35) {
      colorClass = 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      dotClass = 'bg-amber-500';
    }

    return (
      <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full border ${colorClass}`}>
        <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${dotClass}`}></div>
        <span className="text-[10px] uppercase font-bold">{aiScore}% AI</span>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-screen text-slate-50 overflow-hidden bg-[var(--color-midnight-base)] font-sans antialiased">
      {/* Draggable Titlebar (Mac styled) */}
      <div className="h-8 w-full placeholder-titlebar app-drag-region bg-[var(--color-midnight-surface)] border-b border-[var(--color-midnight-border)] flex items-center justify-center text-xs text-slate-400 select-none">
        <span className="font-medium tracking-wider uppercase">Humanizer</span>
      </div>

      {/* Main App Content */}
      <div className="flex-1 flex flex-col pt-2 px-4 pb-4 gap-4 h-[calc(100vh-2rem)]">

        {/* Header / Controls Bar */}
        <header className="flex items-center justify-between bg-[var(--color-midnight-surface)] p-3 rounded-xl border border-[var(--color-midnight-border)] shadow-lg shadow-black/20 shrink-0">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent hide-selection">
              Bypass AI
            </h1>
            <div className="h-6 w-px bg-[var(--color-midnight-border)]"></div>
            <select
              className="bg-[var(--color-midnight-elevated)] border border-[var(--color-midnight-border)] rounded-md px-3 py-1.5 text-sm outline-none focus:border-blue-500 transition-colors cursor-pointer"
              value={engine}
              onChange={(e) => setEngine(e.target.value)}
            >
              <option value="local">Ollama (Local Offline)</option>
              <option value="api">Gemini Flash (API)</option>
            </select>
            <select
              className="bg-[var(--color-midnight-elevated)] border border-[var(--color-midnight-border)] rounded-md px-3 py-1.5 text-sm outline-none focus:border-blue-500 transition-colors cursor-pointer"
              value={tone}
              onChange={(e) => setTone(e.target.value)}
            >
              <option value="highschool">High School</option>
              <option value="college">College</option>
              <option value="professional">Professional</option>
            </select>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSettingsOpen(true)}
              className="px-3 py-1.5 text-sm text-slate-300 hover:text-white hover:bg-[var(--color-midnight-elevated)] rounded-md transition-colors"
            >
              Settings
            </button>
            <button
              onClick={handleHumanize}
              disabled={isHumanizing || !inputText.trim()}
              className="bg-[var(--color-accent-primary)] hover:bg-[var(--color-accent-hover)] disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium px-5 py-1.5 rounded-md transition-all active:scale-95 shadow-lg shadow-blue-500/20"
            >
              {isHumanizing ? 'Humanizing...' : 'Humanize Text'}
            </button>
          </div>
        </header>

        {/* Split Pane Workspace */}
        <main className="flex-1 flex gap-4 min-h-0">
          {/* Input Panel */}
          <div className="flex flex-col flex-1 bg-[var(--color-midnight-surface)] rounded-xl border border-[var(--color-midnight-border)] overflow-hidden shadow-lg shadow-black/10 transition-shadow hover:shadow-black/30">
            <div className="px-4 py-2 border-b border-[var(--color-midnight-border)] bg-[var(--color-midnight-elevated)]/50 flex justify-between items-center">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Original Text</span>
              <span className="text-xs text-slate-500">{inputText.length} chars</span>
            </div>
            <textarea
              className="flex-1 w-full bg-transparent resize-none p-4 outline-none text-slate-200 placeholder-slate-600 leading-relaxed"
              placeholder="Paste AI-generated text here..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
          </div>

          {/* Output Panel */}
          <div className="flex flex-col flex-1 bg-[var(--color-midnight-surface)] rounded-xl border border-[var(--color-midnight-border)] overflow-hidden shadow-lg shadow-black/10 transition-shadow hover:shadow-black/30 relative">
            <div className="px-4 py-2 border-b border-[var(--color-midnight-border)] bg-[var(--color-midnight-elevated)]/50 flex justify-between items-center">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                Humanized Output
                {renderScoreBadge()}
              </span>
              <button
                className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
                onClick={() => navigator.clipboard.writeText(outputText)}
              >
                Copy
              </button>
            </div>
            <div className="flex-1 p-4 overflow-y-auto w-full text-slate-200 leading-relaxed">
              {outputText ? (
                <p className="whitespace-pre-wrap">{outputText}</p>
              ) : (
                <div className="h-full flex items-center justify-center text-slate-600 italic select-none">
                  Output will appear here...
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Settings Modal (Simplified) */}
      {isSettingsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-[var(--color-midnight-surface)] border border-[var(--color-midnight-border)] rounded-xl w-full max-w-md shadow-2xl p-6 flex flex-col gap-6 animate-in fade-in zoom-in-95 duration-200">
            <h2 className="text-lg font-semibold border-b border-[var(--color-midnight-border)] pb-2">Engine Settings</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Ollama Server URL</label>
                <input
                  type="text"
                  value={ollamaUrl}
                  onChange={(e) => setOllamaUrl(e.target.value)}
                  className="w-full bg-[var(--color-midnight-elevated)] border border-[var(--color-midnight-border)] rounded-md px-3 py-2 text-sm outline-none focus:border-blue-500 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Gemini API Key</label>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="AIza..."
                  className="w-full bg-[var(--color-midnight-elevated)] border border-[var(--color-midnight-border)] rounded-md px-3 py-2 text-sm outline-none focus:border-blue-500 transition-colors"
                />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setIsSettingsOpen(false)}
                className="bg-[var(--color-accent-primary)] hover:bg-[var(--color-accent-hover)] text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Save & Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Basic Drag Region CSS */}
      <style>{`
        .app-drag-region {
          -webkit-app-region: drag;
        }
        .hide-selection {
          user-select: none;
        }
      `}</style>
    </div>
  );
}

export default App;
