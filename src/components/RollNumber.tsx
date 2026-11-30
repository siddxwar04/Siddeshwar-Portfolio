import type { CSSProperties } from "react";

/**
 * A number whose digits roll into place, odometer-style. Server-rendered and CSS-only:
 * each digit keeps its real glyph in the flow (so width never changes) and a strip of
 * 0…n slides over it. Without motion the strip is `display: none` and this is plain text.
 */
export function RollNumber({ value, delayMs = 0 }: { value: string; delayMs?: number }) {
  // "1,200+" → ["1", ",", "2", "0", "0", "+"]: digits one by one, everything else in runs.
  const tokens = value.split(/(\d)/).filter(Boolean);
  const isDigit = (token: string) => /^\d$/.test(token);

  return (
    <>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" style={{ "--roll-delay": `${delayMs}ms` } as CSSProperties}>
        {tokens.map((token, i) => {
          if (!isDigit(token)) return <span key={i}>{token}</span>;
          const digit = Number(token);
          const order = tokens.slice(0, i).filter(isDigit).length;
          return (
            <span
              key={i}
              className="roll-digit"
              style={{ "--digit": digit, "--order": order } as CSSProperties}
            >
              <span className="roll-final">{token}</span>
              <span className="roll-strip">
                {Array.from({ length: digit + 1 }, (_, n) => (
                  <span key={n} style={{ "--n": n } as CSSProperties}>
                    {n}
                  </span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </>
  );
}
