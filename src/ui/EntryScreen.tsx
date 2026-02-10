import { AnimatePresence, motion } from 'framer-motion';
import { WheelLayout } from './wheel/WheelLayout';
import { AssignedScreen } from './AssignedScreen';
import actions from '../content/actions.json';
import type { Phase } from '../core/phase';

interface EntryScreenProps {
  onStart: () => void;
  onReset?: () => void;
  phase: Phase; 
  onWheelComplete?: (action: string) => void;
  targetAction?: string | null;
}

export function EntryScreen({ onStart, onReset, phase, onWheelComplete, targetAction }: EntryScreenProps) {
  
  // Show text only in entry phase
  const isEntry = phase === 'entry';

  return (
    <div className="relative h-screen overflow-hidden flex flex-col items-center justify-center text-center bg-[#FDFBF7] text-[#111111]">
      
      {/* Text Content */}
      <AnimatePresence>
        {isEntry && (
          <motion.div 
            key="entry-text"
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="z-10 flex flex-col items-center gap-6 absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            <div className="flex flex-col gap-2">
                <p className="text-2xl md:text-3xl font-serif tracking-wide text-[#333]">Self-discipline is not a trait.</p>
                <p className="text-2xl md:text-3xl font-serif tracking-wide text-[#333]">It’s an action you repeat.</p>
            </div>
            
            <div className="w-12 h-[1px] bg-[#333]/20 my-2" />
            
            <p className="text-xl md:text-2xl font-serif italic text-[#111111]">Start with one.</p>
          </motion.div>
        )}
      </AnimatePresence>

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
