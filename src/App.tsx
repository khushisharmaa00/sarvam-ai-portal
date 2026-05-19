import { useState } from "react";
import { Playground } from "./components/Playground";
import { DiffView } from "./components/DiffView";
import { Terminal, Binary } from "lucide-react";

function App() {
  const [currentTab, setCurrentTab] = useState<"playground" | "diff">(
    "playground",
  );

  return (
    <div className="min-h-screen flex flex-col text-slate-800">
      {/* Navigation App Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm/5">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 text-white p-2 rounded-xl shadow-md shadow-blue-500/20">
              <Terminal size={18} />
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight text-slate-900">
                Sarvam Portal
              </h1>
              <p className="text-[10px] text-slate-400 font-bold tracking-wider uppercase">
                On-Device Control Fleet
              </p>
            </div>
          </div>

          <nav
            className="flex bg-slate-100 p-1 rounded-xl"
            aria-label="Portal Workspace View Selector"
          >
            <button
              onClick={() => setCurrentTab("playground")}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-all ${currentTab === "playground" ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-800"}`}
            >
              <Terminal size={14} /> PLAYGROUND
            </button>
            <button
              onClick={() => setCurrentTab("diff")}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-all ${currentTab === "diff" ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-800"}`}
            >
              <Binary size={14} /> DIFF ENGINE
            </button>
          </nav>
        </div>
      </header>

      {/* Main Container Control Box */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
        {currentTab === "playground" ? <Playground /> : <DiffView />}
      </main>

      <footer className="bg-white border-t border-slate-200/80 py-4 text-center text-xs text-slate-400 font-medium">
        Sarvam Fleet Matrix Engine Evaluation Workspace Portal &copy; 2026.
      </footer>
    </div>
  );
}

export default App;
