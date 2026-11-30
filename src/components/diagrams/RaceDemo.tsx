"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

/**
 * The Race: an animation of SeatWise's concurrency test.
 *
 * It follows what the real code does (booking.service.js + booking.concurrency.test.js):
 * 20 createReservation() calls ask Postgres to lock the same table row with
 * SELECT … FOR UPDATE. One gets the lock, inserts and commits. The other 19 wait, then
 * re-check, find the table taken and throw ConflictError (HTTP 409). The test then counts
 * rows in the database and expects exactly one.
 *
 * Nothing here talks to a database. The winner is picked at random on each replay to make
 * the point of the test: which request wins changes, how many win does not.
 */

const REQUESTS = 20;
const TEST_URL =
  "https://github.com/siddxwar04/SeatWise/blob/HEAD/apps/api/src/modules/reservations/booking.concurrency.test.js";

type Phase = "idle" | "racing" | "locked" | "released" | "done";

interface Run {
  phase: Phase;
  winner: number;
  /** Per-request delay before it reaches the lock, in ms. The smallest one wins. */
  arrival: number[];
  /** Order in which the losing requests get the lock after the winner commits. */
  rank: number[];
}

const LANES = Array.from({ length: REQUESTS }, (_, i) => i);

/** What the server renders, and what reduced-motion users see: the finished race. */
const FINISHED: Run = {
  phase: "done",
  winner: 12,
  arrival: LANES.map(() => 0),
  rank: LANES.map((i) => i),
};

// Timeline, in ms.
const ARRIVAL_SPREAD = 260;
const TRAVEL = 420;
const COMMIT = 750;
const REJECT_STEP = 45;

// Positions along the track, in % of its width.
const AT_LOCK = 46;
const AT_CHECK = 60;
const AT_COMMIT = 100;

const label = (i: number) => String(i + 1).padStart(2, "0");

/** Lane number, track, result. The result column is narrower on phones. */
const LANE_GRID = "grid grid-cols-[1.75rem_1fr_2.25rem] items-center gap-x-3 sm:grid-cols-[1.75rem_1fr_5.75rem]";

function laneState(run: Run, i: number) {
  const won = i === run.winner;
  switch (run.phase) {
    case "idle":
      return { state: "idle", x: 0, opacity: 0.5, transition: "none" };
    case "racing":
      return {
        state: "racing",
        x: AT_LOCK,
        opacity: 1,
        transition: `transform ${TRAVEL}ms var(--ease-out-expo) ${run.arrival[i]}ms, opacity ${TRAVEL}ms linear`,
      };
    case "locked":
      return won
        ? {
            state: "won",
            x: AT_COMMIT,
            opacity: 1,
            transition: `transform ${COMMIT}ms var(--ease-in-out)`,
          }
        : { state: "waiting", x: AT_LOCK, opacity: 1, transition: "none" };
    default: {
      if (won) return { state: "won", x: AT_COMMIT, opacity: 1, transition: "none" };
      const delay = run.rank[i] * REJECT_STEP;
      return {
        state: "lost",
        x: AT_CHECK,
        opacity: 0.28,
        transition: `transform 260ms var(--ease-out-expo) ${delay}ms, opacity 260ms linear ${delay}ms`,
      };
    }
  }
}

function statusText(run: Run) {
  const winner = label(run.winner);
  switch (run.phase) {
    case "idle":
      return "Twenty guests press Reserve on the same table, for the same 19:00 slot.";
    case "racing":
      return "All 20 transactions ask Postgres to lock the same table row.";
    case "locked":
      return `Request ${winner} got the lock. It inserts its booking. The other 19 wait.`;
    case "released":
      return "Commit. The lock is released. Each waiting request re-checks and finds the table taken.";
    default:
      return `Request ${winner}: 201 Created. The other 19: 409 Conflict. One row in the database.`;
  }
}

const assertions = [
  { code: "expect(fulfilled).toHaveLength(1)", note: "one booking went through" },
  { code: "expect(rejected).toHaveLength(CONCURRENCY - 1)", note: "19 rejections, each a ConflictError" },
  { code: "expect(rows).toHaveLength(1)", note: "counted in the database, not just the responses" },
];

export function RaceDemo() {
  const [run, setRun] = useState<Run>(FINISHED);
  const lanes = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  const play = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current.length = 0;

    const arrival = LANES.map(() => Math.round(Math.random() * ARRIVAL_SPREAD));
    const winner = arrival.indexOf(Math.min(...arrival));
    const losers = LANES.filter((i) => i !== winner).sort((a, b) => arrival[a] - arrival[b]);
    const rank = LANES.map((i) => Math.max(0, losers.indexOf(i)));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRun({ phase: "done", winner, arrival, rank });
      return;
    }

    setRun({ phase: "idle", winner, arrival, rank });
    let t = 60;
    const at = (delay: number, phase: Phase) => {
      t += delay;
      timers.current.push(window.setTimeout(() => setRun((r) => ({ ...r, phase })), t));
    };
    at(0, "racing");
    at(ARRIVAL_SPREAD + TRAVEL, "locked");
    at(COMMIT + 150, "released");
    at((REQUESTS - 1) * REJECT_STEP + 400, "done");
  }, []);

  // Play once, the first time most of the lanes are on screen.
  useEffect(() => {
    const el = lanes.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        play();
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    const pending = timers.current;
    return () => {
      io.disconnect();
      pending.forEach((id) => window.clearTimeout(id));
    };
  }, [play]);

  const running = run.phase !== "done";
  const settled = run.phase === "released" || run.phase === "done";
  const lockHeld = run.phase === "locked";

  return (
    <figure className="border border-bg/15 p-5 sm:col-span-2 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-4">
        <div>
          <h4 className="font-label text-xs tracking-[0.2em] text-accent">THE RACE</h4>
          <p className="mt-3 font-display text-2xl leading-tight font-medium tracking-tight text-bg sm:text-3xl">
            20 requests. One table. Same instant.
          </p>
        </div>
        <button
          type="button"
          onClick={play}
          className="min-h-11 rounded-full border border-bg/30 px-5 font-label text-xs tracking-widest text-bg/80 transition-colors hover:border-accent hover:text-accent"
        >
          {running ? "RESTART" : "RUN IT AGAIN"}
        </button>
      </div>

      {/* The lanes are a picture; the sentence below them carries the same story as text. */}
      <div ref={lanes} aria-hidden="true" className="mt-8 font-label text-xs">
        <div className={`${LANE_GRID} pb-2 text-bg/60`}>
          <span />
          <span className="relative h-4">
            <span className="absolute left-0 hidden sm:block">REQUESTS</span>
            <span className={`absolute left-1/2 -translate-x-1/2 ${lockHeld ? "text-accent" : ""}`}>
              LOCK
            </span>
            <span className="absolute right-0">COMMIT</span>
          </span>
          <span className="hidden text-right sm:block">RESULT</span>
        </div>

        {LANES.map((i) => {
          const lane = laneState(run, i);
          const won = lane.state === "won";
          const lost = lane.state === "lost";
          const delay = lost ? run.rank[i] * REJECT_STEP : 0;
          return (
            <div key={i} className={`${LANE_GRID} h-4`}>
              <span className={won ? "text-accent" : "text-bg/60"}>{label(i)}</span>
              <span className="relative h-full overflow-x-clip">
                <span className="absolute inset-x-0 top-1/2 h-px bg-bg/10" />
                <span
                  className={`absolute inset-y-0 left-1/2 w-px ${lockHeld ? "bg-accent" : "bg-bg/25"}`}
                />
                <span
                  data-state={lane.state}
                  className="lane-dot absolute inset-y-0 left-0 w-[calc(100%-6px)]"
                  style={{
                    transform: `translateX(${lane.x}%)`,
                    opacity: lane.opacity,
                    transition: lane.transition,
                  }}
                >
                  <span
                    className={`absolute top-1/2 left-0 h-1.5 w-1.5 -translate-y-1/2 rounded-full ${
                      won ? "bg-accent" : "bg-bg"
                    }`}
                  />
                </span>
              </span>
              <span
                className={`text-right transition-opacity duration-300 ${won ? "text-accent" : "text-bg/60"}`}
                style={
                  {
                    opacity: settled && (won || lost) ? 1 : 0,
                    transitionDelay: `${delay}ms`,
                  } as CSSProperties
                }
              >
                {won ? (
                  <>
                    201<span className="hidden sm:inline"> CREATED</span>
                  </>
                ) : (
                  "409"
                )}
              </span>
            </div>
          );
        })}
      </div>

      <p
        aria-live="polite"
        aria-busy={running}
        className="mt-6 min-h-[4.5rem] max-w-[60ch] text-base leading-relaxed text-bg/80 sm:min-h-[3.25rem]"
      >
        {statusText(run)}
      </p>

      <ul className="mt-4 space-y-2 border-t border-bg/15 pt-5 font-label text-xs leading-relaxed">
        {assertions.map((a, i) => (
          <li key={a.code} className="grid grid-cols-[1rem_1fr] items-baseline gap-x-2">
            <span
              aria-hidden="true"
              className="text-accent transition-opacity duration-300"
              style={{ opacity: run.phase === "done" ? 1 : 0.2, transitionDelay: `${i * 120}ms` }}
            >
              ✓
            </span>
            <span className="flex flex-wrap gap-x-3">
              <code className="text-bg [overflow-wrap:anywhere]">{a.code}</code>
              <span className="text-bg/60">{a.note}</span>
            </span>
          </li>
        ))}
      </ul>

      <figcaption className="mt-6 max-w-[68ch] text-sm leading-relaxed text-bg/70">
        An animation of the three assertions above, from{" "}
        <a
          href={TEST_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-bg underline decoration-bg/30 underline-offset-4 hover:text-accent hover:decoration-accent"
        >
          booking.concurrency.test.js
        </a>
        , which runs against a real Postgres database in CI. Each replay picks a different winner. The
        count never changes. A Postgres exclusion constraint sits behind the lock as a second line of
        defence.
      </figcaption>
    </figure>
  );
}
