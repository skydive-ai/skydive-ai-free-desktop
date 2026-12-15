# skydive-ai-free-desktop Windows 

Live desktop session planner and **TypeScript** control-loop verifier for **OpenAI Skydive AI**—streaming continuous desktop video and real-time voice audio through the **GPT-6** (`gpt-6.1-terra`) interface for `10x–26x` faster execution, dynamic mouse/keyboard guidance, and instant on-screen visual annotations.

<p align="center">


## Live Video & Voice Desktop Streams

- **Continuous Media Router (`src/liveStreamRouter.ts`)** — pairs continuous desktop screen capture frames with full-duplex user voice turns rather than slow single-screenshot polling loops.
- **Zero-Delay Checkpoints (`src/cli.ts`)** — budgets latency targets across live guided walkthroughs and multi-app automation sequences using `configs/skydive_desktop.json`.
<img width="1280" height="720" alt="image" src="https://github.com/user-attachments/assets/07b3b5bb-c55c-41fb-bcf2-2dd8a96d562d" />

<p align="center">
<img width="576" height="324" alt="image" src="https://github.com/user-attachments/assets/aed61eaf-0c43-4efb-8106-5d6218488078" />


## Visual Annotations & Takeover Guards

- **Human-in-the-Loop Safety (`src/overlayGuards.ts`)** — enforces double-`Esc` instant abort, automatic pointer takeover yielding, and temporary on-screen callout boxes before actions run.

<img width="576" height="324" alt="image" src="https://github.com/user-attachments/assets/ebeb0576-b675-44b7-84b3-520b2bff6b7a" />

```bash
npm install
npm run check:skydive
```

<p align="center">
<img width="399" height="501" alt="image" src="https://github.com/user-attachments/assets/5d60b8bd-d957-4e10-a0a4-653e3353b559" />

