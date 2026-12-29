import { useEffect, useRef, useState } from 'react';

// Undo and redo for one piece of state. Quick typing counts as one step.
export default function useHistory(value, apply, ready) {
  const past = useRef({ list: [], at: -1 });
  const [, refresh] = useState(0);

  useEffect(() => {
    if (!ready) return undefined;
    const { list, at } = past.current;
    if (list[at] === value) return undefined;
    const timer = setTimeout(() => {
      past.current = { list: [...list.slice(0, at + 1), value].slice(-60), at: Math.min(at + 1, 59) };
      refresh((n) => n + 1);
    }, at < 0 ? 0 : 400);
    return () => clearTimeout(timer);
  }, [value, ready]);

  const go = (step) => {
    const at = past.current.at + step;
    if (at < 0 || at >= past.current.list.length) return;
    past.current.at = at;
    apply(past.current.list[at]);
    refresh((n) => n + 1);
  };

  return {
    undo: () => go(-1),
    redo: () => go(1),
    canUndo: past.current.at > 0,
    canRedo: past.current.at < past.current.list.length - 1,
  };
}
