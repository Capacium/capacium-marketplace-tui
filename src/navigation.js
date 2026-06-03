import { useState } from 'react';
import { useInput } from 'ink';

export function useNavigation(items) {
  const [index, setIndex] = useState(0);

  useInput((input, key) => {
    if (key.downArrow || input === 'j') {
      setIndex(prev => Math.min(prev + 1, items.length - 1));
    } else if (key.upArrow || input === 'k') {
      setIndex(prev => Math.max(prev - 1, 0));
    }
  });

  return { index, setIndex };
}
