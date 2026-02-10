import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ActionReveal } from './ActionReveal';
import { ActionIcon } from './ActionIcon';
import { CARD_WIDTH, CARD_HEIGHT, CARD_BORDER_RADIUS, CARD_TEXT_STYLE } from './constants';
import type { Action } from '../core/action';

interface AssignedScreenProps {
  action: Action;
  onReset?: () => void;
}

export function AssignedScreen({ action, onReset }: AssignedScreenProps) {
  const [expanded, setExpanded] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [showFrontText, setShowFrontText] = useState(true);

  useEffect(() => {
    // Sequence:
    // 1. Flip starts immediately (duration 0.8s)
    // 2. Hide front text halfway through flip (0.4s) to prevent bleed-through
    const t0 = setTimeout(() => setShowFrontText(false), 400);
    // 3. Expand starts at 0.6s
    const t1 = setTimeout(() => setExpanded(true), 800); 
    // 4. Content reveal
    const t2 = setTimeout(() => setShowContent(true), 1400); 
    
    return () => { clearTimeout(t0); clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
      <div className="relative w-full h-full" style={{ perspective: 1000 }}>
        <motion.div
          initial={{ 
            width: CARD_WIDTH, 
            height: CARD_HEIGHT, 
            rotateY: 0,
            borderRadius: CARD_BORDER_RADIUS,
            opacity: 1,
            scale: 1,
            left: '50%',
            top: '50%',
            x: '-50%',
            y: '-50%',
          }}
          animate={{
            width: expanded ? '100vw' : CARD_WIDTH,
            height: expanded ? '100vh' : CARD_HEIGHT,
            rotateY: 180, 
            borderRadius: expanded ? 0 : CARD_BORDER_RADIUS,
            opacity: 1,
            scale: 1,
          }}
          transition={{
            default: { duration: 0.8, ease: "easeOut" },
            rotateY: { duration: 0.8, ease: "easeInOut" },
            width: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.6 },
            height: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.6 },
            borderRadius: { duration: 0.8, delay: 0.6 },
          }}
          style={{
            transformStyle: "preserve-3d",
            position: 'absolute',
          }}
          className="shadow-2xl pointer-events-auto"
        >
          {/* Front Face (Original Card Content) */}
          <div 
            className="absolute inset-0 flex flex-col items-center justify-start pt-16 p-6 bg-white text-[#111111] border border-[#E5E5E5] rounded-xl"
            style={{ 
              backfaceVisibility: 'hidden', 
              WebkitBackfaceVisibility: 'hidden',
            }}
          >
            {showFrontText && (
              <div className={CARD_TEXT_STYLE}>
                {action.text}
              </div>
            )}
          </div>

          {/* Back Face (Icon then Content) */}
          <div 
            className="absolute inset-0 bg-white text-[#111111] flex flex-col items-center justify-center"
            style={{ 
              transform: "rotateY(180deg)", 
              backfaceVisibility: 'hidden', 
              WebkitBackfaceVisibility: 'hidden',
              borderRadius: 'inherit',
            }}
          >
            {/* Centered Icon - Fades out when content appears */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
               <motion.div 
                  className="w-32 h-32 text-[#111111]/80"
                  animate={{ opacity: showContent ? 0 : 1 }}
                  transition={{ duration: 0.5 }}
               >
                  <ActionIcon name={action.icon} className="w-full h-full" strokeWidth={1} />
               </motion.div>
            </div>

            <ActionReveal action={action} visible={showContent} onReset={onReset} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
