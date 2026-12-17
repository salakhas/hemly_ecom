import { useEffect, useRef } from "react";

export function useClickOutside(ref, handler, enabled = true) {
  const handlerRef = useRef(handler);
  useEffect(() => {
    handlerRef.current = handler;
  });

  useEffect(() => {
    if (!enabled) return;

    const listener = (event) => {
      const el = ref.current;
      if (!el || el.contains(event.target)) return; // click was inside
      handlerRef.current(event);
    };

    document.addEventListener("pointerdown", listener);
    return () => document.removeEventListener("pointerdown", listener);
  }, [ref, enabled]);
}
