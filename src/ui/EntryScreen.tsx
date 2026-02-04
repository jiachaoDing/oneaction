interface EntryScreenProps {
  onStart: () => void;
}

export function EntryScreen({ onStart }: EntryScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center gap-4">
      <p className="my-2 text-[1.2rem]">Self-discipline is not a trait.</p>
      <p className="my-2 text-[1.2rem]">It’s an action you repeat.</p>
      <p className="my-2 text-[1.2rem]">Start with one.</p>
      <button 
        onClick={onStart}
        className="mt-8 px-8 py-[0.8rem] text-base cursor-pointer"
      >
        Start
      </button>
    </div>
  );
}
