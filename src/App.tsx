import { useState, useEffect } from 'react';
import type { Phase } from './core/phase';
import { EntryScreen } from './ui/EntryScreen';
import { AssignedScreen } from './ui/AssignedScreen';
import { PlaceholderScreen } from './ui/PlaceholderScreen';

function App() {
  const [phase, setPhase] = useState<Phase>('entry');
  const [action, setAction] = useState<string>('');

  useEffect(() => {
    // Check if we have a locked action in session storage on mount
    const lockedAction = sessionStorage.getItem('locked_action');
    if (lockedAction) {
      setAction(lockedAction);
    }
  }, []);

  const handleFlipComplete = (selectedAction: string) => {
    sessionStorage.setItem('locked_action', selectedAction);
    setAction(selectedAction);
    
    // Slight delay before showing assigned screen to let the wheel "settle" visually?
    // Or immediate? Design doc says "The wheel stops... Time begins immediately."
    // Let's give it 1s for the user to register the result on the wheel.
    setTimeout(() => {
      setPhase('assigned');
    }, 1500);
  };

  // Render Logic
  // We combine Entry and Flip into the EntryScreen component to allow smooth transition
  // AssignedScreen replaces them completely.

  if (phase === 'assigned') {
    return <AssignedScreen action={action} />;
  }

  return (
    <EntryScreen 
      phase={phase as 'entry' | 'flip'}
      onStart={() => setPhase('flip')}
      onWheelComplete={handleFlipComplete}
      targetAction={action || null}
    />
  );
}

export default App;
