"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { nav, site } from "@/data/content";

interface Command {
  id: string;
  group: string;
  label: string;
  run: () => void;
}

function goTo(hash: string) {
  document.querySelector(hash)?.scrollIntoView({ block: "start" });
  history.replaceState(null, "", hash);
}

function openTab(href: string) {
  window.open(href, "_blank", "noopener,noreferrer");
}

const commands: Command[] = [
  ...nav.map((item) => ({
    id: `go-${item.href}`,
    group: "Go to",
    label: item.label,
    run: () => goTo(item.href),
  })),
  ...site.projects.map((project) => ({
    id: `project-${project.id}`,
    group: "Case study",
    label: project.title,
    run: () => window.dispatchEvent(new CustomEvent("project:open", { detail: project.id })),
  })),
  {
    id: "resume",
    group: "Open",
    label: "Resume (PDF)",
    run: () => openTab(site.resume.href),
  },
  ...site.socials.map((social) => ({
    id: `social-${social.label}`,
    group: "Open",
    label: social.label,
    run: () => openTab(social.href),
  })),
  {
    id: "copy-email",
    group: "Contact",
    label: `Copy email: ${site.contact.email}`,
    run: () => void navigator.clipboard?.writeText(site.contact.email),
  },
  {
    id: "send-email",
    group: "Contact",
    label: "Write an email",
    run: () => {
      window.location.href = `mailto:${site.contact.email}`;
    },
  },
];

/**
 * Keyboard-first navigation (Ctrl/⌘ K). Loaded on demand by CommandPaletteLoader, so none
 * of this ships in the initial bundle. Follows the ARIA combobox-with-listbox pattern:
 * focus stays in the input, arrow keys move the active option, Enter runs it.
 */
export function CommandPalette({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const listId = useId();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => `${c.group} ${c.label}`.toLowerCase().includes(q));
  }, [query]);
  const active = Math.min(index, Math.max(0, results.length - 1));

  // Focus the input, lock page scroll, and hand focus back on close.
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    input.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      previous?.focus?.({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [active]);

  function run(command: Command | undefined) {
    if (!command) return;
    onClose();
    // Let the dialog unmount (and release the scroll lock) before navigating.
    requestAnimationFrame(command.run);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex(results.length ? (active + 1) % results.length : 0);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex(results.length ? (active - 1 + results.length) % results.length : 0);
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(results[active]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "Tab") {
      // The input is the only focusable control; keep focus inside the dialog.
      e.preventDefault();
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onKeyDown={onKeyDown}
      className="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[14vh]"
    >
      <div className="palette-backdrop absolute inset-0 bg-ink/70" onClick={onClose} />

      <div className="palette-panel relative w-full max-w-xl border border-ink/25 bg-bg text-ink">
        <div className="flex items-center gap-3 border-b border-ink/15 px-5 py-4">
          <span aria-hidden="true" className="font-label text-sm text-accent-ink">
            &gt;
          </span>
          <input
            ref={input}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={results[active] ? `${listId}-${results[active].id}` : undefined}
            aria-autocomplete="list"
            aria-label="Search sections, case studies and links"
            placeholder="Jump to a section, case study or link"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIndex(0);
            }}
            autoComplete="off"
            spellCheck={false}
            className="palette-input w-full bg-transparent font-display text-xl text-ink placeholder:text-ink-soft"
          />
          <kbd className="hidden rounded border border-ink/20 px-2 py-1 font-label text-xs text-ink-soft sm:block">
            ESC
          </kbd>
        </div>

        <ul
          ref={list}
          id={listId}
          role="listbox"
          aria-label="Results"
          className="max-h-[50vh] overflow-y-auto overscroll-contain py-2"
        >
          {results.length === 0 && (
            <li role="presentation" className="px-5 py-4 text-base text-ink-soft">
              Nothing matches &ldquo;{query}&rdquo;.
            </li>
          )}
          {results.map((command, i) => {
            const selected = i === active;
            return (
              <li
                key={command.id}
                id={`${listId}-${command.id}`}
                role="option"
                aria-selected={selected}
                onMouseMove={() => setIndex(i)}
                onClick={() => run(command)}
                className={`flex cursor-pointer items-baseline justify-between gap-6 px-5 py-2.5 ${
                  selected ? "bg-ink text-bg" : "text-ink"
                }`}
              >
                <span className="font-display text-lg font-medium tracking-tight">{command.label}</span>
                <span
                  className={`shrink-0 font-label text-xs tracking-[0.12em] ${
                    selected ? "text-accent" : "text-ink-soft"
                  }`}
                >
                  {command.group.toUpperCase()}
                </span>
              </li>
            );
          })}
        </ul>

        <p className="flex gap-5 border-t border-ink/15 px-5 py-3 font-label text-xs text-ink-soft">
          <span>↑↓ MOVE</span>
          <span>↵ OPEN</span>
          <span>ESC CLOSE</span>
        </p>
      </div>
    </div>
  );
}
