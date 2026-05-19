import React, { useState } from "react";
import { useStreamStore } from "../store";
import { Play, AlertTriangle, RefreshCw, Mic, FileText } from "lucide-react";

export const Playground: React.FC = () => {
  const [textPrompt, setTextPrompt] = useState(
    "Analyze the comparative speed advantages of compiling on-device.",
  );
  const [isRecording, setIsRecording] = useState(false);

  const {
    isStreaming,
    inputMode,
    setInputMode,
    output,
    tokenCount,
    tokensPerSec,
    elapsedTime,
    error,
    runInference,
    reset,
  } = useStreamStore();

  const handleStart = (forceFail: boolean) => {
    const promptValue =
      inputMode === "audio"
        ? "Simulated On-Device High-Fidelity Audio Matrix stream"
        : textPrompt;
    runInference(promptValue, forceFail);
  };

  const handleAudioEmulation = () => {
    if (!isRecording) {
      setIsRecording(true);
    } else {
      setIsRecording(false);
    }
  };

  return (
    <section
      className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-6"
      aria-labelledby="playground-title"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <h2
            id="playground-title"
            className="text-xl font-bold text-slate-800"
          >
            On-Device Inference Playground
          </h2>
          <p className="text-sm text-slate-500">
            Benchmark real-time isolated execution streaming directly inside
            browser runtimes.
          </p>
        </div>

        {/* Dynamic Multi-Modal Switching Toggles */}
        <div
          className="flex bg-slate-100 p-1 rounded-xl self-start"
          role="tablist"
          aria-label="Input Modality Option Selector"
        >
          <button
            role="tab"
            aria-selected={inputMode === "text"}
            onClick={() => setInputMode("text")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${inputMode === "text" ? "bg-white text-blue-600 shadow-sm" : "text-slate-600 hover:text-slate-900"}`}
          >
            <FileText size={16} /> Text Prompt
          </button>
          <button
            role="tab"
            aria-selected={inputMode === "audio"}
            onClick={() => setInputMode("audio")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${inputMode === "audio" ? "bg-white text-blue-600 shadow-sm" : "text-slate-600 hover:text-slate-900"}`}
          >
            <Mic size={16} /> Audio Input
          </button>
        </div>
      </div>

      {/* Dynamic Modal View Panel Area */}
      <div className="space-y-4">
        {inputMode === "text" ? (
          <div className="flex flex-col space-y-1.5">
            <label
              htmlFor="prompt-input"
              className="text-sm font-semibold text-slate-700"
            >
              Enter Input Context Prompt
            </label>
            <textarea
              id="prompt-input"
              className="w-full h-32 p-4 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-slate-50/50"
              placeholder="Provide instructional vectors for the LLM matrix..."
              value={textPrompt}
              onChange={(e) => setTextPrompt(e.target.value)}
              disabled={isStreaming}
            />
          </div>
        ) : (
          <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 flex flex-col items-center justify-center space-y-3 bg-slate-50/50">
            <button
              onClick={handleAudioEmulation}
              disabled={isStreaming}
              className={`p-5 rounded-full shadow-md transition-all ${isRecording ? "bg-red-500 text-white animate-pulse" : "bg-blue-600 text-white hover:bg-blue-700"}`}
              aria-label={
                isRecording
                  ? "Stop recording audio prompt emulation"
                  : "Start recording mic stream emulation"
              }
            >
              <Mic size={24} />
            </button>
            <p className="text-sm font-medium text-slate-700">
              {isRecording
                ? "Streaming device audio stream capture vectors live..."
                : "Click microphone button to emulate vocal prompt parsing"}
            </p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => handleStart(false)}
            disabled={
              isStreaming || (inputMode === "text" && !textPrompt.trim())
            }
            className="flex-1 bg-slate-900 text-white font-medium py-3 rounded-xl hover:bg-slate-800 transition-all disabled:opacity-40 flex items-center justify-center gap-2"
          >
            <Play size={16} /> Execute Inference Stream
          </button>
          <button
            onClick={() => handleStart(true)}
            disabled={
              isStreaming || (inputMode === "text" && !textPrompt.trim())
            }
            className="px-5 bg-amber-50 border border-amber-200 text-amber-700 rounded-xl font-medium text-sm hover:bg-amber-100/70 transition-all disabled:opacity-40"
          >
            Simulate Drop Fault
          </button>
        </div>
      </div>

      {/* Live Engine Diagnostic Metrics Dashboard Panel */}
      <div
        className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100"
        role="region"
        aria-label="Streaming Telemetry Metrics"
      >
        <div className="bg-white p-3 rounded-lg border border-slate-100 text-center shadow-sm">
          <span className="text-xs font-bold uppercase text-slate-400 tracking-wider">
            Inference Speed
          </span>
          <p className="text-2xl font-black text-blue-600 mt-1">
            {tokensPerSec}{" "}
            <span className="text-xs font-medium text-slate-400">tok/s</span>
          </p>
        </div>
        <div className="bg-white p-3 rounded-lg border border-slate-100 text-center shadow-sm">
          <span className="text-xs font-bold uppercase text-slate-400 tracking-wider">
            Tokens Generated
          </span>
          <p className="text-2xl font-black text-purple-600 mt-1">
            {tokenCount}{" "}
            <span className="text-xs font-medium text-slate-400">tokens</span>
          </p>
        </div>
        <div className="bg-white p-3 rounded-lg border border-slate-100 text-center shadow-sm">
          <span className="text-xs font-bold uppercase text-slate-400 tracking-wider">
            Elapsed Window
          </span>
          <p className="text-2xl font-black text-emerald-600 mt-1">
            {elapsedTime}{" "}
            <span className="text-xs font-medium text-slate-400">sec</span>
          </p>
        </div>
      </div>

      {/* Output Console Section with Preserved Partial State Outputs */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-700">
            Live Target Output Streaming Terminal
          </h3>
          {(output || error) && (
            <button
              onClick={reset}
              className="text-xs text-slate-400 hover:text-slate-600 flex items-center gap-1 font-medium transition-all"
            >
              <RefreshCw size={12} /> Clear Output
            </button>
          )}
        </div>

        {/* ARIA Live region allows screen readers to audibly receive tokens as they arrive dynamically */}
        <div
          className="w-full min-h-40 p-4 bg-slate-950 text-slate-100 font-mono text-sm rounded-xl overflow-y-auto leading-relaxed border border-slate-900 whitespace-pre-wrap relative"
          aria-live="polite"
          aria-atomic="false"
        >
          {output}
          {!output && !error && (
            <span className="text-slate-600 italic">
              Engine idle. Standby for local inference compilation tokens...
            </span>
          )}

          {error && (
            <div
              className="mt-4 p-3.5 bg-red-950/80 border border-red-800 rounded-lg text-red-200 flex items-start gap-2.5 text-xs"
              role="alert"
            >
              <AlertTriangle
                size={16}
                className="text-red-400 shrink-0 mt-0.5"
              />
              <div>
                <span className="font-bold block text-red-400 mb-0.5">
                  Stream Error Fault Recovered:
                </span>
                {error} (Partial sequence context output compiled above
                preserved cleanly).
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
