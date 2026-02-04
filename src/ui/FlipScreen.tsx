interface FlipScreenProps {
  onComplete: () => void;
}

export function FlipScreen({ onComplete }: FlipScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center gap-4">
      <div className="w-[200px] h-[300px] mx-auto mb-4 [perspective:1000px]">
        <div 
          className="w-full h-full relative [transform-style:preserve-3d] animate-flip"
          onAnimationEnd={onComplete}
        >
          <div className="absolute w-full h-full [backface-visibility:hidden] border-2 border-[#333] rounded-lg bg-white text-[#333] flex items-center justify-center font-bold">
            Start
          </div>
          <div className="absolute w-full h-full [backface-visibility:hidden] border-2 border-[#333] rounded-lg bg-[#333] text-white [transform:rotateY(180deg)] flex items-center justify-center font-bold">
            ...
          </div>
        </div>
      </div>
      <p>Flipping...</p>
    </div>
  );
}
