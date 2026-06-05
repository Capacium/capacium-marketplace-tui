import { useState, useCallback } from 'react';
import { useInput } from 'ink';

export function useNavigation(items = []) {
  const [index, setIndex] = useState(0);

  useInput((input, key) => {
    const max = (items && items.length > 0) ? items.length - 1 : 0;

    if (key.downArrow || input === 'j') {
      setIndex(prev => Math.min(prev + 1, max));
    } else if (key.upArrow || input === 'k') {
      setIndex(prev => Math.max(prev - 1, 0));
    } else if (input === 'g' && !key.meta && !key.ctrl) {
      setIndex(0);
    } else if (input === 'G') {
      setIndex(max);
    }
  });

  const reset = useCallback(() => setIndex(0), []);

  return { index, setIndex: reset };
}
