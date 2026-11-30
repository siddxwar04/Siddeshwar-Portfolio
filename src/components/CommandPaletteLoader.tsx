"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// The palette is its own chunk, fetched the first time someone opens it.
const CommandPalette = dynamic(
  () => import("@/components/CommandPalette").then((m) => m.CommandPalette),
  { ssr: false },
);

/** Listens for Ctrl/⌘ K and for the "palette:open" event the header button fires. */
export function CommandPaletteLoader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    }
    const onOpen = () => setOpen(true);
    document.addEventListener("keydown", onKey);
    window.addEventListener("palette:open", onOpen);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("palette:open", onOpen);
    };
  }, []);

  return open ? <CommandPalette onClose={() => setOpen(false)} /> : null;
}
