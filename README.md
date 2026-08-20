# 🏰 CatalanQuest

> **A production-ready, offline-first native desktop application for mastering the Catalan language from CEFR A1 to C2.**  
> Built with **React 18**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Dexie.js (IndexedDB)**, and **Tauri** (Rust native macOS / Windows / Linux shell). Compliant with **Institut d'Estudis Catalans (IEC)** and **Acadèmia Valenciana de la Llengua (AVL)** linguistic standards.

---

## ✨ Key Features

- **🏛️ 48 Full Course Units (A1 to C2)**: Complete curriculum covering 8 structured units per CEFR level with grammar theory, vocabulary, phonetics, and interactive exercise arenas.
- **🧭 Dialectal Multi-Engine**: Native dialect switcher and comparative matrices for **Català Central**, **Valencià (AVL)**, and **Balear (Mallorquí/Menorquí)** with *article salat* and regional vocabulary.
- **⚡ Entrenament Infinit (Endless Practice)**: 4 algorithmic test engines dynamically generating infinite randomized questions (Verb Conjugation, Pronoun Combinator, Orthography & Accents, Idioms).
- **📖 Biblioteca de Lectura (Reading Immersion)**: Graded authentic texts (from market dialogues to Mercè Rodoreda and Josep Pla) with click-on-any-word vocabulary inspection, TTS audio, and comprehension quizzes.
- **📚 Diccionari General & Variació**: Offline searchable lexicon with IPA (AFI) phonetic transcriptions, dialectal equivalents, and audio pronunciation.
- **🎮 Gamification & Offline Persistence**: 5-Heart life gauge with automatic timer regeneration, flame streak counter, gems, and 100% offline persistence using Dexie.js (IndexedDB).
- **🔊 Speech & Audio Synthesis**: Native Web Speech API integration (`lang: 'ca-ES'`) and procedural Web Audio SFX synthesizer.
- **🎨 Apple HIG & Linear Mediterranean UI**: Glassmorphism acrylic design system, 3D tactile push-down controls, and responsive dark theme.

---

## 🚀 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or newer)
- [Rust & Cargo](https://rustup.rs/) (for Tauri desktop bundling)

### Installation
```bash
# Clone the repository
git clone https://github.com/<your-username>/CatalanQuest.git
cd CatalanQuest

# Install frontend dependencies
npm install
```

### Running in Development Mode
```bash
# Run in live desktop development mode (Tauri window + Vite HMR)
npx tauri dev

# Or run in standard web browser
npm run dev
```

### Compiling Native Standalone Desktop Bundles
```bash
# Build standalone macOS .app bundle
npx tauri build --bundles app
```
The compiled macOS application will be located at:
```
src-tauri/target/release/bundle/macos/CatalanQuest.app
```

---

## 🛠️ Tech Stack

- **Desktop Shell**: Tauri v1 / v2 (`src-tauri/`)
- **Frontend Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + Glassmorphism Acrylic Tokens
- **Animations**: Framer Motion
- **Persistence**: Dexie.js (IndexedDB) with reactive `useLiveQuery` hooks
- **Audio Engine**: Web Speech API (`ca-ES`) & Web Audio API procedural synthesis
- **Icons**: Lucide React + Canvas-confetti

---

## 📜 Linguistic Standards & Acknowledgments

- **Institut d'Estudis Catalans (IEC)**: Gramàtica de la llengua catalana & Ortografia catalana (2016 reform).
- **Consorci per a la Normalització Lingüística (CPNL)**: CEFR level progressions.
- **Acadèmia Valenciana de la Llengua (AVL)**: Diccionari Normatiu Valencià.

---

## 📄 License
MIT License. Created with ❤️ for Catalan language learners and linguists worldwide.
