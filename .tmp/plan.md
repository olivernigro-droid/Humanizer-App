# Humanizer App Development Plan (Hybrid Architecture)

## 1. Project Overview & Instructions
The goal is to build a downloadable, **completely free-to-use** desktop application. Users can paste in AI-generated text, and the app will rewrite it so it is 100% undetectable by AI detectors like Turnitin or GPTZero. The output must read naturally and convincingly as human-written content. 

**Instructions for AI Agent taking over this build:**
This plan contains all necessary context. Do not wait for further basic instructions; refer to this document. The project is structured using `executions` for backend scripts, `directives` for instructions, and `.tmp` for intermediate builds. The UI should be a React app wrapped in Electron.

## 2. Core Features & Architecture (Hybrid Free-to-Use)
The app must remain free for users and the developer. Therefore, it will employ a **Hybrid AI Strategy** where users can choose their preferred engine in a "Settings" modal.

### Engine Architecture
1.  **Option A: Local Offline AI (Primary for Privacy/Cost)**
    *   **How it works**: The app uses `ollama.js` or directly interacts with an **Ollama** server running locally on the user's machine. The user is prompted to install Ollama and download a lightweight model (e.g., Llama-3 8B or Phi-3) on first launch.
    *   **Pros**: 100% free forever, works entirely offline, total privacy.
2.  **Option B: Bring-Your-Own-Key (BYOK) APIs (Primary for Speed/Low Hardware)**
    *   **How it works**: Provide integration with free or generous free-tier APIs like **Google Gemini (Free Tier)**, **Groq**, or **OpenAI/Anthropic (via user key)**.
    *   **Pros**: Lightning fast, works on older laptops, better reasoning capabilities.
3.  **App Interface**: The settings modal allows users to input their API key for Option B, or ensure their local Ollama instance is connected for Option A.

### App UI Layout
1.  **Main View**: A modern, split-pane design (Left: Original text input, Right: "Humanized" text output).
2.  **Controls Bar**:
    *   "Humanize" Action Button.
    *   Engine Selector Dropdown (e.g., "Local Llama 3" vs. "Gemini Flash").
    *   Tone/Readability sliders (High School, College, Professional).
3.  **Detectability Estimator**: A small widget calculating the probability of AI detection (mimicking detector logic).

## 3. The "Humanizer" Prompt Engineering Strategy
The core of the app is the system prompt sent to the LLM (whether local or API). The agent building this app must heavily optimize this prompt.
To bypass AI detectors, the rewrite engine must implement these proven techniques:
*   **Burstiness**: Instruct the model to actively mix very short, punchy sentences (2-5 words) with longer, complex, compound sentences (15-30 words).
*   **Perplexity**: Demand the use of contextually accurate synonyms instead of the most mathematically probable next word.
*   **Intellectual Hesitation**: Force the model to use qualifying statements (e.g., "it could be argued," "often," "perhaps") rather than authoritative absolutes.
*   **Hide-and-Rewrite**: Explicitly forbid word-for-word paraphrasing. The model must grasp the core concept and structure a completely new paragraph.
*   **Imperfections**: Inject subtle conversational conversational transitions and occasional informal phrasing so it doesn't sound entirely sterile.

## 4. Technology Stack
*   **Frontend UI**: React.js 
*   **Desktop Wrapper**: Electron.js
*   **Styling**: TailwindCSS / Vanilla CSS (Modern, premium "Midnight Focus" dark aesthetic with glassmorphism).
*   **Backend Integration**: Node.js (via Electron IPC) to interface with the local LLM (Ollama API) or the external API endpoints (via standard `fetch`).
*   **Packaging**: `electron-builder` to package the app for both Mac (`.dmg`) and Windows (`.exe`).

## 5. Implementation Phases (For Executing Agent)

### Phase 1: Electron + React Foundation
1.  Initialize a new Electron + React boilerplate inside `app_build` (or standard project root).
2.  Install TailwindCSS and configure the theme palette (dark mode priority).
3.  Build the split-pane layout, the header, and the settings modal.

### Phase 2: Engine Integration (Backend IPC)
1.  Set up Electron IPC handlers to manage communication between the React frontend and Node backend.
2.  Create the `ollama` integration script (to check server status and send prompts to `localhost:11434`).
3.  Create the external API integration script (handling the user-provided API key).
4.  Implement the specialized "Humanizer Prompt" (detailed in Section 3) within the backend handler.

### Phase 3: Wiring & Refinement
1.  Connect the UI buttons to trigger the backend IPC processes.
2.  Add loading states, error boundaries (e.g., "Ollama is not running"), and copy-to-clipboard buttons.
3.  Implement basic UI animations for a premium feel.

### Phase 4: Packaging
1.  Update `package.json` for `electron-builder`.
2.  Test the build process to output a functional desktop executable.

---
**END OF PLAN**
