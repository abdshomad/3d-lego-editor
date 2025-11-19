import React from 'react';
import { SceneState } from '../types';
import { COLORS, BRICK_TYPES } from '../constants';
import { Box, Trash2, RotateCw, Undo2, Redo2 } from 'lucide-react';

interface UIControlsProps {
  state: SceneState;
  updateState: (updates: Partial<SceneState>) => void;
  onClear: () => void;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

export const UIControls: React.FC<UIControlsProps> = ({ 
  state, 
  updateState, 
  onClear, 
  onUndo, 
  onRedo,
  canUndo,
  canRedo 
}) => {
  return (
    <div className="absolute top-0 left-0 h-full p-4 pointer-events-none flex flex-col gap-4 z-10">
      
      {/* Tools Panel */}
      <div className="bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-xl pointer-events-auto border border-white/20 min-w-[160px]">
        <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">History</h2>
        <div className="flex gap-2 mb-4">
             <button
                onClick={onUndo}
                disabled={!canUndo}
                className={`flex-1 p-2 rounded-lg flex items-center justify-center transition-colors ${
                    canUndo ? 'bg-slate-100 hover:bg-slate-200 text-slate-700' : 'bg-slate-50 text-slate-300 cursor-not-allowed'
                }`}
                title="Undo (Ctrl+Z)"
             >
                 <Undo2 size={18} />
             </button>
             <button
                onClick={onRedo}
                disabled={!canRedo}
                className={`flex-1 p-2 rounded-lg flex items-center justify-center transition-colors ${
                    canRedo ? 'bg-slate-100 hover:bg-slate-200 text-slate-700' : 'bg-slate-50 text-slate-300 cursor-not-allowed'
                }`}
                title="Redo (Ctrl+Y)"
             >
                 <Redo2 size={18} />
             </button>
        </div>

        <div className="w-full h-px bg-slate-200 my-3"></div>

        <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Tools</h2>
        <div className="flex flex-col gap-2">
          <button
            onClick={() => updateState({ mode: 'build' })}
            className={`p-3 rounded-lg flex items-center gap-3 transition-all ${
              state.mode === 'build' 
                ? 'bg-blue-600 text-white shadow-md' 
                : 'hover:bg-slate-100 text-slate-700'
            }`}
          >
            <Box size={20} />
            <span className="font-medium">Build</span>
          </button>
          <button
            onClick={() => updateState({ mode: 'delete' })}
            className={`p-3 rounded-lg flex items-center gap-3 transition-all ${
              state.mode === 'delete' 
                ? 'bg-red-500 text-white shadow-md' 
                : 'hover:bg-slate-100 text-slate-700'
            }`}
          >
            <Trash2 size={20} />
            <span className="font-medium">Remove</span>
          </button>
          <button
            onClick={() => updateState({ mode: 'rotate' })}
            className={`p-3 rounded-lg flex items-center gap-3 transition-all ${
              state.mode === 'rotate' 
                ? 'bg-purple-500 text-white shadow-md' 
                : 'hover:bg-slate-100 text-slate-700'
            }`}
          >
            <RotateCw size={20} />
            <span className="font-medium">Rotate</span>
          </button>
        </div>
        
        <div className="w-full h-px bg-slate-200 my-3"></div>

        <button
            onClick={onClear}
            className="w-full p-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors flex items-center justify-center gap-2"
          >
            <Trash2 size={16} />
            Clear All
        </button>
      </div>

      {/* Brick Type Selection (Only in build mode) */}
      {state.mode === 'build' && (
        <div className="bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-xl pointer-events-auto border border-white/20">
          <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Brick Size</h2>
          <div className="grid grid-cols-3 gap-2">
            {BRICK_TYPES.map((type) => (
              <button
                key={type}
                onClick={() => updateState({ selectedType: type })}
                className={`p-2 rounded-lg text-xs font-bold border transition-all ${
                  state.selectedType === type
                    ? 'bg-slate-800 text-white border-slate-800'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Color Palette */}
      <div className="bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-xl pointer-events-auto border border-white/20">
        <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Colors</h2>
        <div className="grid grid-cols-4 gap-2 w-32">
          {COLORS.map((color) => (
            <button
              key={color}
              onClick={() => updateState({ selectedColor: color })}
              className={`w-6 h-6 rounded-full shadow-sm transition-transform hover:scale-110 ring-2 ${
                state.selectedColor === color ? 'ring-slate-800 scale-110' : 'ring-transparent'
              }`}
              style={{ backgroundColor: color }}
              aria-label={`Select color ${color}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};