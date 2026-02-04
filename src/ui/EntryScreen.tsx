import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { WheelLayout } from './wheel/WheelLayout';
import actions from '../content/actions.json';

interface EntryScreenProps {
  onStart: () => void;
  // If phase is provided, we can control internal state
  phase?: 'entry' | 'flip'; 
  onWheelComplete?: (action: string) => void;
  targetAction?: string | null;
}

export function EntryScreen({ onStart, phase = 'entry', onWheelComplete, targetAction }: EntryScreenProps) {
  
  return (
    <div className="relative h-screen overflow-hidden flex flex-col items-center justify-center text-center bg-[#FDFBF7] text-[#111111]">
      {/* Background/Layout Container */}
      
      {/* Text Content - Always Visible (maybe dims later?) */}
      <div className={`transition-opacity duration-1000 ${phase === 'flip' ? 'opacity-50' : 'opacity-100'} z-10 mt-[-10vh]`}>
        <p className="my-2 text-[1.2rem] font-light tracking-wide">Self-discipline is not a trait.</p>
        <p className="my-2 text-[1.2rem] font-light tracking-wide">It’s an action you repeat.</p>
        <p className="my-2 text-[1.2rem] font-light tracking-wide">Start with one.</p>
      </div>

      {/* Start Button - Only in Entry phase */}
      <AnimatePresence>
        {phase === 'entry' && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20, pointerEvents: 'none' }}
            transition={{ duration: 0.8, delay: 0.5 }}
            onClick={onStart}
            className="absolute bottom-[20%] px-10 py-4 text-lg border border-[#333] hover:bg-[#F5F5F5] transition-colors rounded-full cursor-pointer tracking-widest uppercase text-[#111111]"
          >
            Start
          </motion.button>
        )}
      </AnimatePresence>

      {/* Wheel - Only in Flip phase */}
      {/* It sits in the "background" visually but z-index handles layering */}
      {phase === 'flip' && onWheelComplete && (
        <WheelLayout 
          actions={actions}
          onComplete={onWheelComplete}
          targetAction={targetAction}
        />
      )}
    </div>
  );
}
