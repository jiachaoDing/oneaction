import type { Phase } from '../core/phase';

interface PlaceholderScreenProps {
  phase: Phase;
}

export function PlaceholderScreen({ phase }: PlaceholderScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center gap-4">
      <p>CURRENT PHASE: {phase}</p>
    </div>
  );
}
