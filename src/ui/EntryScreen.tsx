import { AnimatePresence, motion } from 'framer-motion';
import { WheelLayout } from './wheel/WheelLayout';
import { AssignedScreen } from './AssignedScreen';
import actions from '../content/actions.json';
import type { Phase } from '../core/phase';
import type { Action } from '../core/action';

interface EntryScreenProps {
  onStart: () => void;
  onReset?: () => void;
  phase: Phase; 
  onWheelComplete?: (action: Action) => void;
  targetAction?: Action | null;
}

export function EntryScreen({ onStart, onReset, phase, onWheelComplete, targetAction }: EntryScreenProps) {
  
  // Show text only in entry phase
  const isEntry = phase === 'entry';

  return (
    <div className="relative h-screen overflow-hidden flex flex-col items-center justify-center text-center bg-[#FDFBF7] text-[#111111]">
      
      {/* Text Content */}
      <motion.div 
        key="entry-text"
        layout
        initial={{ opacity: 0, y: 10 }}
        animate={{ 
          scale: 1, 
          opacity: 1, 
          y: isEntry ? 0 : -250,
          gap: isEntry ? 24 : 6
        }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="z-10 flex flex-col items-center absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div 
          className="flex flex-col items-center"
          animate={{ gap: isEntry ? 8 : 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
            <p className="text-2xl md:text-3xl font-serif tracking-wide text-[#333]">Self-discipline is not a trait.</p>
            <p className="text-2xl md:text-3xl font-serif tracking-wide text-[#333]">It’s an action you repeat.</p>
        </motion.div>
        
        <motion.div 
          className="w-12 h-[1px] bg-[#333]/20"
          animate={{ marginBlock: isEntry ? 8 : 2 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
        
        <p className="text-xl md:text-2xl font-serif italic text-[#111111]">Start with one.</p>
      </motion.div>

      {/* Start Button */}
      <AnimatePresence>
        {isEntry && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20, pointerEvents: 'none' }}
            transition={{ duration: 0.8, delay: 0.5 }}
            onClick={onStart}
            className="absolute bottom-[20%] px-12 py-5 text-sm border border-[#333]/80 hover:bg-[#111] hover:text-[#FDFBF7] transition-all duration-500 rounded-full cursor-pointer tracking-[0.2em] uppercase font-medium z-20"
          >
            Start
          </motion.button>
        )}
      </AnimatePresence>

      {/* Wheel Layout - Unmounts when assigned to trigger layout transition */}
      {onWheelComplete && (
        <WheelLayout 
          actions={actions}
          onComplete={onWheelComplete}
          targetAction={targetAction}
          phase={phase}
        />
      )}

      {/* Assigned Screen - Mounts when assigned */}
      {phase === 'assigned' && targetAction && (
        <AssignedScreen action={targetAction} onReset={onReset} />
      )}
    </div>
  );
}
