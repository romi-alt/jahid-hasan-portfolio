"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

type Props = { text: string; label: string; copiedLabel?: string; className?: string };

/** Copies text to the clipboard and announces the result to screen readers. */
export function CopyButton({ text, label, copiedLabel = "Copied", className = "" }: Props) {
  const [state, setState] = useState<"idle" | "done" | "error">("idle");
  useEffect(() => {
    if (state === "idle") return;
    const t = setTimeout(() => setState("idle"), 2200);
    return () => clearTimeout(t);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("done");
    } catch {
      setState("error");
    }
  }

  return (
    <button type="button" onClick={copy} className={`inline-flex items-center gap-2 ${className}`} data-state={state}>
      {state === "done" ? <Check aria-hidden className="h-4 w-4 text-leaf" /> : <Copy aria-hidden className="h-4 w-4" />}
      <span>{state === "done" ? copiedLabel : state === "error" ? "Copy failed — select the text manually" : label}</span>
      <span role="status" aria-live="polite" className="sr-only">{state === "done" ? `${copiedLabel}` : ""}</span>
    </button>
  );
}
