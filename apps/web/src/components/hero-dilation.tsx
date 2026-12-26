"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Dictionary } from "@/app/[lang]/dictionaries";

// A nod to the film the hero's black hole comes from: a small instrument readout by the hole.
// Two clocks run from the moment the page opens: the visitor's own, and Earth's at Miller's
// planet's rate, where one hour is seven years. Beside them the signal dot keeps tapping a word
// in Morse. Held under the pointer, it opens one more line: a robot's settings.
//
// Three things it answers, for whoever finds them:
//   · a click on the little ship orbiting the hole: the docking spin, 68 RPM, shows for a while;
//   · Earth's clock passing 23 years, 4 months and 8 days (about 3 h 20 min with the tab open):
//     a note for the one who stayed behind on the ship while that went by;
//   · typing "tars" anywhere on the page: humor goes from 75% to 60% (and back), and is kept.

const HONESTY = 90; // percent
const HUMOR = 75;
const HUMOR_LOWERED = 60;
const HUMOR_KEY = "abyssus:humor";
const DOCK_RPM = 68;
const DOCK_NOTICE = 6500; // ms, as long as the ship spins
const ROMILLY = (23 * 365.25 + (4 * 365.25) / 12 + 8) * 86400; // Earth seconds
const ROMILLY_NOTICE = 12000; // ms

// Humor lives in localStorage, so a lowered setting outlasts the visit.
const humorStore = {
  subscribe(change: () => void) {
    window.addEventListener("abyssus:humor", change);
    return () => window.removeEventListener("abyssus:humor", change);
  },
  get: () =>
    window.localStorage.getItem(HUMOR_KEY) === String(HUMOR_LOWERED) ? HUMOR_LOWERED : HUMOR,
  server: () => HUMOR,
  toggle() {
    window.localStorage.setItem(
      HUMOR_KEY,
      String(humorStore.get() === HUMOR ? HUMOR_LOWERED : HUMOR),
    );
    window.dispatchEvent(new Event("abyssus:humor"));
  },
};

const DILATION = (7 * 365.25 * 24 * 3600) / 3600; // Earth seconds per second here
const MORSE: Record<string, string> = {
  a: ".-",
  b: "-...",
  c: "-.-.",
  d: "-..",
  e: ".",
  f: "..-.",
  g: "--.",
  h: "....",
  i: "..",
  j: ".---",
  k: "-.-",
  l: ".-..",
  m: "--",
  n: "-.",
  o: "---",
  p: ".--.",
  q: "--.-",
  r: ".-.",
  s: "...",
  t: "-",
  u: "..-",
  v: "...-",
  w: ".--",
  x: "-..-",
  y: "-.--",
  z: "--..",
};
const UNIT = 220; // ms, one Morse dot

// On and off durations, in units, for a word: dot 1, dash 3, gap in a letter 1, between letters 3, then a long rest.
function morseTimeline(word: string) {
  const steps: { on: boolean; units: number }[] = [];
  for (const letter of word.toLowerCase()) {
    const code = MORSE[letter];
    if (!code) continue;
    for (const mark of code)
      steps.push({ on: true, units: mark === "." ? 1 : 3 }, { on: false, units: 1 });
    steps[steps.length - 1].units = 3;
  }
  if (steps.length) steps[steps.length - 1].units = 10;
  return steps;
}

const pad = (n: number, width = 2) => String(Math.floor(n)).padStart(width, "0");

function formatHere(s: number) {
  return `${pad(s / 3600)}:${pad((s / 60) % 60)}:${pad(s % 60)}`;
}

function formatEarth(s: number) {
  const e = s * DILATION;
  const years = e / (365.25 * 86400);
  const days = (e % (365.25 * 86400)) / 86400;
  const hours = (e % 86400) / 3600;
  return `${pad(years)}y ${pad(days, 3)}d ${pad(hours)}h`;
}

export function HeroDilation({
  copy,
  className,
}: {
  copy: Dictionary["hero"]["dilation"];
  className?: string;
}) {
  const [elapsed, setElapsed] = useState(0);
  const [notice, setNotice] = useState<string | null>(null);
  const humor = useSyncExternalStore(humorStore.subscribe, humorStore.get, humorStore.server);
  const [open, setOpen] = useState(false); // the robot's line, held open after a change
  const dot = useRef<HTMLSpanElement>(null);
  const noticeTimer = useRef(0);

  const show = (text: string, ms: number) => {
    setNotice(text);
    window.clearTimeout(noticeTimer.current);
    noticeTimer.current = window.setTimeout(() => setNotice(null), ms);
  };

  // Notices: the ship docking, and Romilly's wait.
  useEffect(() => {
    const timer = noticeTimer;
    const onDock = () => show(`${copy.docking} ${DOCK_RPM} RPM`, DOCK_NOTICE);
    const onRomilly = () => show(copy.romilly, ROMILLY_NOTICE);
    window.addEventListener("abyssus:dock", onDock);
    window.addEventListener("abyssus:romilly", onRomilly);
    return () => {
      window.removeEventListener("abyssus:dock", onDock);
      window.removeEventListener("abyssus:romilly", onRomilly);
      window.clearTimeout(timer.current);
    };
  }, [copy.docking, copy.romilly]);

  // "tars", typed outside a form field, turns humor down, or back up.
  useEffect(() => {
    let typed = "";
    let closeTimer = 0;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target;
      if (
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        (target instanceof Element && target.closest("input, textarea, select, [contenteditable]"))
      )
        return;
      typed = (typed + e.key.toLowerCase()).slice(-4);
      if (typed !== "tars") return;
      typed = "";
      humorStore.toggle();
      setOpen(true);
      window.clearTimeout(closeTimer);
      closeTimer = window.setTimeout(() => setOpen(false), 4000);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(closeTimer);
    };
  }, []);

  // Clocks: about ten updates a second, enough to watch Earth's hours spin. Romilly's wait, once.
  useEffect(() => {
    const start = performance.now();
    let romilly = false;
    const id = window.setInterval(() => {
      const s = (performance.now() - start) / 1000;
      setElapsed(s);
      if (!romilly && s * DILATION >= ROMILLY) {
        romilly = true;
        window.dispatchEvent(new Event("abyssus:romilly"));
      }
    }, 100);
    return () => window.clearInterval(id);
  }, []);

  // The dot taps the word out, over and over; held lit under reduced motion.
  useEffect(() => {
    const el = dot.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const steps = morseTimeline(copy.morse);
    let i = 0;
    let timer = 0;
    const tick = () => {
      const step = steps[i];
      el.style.opacity = step.on ? "1" : "0.18";
      i = (i + 1) % steps.length;
      timer = window.setTimeout(tick, step.units * UNIT);
    };
    tick();
    return () => window.clearTimeout(timer);
  }, [copy.morse]);

  return (
    <div aria-hidden="true" className={`group text-right ${className ?? ""}`}>
      <div className="text-ink flex items-center justify-end gap-2">
        <span ref={dot} className="bg-clay size-1.5 rounded-full transition-opacity duration-75" />
        <span>{copy.name}</span>
      </div>
      <p className={`mt-1 ${notice ? "text-clay" : "text-ink/60"}`}>{notice ?? copy.rule}</p>
      <dl className="mt-2 grid grid-cols-[auto_auto] justify-end gap-x-3 gap-y-0.5 tabular-nums">
        <dt className="text-ink/60">{copy.here}</dt>
        <dd className="text-ink">{formatHere(elapsed)}</dd>
        <dt className="text-ink/60">{copy.earth}</dt>
        <dd className="text-ink">{formatEarth(elapsed)}</dd>
      </dl>
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-out group-hover:grid-rows-[1fr] ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden">
          <p className="text-ink/60 pt-1">
            {copy.honesty} <span className="text-ink">{HONESTY}%</span> · {copy.humor}{" "}
            <span className="text-ink">{humor}%</span>
          </p>
        </div>
      </div>
    </div>
  );
}
