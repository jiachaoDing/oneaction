import { useTimer, formatTime } from '../core/timer';

interface AssignedScreenProps {
  action: string;
}

export function AssignedScreen({ action }: AssignedScreenProps) {
  const secondsLeft = useTimer(600); // 10 minutes
  const isExpired = secondsLeft === 0;

  return (
    <div className="flex flex-col items-center justify-center h-screen text-center gap-4">
      <h2>One action:</h2>
      <p className="text-2xl font-bold my-8">{action}</p>
      
      <div className="mt-auto mb-8">
        {!isExpired ? (
          <p className="text-sm opacity-80 tabular-nums">
            {formatTime(secondsLeft)}
          </p>
        ) : (
          <p className="text-sm opacity-80">
            Ten minutes have passed.
          </p>
        )}
      </div>
    </div>
  );
}
