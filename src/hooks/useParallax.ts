import { useEffect, useRef, useState } from "react";

type Opts = { speed?: number; maxShift?: number; startAt?: number };

export function useParallaxY({ speed = 0.25, maxShift = 48, startAt = 320 }: Opts = {}) {
  const [y, setY] = useState(0);
  const [reached, setReached] = useState(false);
  const ticking = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        const raw = (typeof window !== "undefined" ? window.scrollY : 0) - startAt;
        const pos = Math.max(0, Math.min(raw * speed, maxShift));
        setY(pos);
        setReached(pos >= maxShift - 0.5);
        ticking.current = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [speed, maxShift, startAt]);

  return { y, reached, maxShift };
}
