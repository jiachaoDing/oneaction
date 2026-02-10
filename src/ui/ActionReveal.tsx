import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import type { Action } from '../core/action';

interface ActionRevealProps {
  action: Action;
  visible: boolean;
  onReset?: () => void;
}

export function ActionReveal({ action, visible, onReset }: ActionRevealProps) {
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes in seconds

  useEffect(() => {
    if (!visible) return;

    // Only start timer when visible
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [visible]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const isFinished = timeLeft === 0;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ 
        opacity: visible ? 1 : 0,
        scale: visible ? 1 : 0.9,
        y: visible ? 0 : 20
      }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="max-w-2xl text-center p-8 flex flex-col items-center gap-12 w-full"
    >
      <div className="flex flex-col items-center gap-6">
        <h2 className="text-4xl md:text-6xl font-serif font-bold leading-tight text-[#111111]">
          {action.text}
        </h2>
        <div className="w-12 h-[2px] bg-[#111111]/20" />
      </div>
      
      <div className="flex flex-col items-center gap-4">
        {/* Timer Display */}
        <div className="font-mono text-xl tracking-[0.2em] text-[#111111]/80 select-none">
          {formatTime(timeLeft)}
        </div>
        
        <p 
          className={`text-lg font-serif italic text-[#111111]/40 transition-colors duration-300 ${!isFinished ? "cursor-pointer hover:text-[#111111]" : ""}`}
          onClick={() => !isFinished && onReset?.()}
        >
           {isFinished ? "Time is up." : "End now"}
        </p>
      </div>

      {/* Reset Button - Only appears when time is up */}
      <AnimatePresence>
        {isFinished && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
            onClick={onReset}
            className="mt-8 px-8 py-3 text-xs tracking-[0.2em] uppercase border border-[#111111]/30 hover:bg-[#111111] hover:text-white transition-colors duration-300 rounded-full"
          >
            Start Again
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
