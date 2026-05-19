# 🎯 On-Device AI Developer Portal & Inference Playground

A high-performance, accessible enterprise developer portal built with **React 19**, **TypeScript**, **Zustand**, and **Tailwind CSS v4** to monitor, benchmark, and compare local on-device large language model execution runtimes natively inside isolated browser containers.

---

## ✨ Features Implemented

### 🖥️ Part A: Multi-Modal Inference Playground

- **Multi-Modal Modality Toggle:** Seamless client-side interface layout switching between highly structured **Text Prompts** and responsive native **Audio Input** emulation loops featuring interactive CSS recording animations.
- **Deterministic Token Streaming:** Built directly on top of a web-native `ReadableStream` decoding architecture to pump simulated model token matrices piece-by-piece down to a specialized console block in real-time.
- **Real-Time Telemetry Dashboard:** Active computing monitors parsing the live incoming data feed to update **Inference Speed (tok/s)**, total **Tokens Generated**, and **Uninterrupted Elapsed Window (sec)** metrics on every animation frame.
- **Graceful Exception Resilience:** Built-in defensive code enclosures that handle drop faults or timeout events mid-execution. The platform preserves the exact string fragments accumulated up to the failure millisecond and exposes an isolated error fallback container instead of crashing the layout session.
- **WCAG AA Accessibility Layer:** Designed cleanly with explicit keyboard navigation paths, interactive tab selector attributes, distinct contrast metrics, and an `aria-live="polite"` terminal wrapper ensuring assistive screen-readers audibly state streaming text fragments dynamically as they mount.

### 🎨 Part B: Model Output Diff Evaluator

- **Granular Token Difference Engine:** A custom, zero-dependency string alignment algorithm working strictly on word and whitespace dividers rather than static line breaks.
- **LCS Dynamic Programming Logic:** Maps text comparisons through a custom dynamic programming array graph and backtracks across coordinate indexes to cleanly highlight added tokens in green and removed tokens in red with a strikethrough layout style.

---
