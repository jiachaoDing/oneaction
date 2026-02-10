import { useEffect, useState, useRef, useMemo } from 'react';
import { motion, useMotionValue, animate, type AnimationPlaybackControls } from 'framer-motion';
import { WheelCard } from './WheelCard';
import type { Phase } from '../../core/phase';
import type { Action } from '../../core/action';

interface WheelLayoutProps {
  actions: Action[];
  onComplete: (selectedAction: Action) => void;
  targetAction?: Action | null;
  phase?: Phase;
}

export function WheelLayout({ actions, onComplete, targetAction, phase }: WheelLayoutProps) {
  const GAP_ANGLE = 15;
  const [dimensions, setDimensions] = useState({ width: window.innerWidth, height: window.innerHeight });
  
  const wheelItems = useMemo(() => {
    const numSlots = Math.ceil(360 / GAP_ANGLE);
    let items = [...actions];
    while (items.length < numSlots) {
      items = [...items, ...actions];
    }
    return items.slice(0, numSlots);
  }, [actions]);

  useEffect(() => {
    const handleResize = () => setDimensions({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = dimensions.width < 768;
  const RADIUS = isMobile ? dimensions.width * 1.2 : dimensions.height * 0.8;
  const VISUAL_TOP = dimensions.height * 0.7; 
  const CENTER_Y_OFFSET = RADIUS + VISUAL_TOP;

  const rotation = useMotionValue(0);
  const hasStartedRef = useRef(false);
  const idleAnimationRef = useRef<AnimationPlaybackControls | null>(null);

  const [winningIndex, setWinningIndex] = useState(-1);

  // Idle rotation management
  useEffect(() => {
    if (phase === 'entry') {
      // Reset execution state
      hasStartedRef.current = false;
      setWinningIndex(-1);
      
      // Start idle animation from current rotation
      const currentRotation = rotation.get();
      idleAnimationRef.current = animate(rotation, [currentRotation, currentRotation - 360], {
        duration: 120,
        ease: "linear",
        repeat: Infinity,
      });
    }

    return () => {
      if (idleAnimationRef.current) {
        idleAnimationRef.current.stop();
      }
    };
  }, [phase, rotation]);

  // Trigger spin when phase changes to 'flip'
  useEffect(() => {
    if (phase === 'flip' && !hasStartedRef.current) {
        hasStartedRef.current = true;
        // Idle animation is already stopped by the cleanup of the previous effect
        startSpin();
    }
  }, [phase]);

  const startSpin = async () => {
    let targetIndex = -1;
    const matchingIndices: number[] = [];
    wheelItems.forEach((item, index) => {
      if (targetAction && item.id === targetAction.id) matchingIndices.push(index);
    });

    if (matchingIndices.length > 0) {
      targetIndex = matchingIndices[Math.floor(Math.random() * matchingIndices.length)];
    } else {
      targetIndex = Math.floor(Math.random() * wheelItems.length);
    }
    
    setWinningIndex(targetIndex);

    const baseTargetAngle = -(targetIndex * GAP_ANGLE);
    const MIN_LAPS = 5; 
    const RANDOM_LAPS = 2;
    const laps = MIN_LAPS + Math.floor(Math.random() * RANDOM_LAPS);
    
    // Calculate final angle based on current rotation to ensure smoothness
    // We want to land on baseTargetAngle (modulo 360).
    // Current rotation could be anything, e.g. -45.
    // We want to go to -45 - (laps * 360).
    // But we need to offset by the current "lap" we are in?
    // Actually, just taking current value and subtracting (laps * 360) + distance to target is enough.
    
    const currentRotation = rotation.get();
    
    // Normalize current rotation to 0..-360 range for calculation?
    // No, just find the next occurrence of baseTargetAngle that is at least MIN_LAPS away.
    // Target = baseTargetAngle - (N * 360).
    // We want Target < currentRotation - (MIN_LAPS * 360).
    
    // 1. Calculate the offset needed to reach baseTargetAngle from 0
    // baseTargetAngle is e.g. -30.
    
    // 2. Adjust for current rotation
    // We want to continue rotating in the negative direction (clockwise visual).
    // So target must be less than current.
    
    // Find the equivalent angle in the current "cycle"
    const currentCycle = Math.floor(currentRotation / 360);
    const targetInCurrentCycle = (currentCycle * 360) + baseTargetAngle;
    
    // If targetInCurrentCycle is > currentRotation (e.g. current is -350, target is -30),
    // we need to subtract 360 to ensure we move forward.
    // Actually baseTargetAngle is always <= 0.
    // If current is -10, target is -30. We can go there directly.
    // If current is -40, target is -30. We must go to -390 (-30 - 360).
    
    let nextTarget = targetInCurrentCycle;
    if (nextTarget > currentRotation) {
        nextTarget -= 360;
    }
    
    // Add laps
    const finalAngle = nextTarget - (laps * 360);

    await animate(rotation, finalAngle, {
      duration: 12, 
      ease: [0.05, 0.7, 0.1, 1], // Heavy ease
    });

    // Wait 1s before transitioning to assigned phase
    await new Promise(resolve => setTimeout(resolve, 1000));

    onComplete(wheelItems[targetIndex]);
  };

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none text-[#111111]">
      <motion.div 
        className="absolute left-1/2 w-0 h-0"
        style={{ 
          top: 0,
          y: CENTER_Y_OFFSET, 
        }}
        initial={{ opacity: 0.3 }} 
        animate={{ opacity: (phase === 'flip' || phase === 'assigned') ? 1 : 0.3 }} 
        transition={{ duration: 1.0 }}
      >
        {wheelItems.map((item, i) => (
          <WheelCard
            key={i}
            content={item}
            baseAngle={i * GAP_ANGLE}
            rotation={rotation}
            radius={RADIUS}
            isWinner={i === winningIndex}
            phase={phase}
          />
        ))}
      </motion.div>
    </div>
  );
}
