import { useState, useEffect } from 'react';
import type { Phase } from './core/phase';
import { EntryScreen } from './ui/EntryScreen';
import { FlipScreen } from './ui/FlipScreen';
import { AssignedScreen } from './ui/AssignedScreen';
import { PlaceholderScreen } from './ui/PlaceholderScreen';
import actions from './content/actions.json';
import { getRandomIndex } from './core/random';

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

  const handleFlipComplete = () => {
    // Pick a new action if we don't have one, or use existing
    let currentAction = sessionStorage.getItem('locked_action');
    
    if (!currentAction) {
      const index = getRandomIndex(actions.length);
      currentAction = actions[index];
      sessionStorage.setItem('locked_action', currentAction);
    }
    
    setAction(currentAction);
    setPhase('assigned');
  };

  if (phase === 'entry') {
    return <EntryScreen onStart={() => setPhase('flip')} />;
  }

  if (phase === 'flip') {
    return <FlipScreen onComplete={handleFlipComplete} />;
  }

  if (phase === 'assigned') {
    return <AssignedScreen action={action} />;
  }

  return <PlaceholderScreen phase={phase} />;
}

export default App;
