import { useState, useEffect } from 'react';
import type { Phase } from './core/phase';
import { EntryScreen } from './ui/EntryScreen';

function App() {
  const [phase, setPhase] = useState<Phase>('entry');
  const [action, setAction] = useState<string>('');

  useEffect(() => {
    // Clear any existing session storage to ensure fresh start
    sessionStorage.removeItem('locked_action');
    sessionStorage.removeItem('locked_timestamp');
  }, []);

  const handleFlipComplete = (selectedAction: string) => {
    // No storage persistence requested
    setAction(selectedAction);
    setPhase('assigned');
  };

  const handleReset = () => {
    setAction('');
    setPhase('entry');
  };

  return (
    <EntryScreen 
      phase={phase}
      onStart={() => setPhase('flip')}
      onReset={handleReset}
      onWheelComplete={handleFlipComplete}
      targetAction={action || null}
    />
  );
}

export default App;
