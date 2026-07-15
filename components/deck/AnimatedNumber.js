import { h, useEffect, useRef, useState } from '../../dist/nexa.js';

export function AnimatedNumber({ active, value, prefix = '', suffix = '', duration = 1400 }) {
  const [display, setDisplay] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    if (!active) {
      setDisplay(0);
      return undefined;
    }

    const startedAt = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - startedAt) / duration);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplay(Math.round(value * eased));
      if (progress < 1) rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [active, value, duration]);

  return h('span', { className: 'p-animated-number' }, `${prefix}${display}${suffix}`);
}
