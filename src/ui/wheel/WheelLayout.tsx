import { useEffect, useState, useRef, useMemo } from 'react';
import { motion, useMotionValue, animate } from 'framer-motion';
import { WheelCard } from './WheelCard';

interface WheelLayoutProps {
  actions: string[];
  onComplete: (selectedAction: string) => void;
  targetAction?: string | null;
}

export function WheelLayout({ actions, onComplete, targetAction }: WheelLayoutProps) {
  const GAP_ANGLE = 15;
  const [dimensions, setDimensions] = useState({ width: window.innerWidth, height: window.innerHeight });
  
  // Prepare the full circle of items
  const wheelItems = useMemo(() => {
    const numSlots = Math.ceil(360 / GAP_ANGLE);
    let items = [...actions];
    // Repeat until we have enough to fill the circle
    while (items.length < numSlots) {
      items = [...items, ...actions];
    }
    // Slice to exact fit (or slightly more is fine, but exact fit avoids overlap at 360/0 if handled correctly)
    // Actually, overlapping 0 and 360 is fine, they occupy the same space.
    // Let's just take the first numSlots.
    return items.slice(0, numSlots);
  }, [actions]);

  useEffect(() => {
    const handleResize = () => setDimensions({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = dimensions.width < 768;
  const RADIUS = isMobile ? 450 : 600; 
  // We want the top of the wheel to be in the lower part of the screen, or just peeking up?
  // "Display in the bottom half of the home page".
  // Let's position the center so the top (0 deg) is at ~75% of screen height?
  // If the user wants it "in the bottom half", the clear area (top of wheel) should be around 60-70% from top.
  const VISUAL_TOP = dimensions.height * 0.6; 
  const CENTER_Y_OFFSET = RADIUS + VISUAL_TOP;

  const rotation = useMotionValue(0);
  const hasStartedRef = useRef(false);

  useEffect(() => {
    if (hasStartedRef.current) return;
    hasStartedRef.current = true;
    startSpin();
  }, []);

  const startSpin = async () => {
    // 1. Determine Target
    let targetIndex = -1;
    
    // Find matching indices in our generated wheelItems
    const matchingIndices: number[] = [];
    wheelItems.forEach((item, index) => {
      if (item === targetAction) matchingIndices.push(index);
    });

    // If we have a target, pick a random instance of it in the wheel to keep it unpredictable
    if (matchingIndices.length > 0) {
      targetIndex = matchingIndices[Math.floor(Math.random() * matchingIndices.length)];
    } else {
      // Fallback
      targetIndex = Math.floor(Math.random() * wheelItems.length);
    }

    // 2. Calculate Angle
    // Base angle to bring target to top (0 deg)
    // If target is at +30 deg (Index 2), we need to rotate -30 deg.
    const baseTargetAngle = -(targetIndex * GAP_ANGLE);
    
    // Add extra spins for physics
    // "Rotation speed is too fast" -> We can slow it down by reducing distance OR increasing time.
    // To make it feel "heavy", we want a decent number of spins but a long time.
    const MIN_LAPS = 5; 
    const RANDOM_LAPS = 2;
    const laps = MIN_LAPS + Math.floor(Math.random() * RANDOM_LAPS);
    
    const finalAngle = baseTargetAngle - (laps * 360);

    // 3. Animate
    await animate(rotation, finalAngle, {
      duration: 12, // Slower, longer spin
      ease: [0.05, 0.7, 0.1, 1], // Cubic bezier: fast initial burst, VERY long deceleration
      onUpdate: (latest) => {
        // Optional: haptic/audio ticks could go here
      }
    });

    onComplete(wheelItems[targetIndex]);
  };

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none text-[#111111]">
      {/* Wheel Container */}
      <motion.div 
        className="absolute left-1/2 w-0 h-0"
        style={{ 
          top: 0,
          y: CENTER_Y_OFFSET, 
        }}
      >
        {wheelItems.map((item, i) => (
          <WheelCard
            key={i}
            index={i}
            content={item}
            baseAngle={i * GAP_ANGLE}
            rotation={rotation}
            radius={RADIUS}
          />
        ))}
      </motion.div>
    </div>
  );
}
