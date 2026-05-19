import React, { useState } from "react";
import { computeTokenDiff } from "../diffEngine";

export const DiffView: React.FC = () => {
  const [modelA, setModelA] = useState(
    "The baseline neural engine generates tokens locally inside basic user browser context models cleanly.",
  );
  const [modelB, setModelB] = useState(
    "The upgraded system engine generates multi-modal tokens smoothly inside secure browser container environments.",
  );

  const diffOutput = computeTokenDiff(modelA, modelB);

  return (
    <section
      className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-6"
      aria-labelledby="diff-title"
    >
      <div>
        <h2 id="diff-title" className="text-xl font-bold text-slate-800">
          Model Patch Token Diff Evaluator
        </h2>
        <p className="text-sm text-slate-500">
          Inspect specific output structural differences across model builds at
          explicit token levels.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="flex flex-col space-y-1.5">
          <label
            htmlFor="model-a-input"
            className="text-xs font-bold uppercase text-slate-400 tracking-wider"
          >
            Model v2.3 baseline text output
          </label>
          <textarea
            id="model-a-input"
            className="w-full h-24 p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs font-mono bg-slate-50/50"
            value={modelA}
            onChange={(e) => setModelA(e.target.value)}
          />
        </div>
        <div className="flex flex-col space-y-1.5">
          <label
            htmlFor="model-b-input"
            className="text-xs font-bold uppercase text-slate-400 tracking-wider"
          >
            Model v2.4 upgrade target patch text output
          </label>
          <textarea
            id="model-b-input"
            className="w-full h-24 p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs font-mono bg-slate-50/50"
            value={modelB}
            onChange={(e) => setModelB(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-3">
        <h3 className="text-sm font-semibold text-slate-700">
          Real-Time Inline Token Alignment Difference Stream
        </h3>

        <div className="bg-white p-4 rounded-xl border border-slate-200/60 font-mono text-sm leading-relaxed whitespace-pre-wrap shadow-inner">
          {diffOutput.map((token, idx) => {
            if (token.type === "added") {
              return (
                <span
                  key={idx}
                  className="bg-green-100 text-green-800 px-1 py-0.5 rounded mx-0.5 font-semibold border-b-2 border-green-400"
                  title="Token Added in Target Build"
                >
                  {token.value}
                </span>
              );
            }
            if (token.type === "removed") {
              return (
                <span
                  key={idx}
                  className="bg-red-100 text-red-800 line-through px-1 py-0.5 rounded mx-0.5 border-b-2 border-red-400"
                  title="Token Removed from Original Build"
                >
                  {token.value}
                </span>
              );
            }
            return (
              <span key={idx} className="text-slate-700">
                {token.value}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
};
