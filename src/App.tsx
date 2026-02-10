import { useState, useEffect } from 'react';
import type { Phase } from './core/phase';
import type { Action } from './core/action';
import { EntryScreen } from './ui/EntryScreen';

function App() {
  const [phase, setPhase] = useState<Phase>('entry');
  const [action, setAction] = useState<Action | null>(null);

  useEffect(() => {
    // Clear any existing session storage to ensure fresh start
    sessionStorage.removeItem('locked_action');
    sessionStorage.removeItem('locked_timestamp');
  }, []);

  const handleFlipComplete = (selectedAction: Action) => {
    // No storage persistence requested
    setAction(selectedAction);
    setPhase('assigned');
  };

  const handleReset = () => {
    setAction(null);
    setPhase('entry');
  };

  return (
    <EntryScreen 
      phase={phase}
      onStart={() => setPhase('flip')}
      onReset={handleReset}
      onWheelComplete={handleFlipComplete}
      targetAction={action}
    />
  );
}

export default App;
