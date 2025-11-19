import React, { useState, useEffect, useCallback } from 'react';
import { Scene } from './components/Scene';
import { UIControls } from './components/UIControls';
import { AIAssistant } from './components/AIAssistant';
import { SceneState, BrickData } from './types';
import { COLORS } from './constants';

const STORAGE_KEY = 'brickcraft-ai-save';

const App: React.FC = () => {
  const [history, setHistory] = useState<BrickData[][]>([[]]);
  const [historyIndex, setHistoryIndex] = useState(0);
  
  const [state, setState] = useState<SceneState>({
    bricks: [],
    selectedColor: COLORS[0],
    selectedType: '1x1',
    mode: 'build',
    isAiThinking: false,
  });

  // Load from storage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
            setHistory([parsed]);
            setHistoryIndex(0);
        }
      } catch (e) {
        console.error("Failed to load save", e);
      }
    }
  }, []);

  const currentBricks = history[historyIndex] || [];

  const handleBricksChange = useCallback((newBricks: BrickData[]) => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newBricks);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
    
    // Save to storage
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newBricks));
  }, [history, historyIndex]);

  const handleUndo = useCallback(() => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history[newIndex]));
    }
  }, [historyIndex, history]);

  const handleRedo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history[newIndex]));
    }
  }, [historyIndex, history]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          handleRedo();
        } else {
          handleUndo();
        }
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'y') {
        e.preventDefault();
        handleRedo();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleUndo, handleRedo]);

  const updateState = (updates: Partial<SceneState>) => {
    setState((prev) => ({ ...prev, ...updates }));
  };

  const handleBricksGenerated = (newBricks: BrickData[]) => {
    handleBricksChange(newBricks);
    updateState({ mode: 'build' });
  };

  const handleClear = () => {
    if (currentBricks.length > 0) {
        handleBricksChange([]);
    }
  };

  return (
    <div className="w-full h-full relative bg-slate-900">
      <Scene 
        bricks={currentBricks} 
        state={state} 
        setBricks={handleBricksChange} 
      />
      
      <UIControls 
        state={state} 
        updateState={updateState} 
        onClear={handleClear}
        onUndo={handleUndo}
        onRedo={handleRedo}
        canUndo={historyIndex > 0}
        canRedo={historyIndex < history.length - 1}
      />
      
      <AIAssistant 
        onBricksGenerated={handleBricksGenerated}
        isThinking={state.isAiThinking}
        setIsThinking={(isThinking) => updateState({ isAiThinking: isThinking })}
      />

      <div className="absolute bottom-4 left-4 pointer-events-none opacity-50 z-0">
        <h1 className="text-white font-bold text-xl tracking-tighter">BrickCraft AI</h1>
        <p className="text-white/70 text-xs">Powered by Gemini 2.5</p>
      </div>
    </div>
  );
};

export default App;