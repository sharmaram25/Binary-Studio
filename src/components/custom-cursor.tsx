"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

type Point = {
  x: number;
  y: number;
};

const INTERACTIVE_SELECTOR =
  "a[href], button, [role='button'], input, textarea, select, summary, label, [data-cursor='interactive']";

const CURSOR_IMAGE_SRC =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAwklEQVR4nN3ToU5CYRgG4GdKMDDIBmchcwlSiJjtNrN6D1QKGxt34D14CcrgFiSxUT0Q+BzbCQbCOXi+4ru99X3C/3/81zxjik4WsEfgE9cZQPzqF/qZQGCLu0wgUOAhEwgc8JIJRNkJLjKBwBuuMoHAO7qZQGCFm0wgsK57K3WBqHsrcWa/cZ8JBD4ygKJ87OPXHf4VWGKOV4zQw2WV0SrADK26Y1WAHR6bGD4FbDDQcHbl+AK3TY8f84Qx2hnjjeYHQdOp1CTCH/MAAAAASUVORK5CYII=";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<Point>({ x: -100, y: -100 });
  const currentRef = useRef<Point>({ x: -100, y: -100 });
  const velocityRef = useRef<Point>({ x: 0, y: 0 });
  const frameRef = useRef<number | null>(null);
  const isVisibleRef = useRef(false);
  const isHoveringRef = useRef(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const hoveringPointer = window.matchMedia("(hover: hover)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const enabled = finePointer.matches && hoveringPointer.matches;
    const cursor = cursorRef.current;

    document.documentElement.classList.remove("site-cursor-hidden");

    if (!cursor || !enabled) {
      return () => {
        document.documentElement.classList.remove("site-cursor-hidden");
      };
    }

    document.documentElement.classList.add("site-cursor-hidden");

    const applyState = () => {
      cursor.style.setProperty("--cursor-x", `${currentRef.current.x}px`);
      cursor.style.setProperty("--cursor-y", `${currentRef.current.y}px`);

      const speed = Math.hypot(velocityRef.current.x, velocityRef.current.y);
      const scale = isVisibleRef.current ? 1 + Math.min(speed / 120, 0.16) : 1;
      const tilt = Math.max(-8, Math.min(8, velocityRef.current.x * 0.12));

      cursor.style.setProperty("--cursor-scale", scale.toFixed(3));
      cursor.style.setProperty("--cursor-tilt", `${tilt.toFixed(2)}deg`);
    };

    const step = () => {
      if (reducedMotion.matches) {
        currentRef.current = { ...targetRef.current };
        velocityRef.current = { x: 0, y: 0 };
        applyState();
        frameRef.current = null;
        return;
      }

      const dx = targetRef.current.x - currentRef.current.x;
      const dy = targetRef.current.y - currentRef.current.y;

      velocityRef.current.x = (velocityRef.current.x + dx * 0.16) * 0.68;
      velocityRef.current.y = (velocityRef.current.y + dy * 0.16) * 0.68;
      currentRef.current.x += velocityRef.current.x;
      currentRef.current.y += velocityRef.current.y;
      applyState();

      const hasSettled = Math.abs(dx) < 0.08 && Math.abs(dy) < 0.08;

      if (!hasSettled) {
        frameRef.current = window.requestAnimationFrame(step);
        return;
      }

      currentRef.current = { ...targetRef.current };
      velocityRef.current = { x: 0, y: 0 };
      applyState();
      frameRef.current = null;
    };

    const startAnimation = () => {
      if (frameRef.current !== null) {
        return;
      }

      frameRef.current = window.requestAnimationFrame(step);
    };

    const handlePointerMove = (event: PointerEvent) => {
      targetRef.current = { x: event.clientX, y: event.clientY };
      isVisibleRef.current = true;
      cursor.classList.add("is-visible");

      const target = event.target;
      const isInteractive = target instanceof Element ? Boolean(target.closest(INTERACTIVE_SELECTOR)) : false;

      if (isInteractive !== isHoveringRef.current) {
        isHoveringRef.current = isInteractive;
        cursor.dataset.hovered = isInteractive ? "true" : "false";
      }

      if (reducedMotion.matches) {
        currentRef.current = { ...targetRef.current };
        velocityRef.current = { x: 0, y: 0 };
        applyState();
        return;
      }

      startAnimation();
    };

    const handlePointerLeave = () => {
      isVisibleRef.current = false;
      isHoveringRef.current = false;
      cursor.classList.remove("is-visible");
      cursor.dataset.hovered = "false";
    };

    const handleWindowBlur = () => {
      isVisibleRef.current = false;
      isHoveringRef.current = false;
      cursor.classList.remove("is-visible");
      cursor.dataset.hovered = "false";
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        handleWindowBlur();
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("blur", handleWindowBlur);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.documentElement.classList.remove("site-cursor-hidden");
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("blur", handleWindowBlur);
      document.removeEventListener("visibilitychange", handleVisibilityChange);

      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="custom-cursor"
      data-hovered="false"
      aria-hidden="true"
    >
      <Image
        className="custom-cursor__pointer"
        src={CURSOR_IMAGE_SRC}
        alt=""
        aria-hidden="true"
        width={24}
        height={24}
        unoptimized
        priority={false}
      />
    </div>
  );
}