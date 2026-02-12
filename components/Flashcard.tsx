import React from 'react';
import { FlashcardState } from '../types';

interface FlashcardProps {
  card: FlashcardState;
  onToggle: (id: number) => void;
}

export const Flashcard: React.FC<FlashcardProps> = ({ card, onToggle }) => {
  return (
    <div 
      className="group perspective-1000 w-full h-64 cursor-pointer select-none"
      onClick={() => onToggle(card.id)}
    >
      <div 
        className={`relative w-full h-full transition-transform duration-500 transform-style-3d shadow-xl rounded-xl ${
          card.isFlipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* Front Side (Chinese) */}
        <div className="absolute inset-0 w-full h-full bg-white rounded-xl backface-hidden flex items-center justify-center border-2 border-slate-100">
          <div className="text-center p-4">
            <span className="text-6xl font-bold text-slate-800 block mb-2">
              {card.chinese}
            </span>
            <span className="text-sm text-slate-400 uppercase tracking-widest font-semibold">
              点击查看西语
            </span>
          </div>
        </div>

        {/* Back Side (Spanish) */}
        <div className="absolute inset-0 w-full h-full bg-indigo-600 rounded-xl backface-hidden rotate-y-180 flex items-center justify-center text-white">
          <div className="text-center p-4">
            <span className="text-4xl md:text-5xl font-bold block mb-2 break-words">
              {card.spanish}
            </span>
            <span className="text-sm text-indigo-200 uppercase tracking-widest font-semibold">
              点击翻回
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};