import { useState, useEffect, useRef } from 'react';

/**
 * Animates a number from 0 to `target` over `duration` ms using an
 * ease-out cubic curve. Returns the current animated value.
 */
export function useAnimatedNumber(target, duration = 1200) {
  const [value, setValue] = useState(0);
  const rafId = useRef(null);

  useEffect(() => {
    const startTime = performance.now();
    const isInt = Number.isInteger(target);

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;
      setValue(isInt ? Math.round(current) : parseFloat(current.toFixed(1)));
      if (progress < 1) rafId.current = requestAnimationFrame(tick);
    };

    rafId.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId.current);
  }, [target, duration]);

  return value;
}
