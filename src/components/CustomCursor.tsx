"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = ref.current!;
    const desktop = matchMedia(
      "(min-width: 960px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)",
    );

    function hide() {
      ring.hidden = true;
      document.documentElement.removeAttribute("data-pointer");
    }

    function move(event: PointerEvent) {
      const target = event.target;
      if (!desktop.matches || event.pointerType !== "mouse" ||
          !(target instanceof Element) || target.closest("dialog, input, textarea, [contenteditable]")) {
        hide();
        return;
      }
      const interactive = !!target.closest("button, a, summary, .heat[data-level][title]");
      const state = event.buttons ? "pressed" : interactive ? "link" : "default";
      const root = document.documentElement;
      if (root.dataset.pointer !== state) root.dataset.pointer = state;
      ring.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      ring.hidden = false;
    }

    const events = ["pointermove", "pointerdown", "pointerup"] as const;
    events.forEach(name => window.addEventListener(name, move));
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    window.addEventListener("keydown", hide);
    desktop.addEventListener("change", hide);
    return () => {
      events.forEach(name => window.removeEventListener(name, move));
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      window.removeEventListener("keydown", hide);
      desktop.removeEventListener("change", hide);
      hide();
    };
  }, []);

  return <div ref={ref} className="pointer-ring" aria-hidden="true" hidden />;
}
