import { useEffect, useState } from "react";
import type { BjorkTone } from "./liquid-text-core-palette";

function readDocumentTone(): BjorkTone {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export function useBjorkTone(explicitTone?: BjorkTone): BjorkTone {
  const [docTone, setDocTone] = useState<BjorkTone>(readDocumentTone);

  useEffect(() => {
    if (explicitTone) return;
    if (typeof document === "undefined") return;

    const sync = (): void => {
      setDocTone(readDocumentTone());
    };

    sync();

    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, [explicitTone]);

  return explicitTone ?? docTone;
}
