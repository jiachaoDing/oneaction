import { AnimatePresence, motion } from 'framer-motion';
import { WheelLayout } from './wheel/WheelLayout';
import { AssignedScreen } from './AssignedScreen';
import { QuoteWidget } from './QuoteWidget';
import actions from '../content/actions.json';
import type { Phase } from '../core/phase';
import { flattenActions, type Action, type ActionsByCategory } from '../core/action';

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
  const actionList = flattenActions(actions as ActionsByCategory);

  return (
    <div className="relative h-screen overflow-hidden flex flex-col items-center justify-center text-center bg-[#FDFBF7] text-[#111111]">
      
      {/* Logo */}
      <div className="absolute top-6 left-6 z-[60]">
        <img src="/logo.svg" alt="One Action" className="w-10 h-10 opacity-90" />
      </div>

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
            <p className="w-[95vw] max-w-3xl px-1 text-2xl sm:text-3xl md:text-4xl font-serif text-[#333] leading-tight tracking-tight md:tracking-wide">
              If you do only one thing here, <span className="inline-block sm:inline">the world should be slightly better afterward.</span>
            </p>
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
          actions={actionList}
          onComplete={onWheelComplete}
          targetAction={targetAction}
          phase={phase}
        />
      )}

      {/* Assigned Screen - Mounts when assigned */}
      {phase === 'assigned' && targetAction && (
        <AssignedScreen action={targetAction} onReset={onReset} />
      )}

      {/* Quote Widget */}
      <QuoteWidget />
    </div>
  );
}
