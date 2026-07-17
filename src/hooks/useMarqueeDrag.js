import { useEffect, useRef } from "react";

/**
 * Auto-scrolling marquee that the user can grab and drag/swipe anytime.
 * Dragging pauses the auto-scroll immediately; after `idleDelay` ms of
 * no interaction, auto-scroll resumes on its own.
 *
 * Position is tracked in a float ref (`posRef`) instead of reading back
 * `el.scrollLeft` each frame — the DOM property rounds to an integer,
 * so a sub-pixel speed like 0.4 would otherwise get truncated to 0
 * every frame and the marquee would never move.
 */
export default function useMarqueeDrag({ speed = 0.4, idleDelay = 2500 } = {}) {
  const trackRef = useRef(null);
  const posRef = useRef(0);
  const dragInfo = useRef({ dragging: false, startX: 0, startScroll: 0, distance: 0 });
  const pausedRef = useRef(false);
  const resumeTimerRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    posRef.current = el.scrollLeft;

    const tick = () => {
      if (!pausedRef.current && !dragInfo.current.dragging) {
        const half = el.scrollWidth / 2;
        posRef.current += speed;
        if (half > 0 && posRef.current >= half) posRef.current -= half;
        el.scrollLeft = posRef.current;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    const scheduleResume = () => {
      clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = setTimeout(() => {
        pausedRef.current = false;
      }, idleDelay);
    };

    const startDrag = (x) => {
      dragInfo.current = { dragging: true, startX: x, startScroll: el.scrollLeft, distance: 0 };
      pausedRef.current = true;
      clearTimeout(resumeTimerRef.current);
    };
    const moveDrag = (x) => {
      const d = dragInfo.current;
      if (!d.dragging) return;
      const delta = x - d.startX;
      d.distance = Math.max(d.distance, Math.abs(delta));
      el.scrollLeft = d.startScroll - delta;
    };
    const endDrag = () => {
      if (!dragInfo.current.dragging) return;
      dragInfo.current.dragging = false;
      const half = el.scrollWidth / 2;
      if (half > 0) {
        if (el.scrollLeft >= half) el.scrollLeft -= half;
        if (el.scrollLeft < 0) el.scrollLeft += half;
      }
      posRef.current = el.scrollLeft; // resync the float tracker to wherever the drag left off
      scheduleResume();
    };

    const onMouseDown = (e) => startDrag(e.clientX);
    const onMouseMove = (e) => e.buttons === 1 && moveDrag(e.clientX);
    const onMouseUp = endDrag;
    const onTouchStart = (e) => startDrag(e.touches[0].clientX);
    const onTouchMove = (e) => moveDrag(e.touches[0].clientX);
    const onTouchEnd = endDrag;
    const onWheel = () => {
      pausedRef.current = true;
      posRef.current = el.scrollLeft;
      scheduleResume();
    };

    el.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: true });
    el.addEventListener("touchend", onTouchEnd);
    el.addEventListener("wheel", onWheel, { passive: true });

    return () => {
      cancelAnimationFrame(rafRef.current);
      clearTimeout(resumeTimerRef.current);
      el.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("wheel", onWheel);
    };
  }, [speed, idleDelay]);

  const wasDragged = () => dragInfo.current.distance > 6;

  return { trackRef, wasDragged };
}