import { motion, useTransform, MotionValue } from 'framer-motion';

interface WheelCardProps {
  content: string;
  index: number;
  baseAngle: number; // The fixed angle of this card on the wheel
  rotation: MotionValue<number>; // The current rotation of the wheel
  radius: number;
}

export function WheelCard({ content, index, baseAngle, rotation, radius }: WheelCardProps) {
  // Calculate the absolute angle of the card including wheel rotation
  // We use a transform to get the current angle value for styling
  const currentAngle = useTransform(rotation, (r) => baseAngle + r);
  
  // Normalize angle to -180 to 180 for calculation (optional, but helpful for logic)
  // Actually, for visual decay, we just need distance from 0 (top center)
  // But we need to handle wrapping if the wheel spins multiple times.
  // Ideally, we work with normalized angles. 
  // For now, let's assume the decay logic handles non-normalized or we normalize in the transform.
  
  const distanceFromCenter = useTransform(currentAngle, (angle) => {
    // Normalize angle to range [-180, 180] relative to 0
    // simplified: modulo 360, then adjust
    let a = angle % 360;
    if (a > 180) a -= 360;
    if (a < -180) a += 360;
    return Math.abs(a);
  });

  // Visual Decay
  // 1. Opacity: 1 at 0deg, 0 at +/- 60deg
  const opacity = useTransform(distanceFromCenter, [0, 60], [1, 0]);
  
  // 2. Blur: 0px at 0deg, 10px at +/- 60deg
  const blur = useTransform(distanceFromCenter, [0, 60], [0, 10]);
  const filter = useTransform(blur, (b) => `blur(${b}px)`);
  
  // 3. Scale: 1 at 0deg, 0.8 at +/- 60deg (adds depth)
  const scale = useTransform(distanceFromCenter, [0, 60], [1, 0.8]);

  // Visibility optimization: Hide cards that are too far away to prevent rendering cost
  const display = useTransform(distanceFromCenter, (d) => d > 90 ? 'none' : 'block');

  return (
    <motion.div
      style={{
        position: 'absolute',
        bottom: '50%', // Position at vertical center of the container (which will be the wheel center)
        left: '50%',
        width: 240,
        height: 360,
        marginLeft: -120, // Center horizontally
        marginBottom: radius, // Push out by radius. Note: using bottom/marginBottom relative to center
        // Transform logic:
        // 1. Rotate by currentAngle
        // 2. Translate Y is handled by the marginBottom/absolute positioning or we can do it here.
        // Let's try: Origin at center of wheel.
        // Rotate, then Translate out.
        rotate: currentAngle,
        opacity,
        filter,
        scale,
        display,
        transformOrigin: `50% ${radius + 360}px`, // Radius is distance from bottom of card to center
        // Wait, standard CSS transform origin is relative to the element.
        // If the element is at the top of the wheel, the center is `radius` pixels below it.
        // So y-origin = radius + (height/2)
      }}
      className="flex items-center justify-center p-6 border border-[#E5E5E5] bg-white text-[#111111] rounded-xl shadow-lg overflow-hidden backface-hidden"
    >
      <div className="text-center font-bold text-2xl leading-relaxed select-none">
        {content}
      </div>
    </motion.div>
  );
}
