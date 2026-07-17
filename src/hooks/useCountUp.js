import { useEffect, useState } from "react";

/**
 * Animates a number from 0 -> target once `active` becomes true.
 * Uses a cubic ease-out so the counter settles instead of ticking flatly.
 */
export default function useCountUp(target, decimal, active) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!active) return;
    let raf;
    let start;
    const dur = 1400;

    const step = (t) => {
      if (!start) start = t;
      const p = Math.min((t - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(decimal ? +(eased * target).toFixed(1) : Math.floor(eased * target));
      if (p < 1) raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, target, decimal]);

  return val;
}
