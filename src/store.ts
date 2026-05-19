import { create } from "zustand";

interface StreamState {
  isStreaming: boolean;
  inputMode: "text" | "audio";
  output: string;
  tokenCount: number;
  tokensPerSec: number;
  elapsedTime: number;
  error: string | null;
  setInputMode: (mode: "text" | "audio") => void;
  reset: () => void;
  runInference: (prompt: string, shouldFailMidway?: boolean) => Promise<void>;
}

export const useStreamStore = create<StreamState>((set) => {
  let timer: any = null;

  return {
    isStreaming: false,
    inputMode: "text",
    output: "",
    tokenCount: 0,
    tokensPerSec: 0,
    elapsedTime: 0,
    error: null,
    setInputMode: (mode) =>
      set({
        inputMode: mode,
        output: "",
        error: null,
        tokenCount: 0,
        tokensPerSec: 0,
        elapsedTime: 0,
      }),
    reset: () => {
      if (timer) clearInterval(timer);
      set({
        isStreaming: false,
        output: "",
        tokenCount: 0,
        tokensPerSec: 0,
        elapsedTime: 0,
        error: null,
      });
    },
    runInference: async (prompt, shouldFailMidway = false) => {
      if (timer) clearInterval(timer);
      set({
        isStreaming: true,
        output: "",
        tokenCount: 0,
        tokensPerSec: 0,
        elapsedTime: 0,
        error: null,
      });

      const fullText = `Processing prompt: "${prompt}". \n\n[On-Device AI Engine Activation Success]\nDeploying large-language multi-modal architectures directly inside client-side isolated browser runtimes eliminates API latency overheads completely. System privacy bounds remain fully verified while analyzing semantic token layers local to user environments. Stream synthesis online and scaling data throughput rates safely.`;

      const chunks = fullText.split(/(\s+)/); // Splitting by words and spaces
      let currentChunkIndex = 0;
      let totalTokens = 0;
      const startTime = Date.now();

      // Live metrics tracker interval
      timer = setInterval(() => {
        const elapsed = (Date.now() - startTime) / 1000;
        set((state) => ({
          elapsedTime: Number(elapsed.toFixed(1)),
          tokensPerSec:
            elapsed > 0 ? Math.round(state.tokenCount / elapsed) : 0,
        }));
      }, 100);

      // Creating an actual Web ReadableStream to mimic standard fetch responses
      const customStream = new ReadableStream({
        start(controller) {
          const streamInterval = setInterval(() => {
            if (shouldFailMidway && currentChunkIndex > chunks.length / 3) {
              controller.error(
                new Error(
                  "Network connection dropped: Simulated mid-stream hardware timeout.",
                ),
              );
              clearInterval(streamInterval);
              return;
            }

            if (currentChunkIndex >= chunks.length) {
              controller.close();
              clearInterval(streamInterval);
              return;
            }

            controller.enqueue(chunks[currentChunkIndex]);
            currentChunkIndex++;
          }, 60); // Simulates steady token rendering speed
        },
      });

      const reader = customStream.getReader();
      const decoder = new TextDecoder();

      try {
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;

          const textChunk =
            typeof value === "string" ? value : decoder.decode(value);

          // Rough token estimation (1 token ≈ 0.75 words, or count chunks)
          if (textChunk.trim().length > 0) {
            totalTokens += 1;
          }

          set((state) => ({
            output: state.output + textChunk,
            tokenCount: totalTokens,
          }));
        }
        if (timer) clearInterval(timer);
        set({ isStreaming: false });
      } catch (err: any) {
        if (timer) clearInterval(timer);
        set({
          isStreaming: false,
          error:
            err.message ||
            "An uninterrupted network drop or system runtime fault occurred.",
        });
      }
    },
  };
});
