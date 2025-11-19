# BrickCraft AI

A 3D LEGO-style editor built with React, Three.js (react-three-fiber), and Google Gemini API.

## Features
- **3D Editor**: Place, remove, and rotate bricks in a 3D environment.
- **Brick Types**: Supports 1x1, 2x2, and 2x4 bricks.
- **AI Generation**: Ask Gemini to generate structures (e.g., "Build a yellow duck", "A small castle") and watch them appear.
- **Color Palette**: Choose from a set of LEGO-inspired colors.

## Setup

1. **Install Dependencies**:
   ```bash
   npm install react react-dom three @types/three @react-three/fiber @react-three/drei @google/genai lucide-react uuid @types/uuid
   ```

2. **Environment Variables**:
   Create a `.env` file in the root and add your Gemini API key:
   ```
   API_KEY=your_google_gemini_api_key
   ```
   *Note: Ensure your build tool injects `process.env.API_KEY`.*

3. **Run**:
   Start your development server (e.g., `npm start` or `vite`).

## Tech Stack
- **Framework**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **3D Engine**: React Three Fiber
- **AI**: Google Gemini 2.5 Flash
