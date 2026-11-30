import { useEffect, useRef, type RefObject } from "react";

export interface VisibleLoopOptions {
  enabled?: boolean;
}

export function useVisibleLoop(
  ref: RefObject<HTMLElement | null>,
  onFrame: (dt: number) => void,
  options: VisibleLoopOptions = {},
): void {
  const { enabled = true } = options;
  const frameCallbackRef = useRef(onFrame);
  frameCallbackRef.current = onFrame;

  useEffect(() => {
    if (!enabled) return;
    const el = ref.current;
    if (!el) return;

    let rafId = 0;
    let isVisible = true;
    let lastTime = 0;

    const stop = (): void => {
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastTime = 0;
    };

    const tick = (now: number): void => {
      if (!isVisible || document.visibilityState !== "visible") {
        stop();
        return;
      }
      const dt =
        lastTime > 0
          ? Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000))
          : 1 / 60;
      lastTime = now;
      frameCallbackRef.current(dt);
      rafId = requestAnimationFrame(tick);
    };

    const start = (): void => {
      if (rafId !== 0) return;
      if (!isVisible || document.visibilityState !== "visible") return;
      lastTime = 0;
      rafId = requestAnimationFrame(tick);
    };

    const handleVisibilityChange = (): void => {
      if (document.visibilityState === "visible") {
        start();
      } else {
        stop();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          isVisible = Boolean(entry?.isIntersecting);
          if (isVisible) {
            start();
          } else {
            stop();
          }
        },
        { threshold: 0.01 },
      );
      observer.observe(el);
    }

    start();

    return () => {
      stop();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      observer?.disconnect();
    };
  }, [ref, enabled]);
}
