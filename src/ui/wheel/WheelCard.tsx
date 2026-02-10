import { motion, useTransform, MotionValue, useSpring, animate } from 'framer-motion';
import { useEffect } from 'react';
import type { Phase } from '../../core/phase';
import type { Action } from '../../core/action';
import { CARD_WIDTH, CARD_HEIGHT, CARD_TEXT_STYLE } from '../constants';

interface WheelCardProps {
  content: Action;
  baseAngle: number;
  rotation: MotionValue<number>;
  radius: number;
  isWinner?: boolean;
  phase?: Phase;
}

export function WheelCard({ content, baseAngle, rotation, radius, isWinner, phase }: WheelCardProps) {
  const currentAngle = useTransform(rotation, (r) => baseAngle + r);
  
  const distanceFromCenter = useTransform(currentAngle, (angle) => {
    let a = angle % 360;
    if (a > 180) a -= 360;
    if (a < -180) a += 360;
    return Math.abs(a);
  });

  const baseOpacity = useTransform(distanceFromCenter, [0, 60], [1, 0]);
  const blur = useTransform(distanceFromCenter, [0, 60], [0, 10]);
  const filter = useTransform(blur, (b) => `blur(${b}px)`);
  const scale = useTransform(distanceFromCenter, [0, 60], [1, 0.8]);
  const display = useTransform(distanceFromCenter, (d) => d > 90 ? 'none' : 'block');

  const isAssigned = phase === 'assigned';
  const shouldHide = isAssigned && !isWinner;
  const isWinningCard = isAssigned && isWinner;
  
  // Use a motion value for the dimming effect to ensure smooth transition
  const dimFactor = useSpring(1, { stiffness: 300, damping: 30 });
  
  useEffect(() => {
    animate(dimFactor, shouldHide ? 0.3 : 1);
  }, [shouldHide, dimFactor]);

  // Combine baseOpacity with dimFactor
  const finalOpacity = useTransform(
    [baseOpacity, dimFactor],
    ([base, dim]: any[]) => isWinningCard ? 0 : base * dim
  );

  return (
    <motion.div
      style={{
        position: 'absolute',
        bottom: '50%',
        left: '50%',
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        marginLeft: -CARD_WIDTH / 2,
        marginBottom: radius, 
        rotate: currentAngle,
        opacity: finalOpacity,
        filter: shouldHide ? "blur(4px)" : filter,
        scale, 
        display,
        transformOrigin: `50% ${radius + CARD_HEIGHT}px`, 
        zIndex: isWinner ? 50 : 1,
      }}
      className="flex flex-col items-center justify-start pt-16 p-6 bg-white text-[#111111] overflow-hidden backface-hidden transition-colors duration-500 border border-[#E5E5E5] rounded-xl shadow-lg"
    >
      {!isWinningCard && (
        <div className={CARD_TEXT_STYLE}>
          {content.text}
        </div>
      )}
    </motion.div>
  );
}
