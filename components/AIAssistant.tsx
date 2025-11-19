import React, { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import { generateStructure } from '../services/geminiService';
import { BrickData } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface AIAssistantProps {
  onBricksGenerated: (bricks: BrickData[]) => void;
  isThinking: boolean;
  setIsThinking: (thinking: boolean) => void;
}

export const AIAssistant: React.FC<AIAssistantProps> = ({ onBricksGenerated, isThinking, setIsThinking }) => {
  const [prompt, setPrompt] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsThinking(true);
    try {
      const aiBricks = await generateStructure(prompt);
      
      const newBricks: BrickData[] = aiBricks.map(b => ({
        id: uuidv4(),
        position: [b.x, b.y, b.z],
        color: b.color || '#dc2626',
        type: (b.type as any) || '1x1',
        rotation: 0
      }));

      onBricksGenerated(newBricks);
      setPrompt('');
      setIsOpen(false);
    } catch (err) {
      console.error("Failed to generate:", err);
      alert("Failed to generate structure. Check console.");
    } finally {
      setIsThinking(false);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="absolute bottom-6 right-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all z-20 flex items-center gap-2"
      >
        <Sparkles size={24} />
        <span className="font-bold pr-2">Ask Gemini</span>
      </button>
    );
  }

  return (
    <div className="absolute bottom-6 right-6 w-80 bg-white/95 backdrop-blur shadow-2xl rounded-2xl border border-indigo-100 z-20 overflow-hidden flex flex-col">
      <div className="p-4 bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-between">
        <div className="flex items-center gap-2 text-white">
          <Sparkles size={18} />
          <h3 className="font-bold">Gemini Architect</h3>
        </div>
        <button 
          onClick={() => setIsOpen(false)}
          className="text-white/80 hover:text-white text-xl font-bold leading-none"
        >
          &times;
        </button>
      </div>
      
      <div className="p-4">
        <p className="text-sm text-slate-600 mb-4">
          Describe a structure (e.g., "a red pyramid", "a blue castle wall") and Gemini will build it for you.
        </p>
        
        <form onSubmit={handleGenerate}>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="What should I build?"
            className="w-full p-3 rounded-lg border border-slate-200 bg-slate-50 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none resize-none h-24 mb-3"
            disabled={isThinking}
          />
          
          <button
            type="submit"
            disabled={isThinking || !prompt.trim()}
            className="w-full py-3 rounded-lg bg-indigo-600 text-white font-medium text-sm shadow-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-colors"
          >
            {isThinking ? (
              <>
                <Loader2 className="animate-spin" size={16} />
                Generating Blueprint...
              </>
            ) : (
              'Generate Structure'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
