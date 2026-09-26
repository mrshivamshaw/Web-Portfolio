"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type Seg = { t: string; c?: "bin" | "flag" | "str" | "dim" };
type Scenario = {
  id: string;
  label: string;
  cwd: string;
  cmd: Seg[];
  steps: string[];
  result: { title: string; tone: "ok" | "accent"; lines: [string, string][] };
};

/** Illustrative sessions based on real projects — edit freely. */
const SCENARIOS: Scenario[] = [
  {
    id: "deploy",
    label: "deploy",
    cwd: "~/prompt-to-deploy",
    cmd: [
      { t: "shivam deploy", c: "bin" },
      { t: " --prompt ", c: "flag" },
      { t: '"task manager with auth + payments"', c: "str" },
    ],
    steps: [
      "Parsing prompt with LLM",
      "Generating MERN scaffold",
      "Building Docker image",
      "Routing tenant subdomain via Traefik",
      "Health check",
    ],
    result: {
      title: "live",
      tone: "ok",
      lines: [
        ["url", "task-mgr.apps.example.dev"],
        ["status", "200 OK"],
        ["runtime", "isolated container"],
        ["router", "traefik · tls"],
      ],
    },
  },
  {
    id: "rag",
    label: "aiquerynet",
    cwd: "~/aiquerynet",
    cmd: [
      { t: "aiquery ask", c: "bin" },
      { t: " --voice ", c: "flag" },
      { t: '"top customers by revenue this quarter?"', c: "str" },
    ],
    steps: [
      "Transcribing voice → text",
      "Retrieving schema context",
      "Generating SQL with LLM",
      "Validating query against guardrails",
      "Executing on read replica",
    ],
    result: {
      title: "answer",
      tone: "accent",
      lines: [
        ["sql", "SELECT name, SUM(amount) …"],
        ["tables", "orders, customers"],
        ["mode", "read-only"],
        ["reply", "summarised in plain English"],
      ],
    },
  },
  {
    id: "salesforce",
    label: "salesforce",
    cwd: "~/keysight/crm",
    cmd: [
      { t: "sf project deploy start", c: "bin" },
      { t: " --target-org ", c: "flag" },
      { t: "uat", c: "str" },
      { t: " --test-level ", c: "flag" },
      { t: "RunLocalTests", c: "str" },
    ],
    steps: [
      "Validating metadata (Apex · LWC · Flows)",
      "Running Apex test classes",
      "Checking AI-content guardrail policies",
      "Jenkins pipeline: promote to UAT",
    ],
    result: {
      title: "deployed",
      tone: "ok",
      lines: [
        ["org", "uat"],
        ["tests", "all passing"],
        ["pipeline", "jenkins · sf cli"],
        ["status", "Succeeded"],
      ],
    },
  },
];

const SPIN = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
const segClass: Record<NonNullable<Seg["c"]>, string> = {
  bin: "text-fg font-medium",
  flag: "text-muted",
  str: "text-emerald-600 dark:text-emerald-400",
  dim: "text-muted",
};

type Phase = { typed: number; step: number; stepDone: boolean; result: boolean };
const cmdText = (s: Scenario) => s.cmd.map((x) => x.t).join("");
const finished = (s: Scenario): Phase => ({ typed: cmdText(s).length, step: s.steps.length, stepDone: true, result: true });

export function TerminalStrip() {
  const reduce = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>({ typed: 0, step: -1, stepDone: false, result: false });
  const [spin, setSpin] = useState(0);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const token = useRef(0);
  /** Invalidates any in-flight animation loop. */
  const cancel = useCallback(() => {
    token.current += 1;
  }, []);

  const sc = SCENARIOS[idx];

  // start/stop when the strip enters/leaves the viewport
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const run = useCallback(async (start: number) => {
    const my = ++token.current;
    const alive = () => token.current === my;
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
    let i = start;
    while (alive()) {
      const s = SCENARIOS[i];
      const text = cmdText(s);
      setIdx(i);
      setPhase({ typed: 0, step: -1, stepDone: false, result: false });
      await sleep(500);
      for (let c = 1; c <= text.length && alive(); c++) {
        setPhase((p) => ({ ...p, typed: c }));
        await sleep(22 + Math.random() * 38);
      }
      await sleep(380);
      for (let j = 0; j < s.steps.length && alive(); j++) {
        setPhase((p) => ({ ...p, step: j, stepDone: false }));
        await sleep(520 + Math.random() * 520);
        setPhase((p) => ({ ...p, stepDone: true }));
        await sleep(120);
      }
      if (!alive()) return;
      setPhase((p) => ({ ...p, step: s.steps.length, result: true }));
      await sleep(4200);
      i = (i + 1) % SCENARIOS.length;
    }
  }, []);

  useEffect(() => {
    if (reduce) {
      cancel();
      setPhase(finished(SCENARIOS[idx]));
      return;
    }
    if (visible) run(idx);
    else cancel(); // pause offscreen
    return cancel;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, reduce, run]);

  // spinner only ticks while a step is running
  const running = !reduce && phase.step >= 0 && phase.step < sc.steps.length && !phase.stepDone;
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setSpin((s) => (s + 1) % SPIN.length), 80);
    return () => clearInterval(t);
  }, [running]);

  const select = (i: number) => {
    if (reduce) {
      setIdx(i);
      setPhase(finished(SCENARIOS[i]));
    } else run(i);
  };

  // render the typed prefix of the command, keeping syntax colours per segment
  let remaining = phase.typed;
  const typedCmd = sc.cmd.map((seg, k) => {
    const shown = seg.t.slice(0, Math.max(0, remaining));
    remaining -= seg.t.length;
    return shown ? (
      <span key={k} className={seg.c ? segClass[seg.c] : undefined}>
        {shown}
      </span>
    ) : null;
  });
  const typing = phase.typed < cmdText(sc).length;

  return (
    <section ref={ref} aria-label="Animated terminal demo of recent work" className="border-y border-line bg-card/50">
      {/* window bar */}
      <div className="border-b border-line">
        <div className="container-x flex h-11 items-center gap-4">
          <span className="flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </span>
          <div className="flex items-center gap-1 overflow-x-auto" role="group" aria-label="Terminal sessions">
            {SCENARIOS.map((s, i) => (
              <button
                key={s.id}
                onClick={() => select(i)}
                aria-pressed={i === idx}
                className={`relative whitespace-nowrap rounded-md px-2.5 py-1 font-mono text-xs transition-colors ${
                  i === idx ? "text-fg" : "text-muted hover:text-fg"
                }`}
              >
                {i + 1}:{s.label}
                {i === idx && (
                  <motion.span layoutId="term-tab" className="absolute inset-x-2 bottom-0 h-px bg-accent" transition={{ duration: 0.3 }} />
                )}
              </button>
            ))}
          </div>
          <span className="label ml-auto hidden sm:inline">shivam@dev — zsh</span>
        </div>
      </div>

      {/* panes */}
      <div className="container-x grid md:grid-cols-[1.45fr_1fr]">
        <div className="h-[250px] overflow-hidden py-6 pr-6 font-mono text-[12.5px] leading-7 md:h-[236px] md:border-r md:border-line md:text-[13.5px]">
          <div className="break-words">
            <span className="text-accent">❯</span> <span className="text-muted">{sc.cwd}</span> {typedCmd}
            {typing && <span className="ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] animate-pulse bg-fg/80" aria-hidden />}
          </div>
          {sc.steps.map((st, j) => {
            if (j > phase.step) return null;
            const done = j < phase.step || (j === phase.step && phase.stepDone);
            return (
              <motion.div
                key={`${sc.id}-${j}`}
                initial={reduce ? false : { opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25 }}
                className="flex items-center gap-3"
              >
                <span className={`w-3 text-center ${done ? "text-emerald-600 dark:text-emerald-400" : "text-accent"}`}>
                  {done ? "✓" : SPIN[spin]}
                </span>
                <span className={done ? "text-muted" : "text-fg"}>{st}</span>
              </motion.div>
            );
          })}
        </div>

        <div className="relative h-[190px] overflow-hidden border-t border-line py-6 font-mono text-[12.5px] leading-7 md:h-[236px] md:border-t-0 md:pl-8 md:text-[13.5px]">
          <div className="label mb-2">output</div>
          <AnimatePresence mode="wait">
            {phase.result ? (
              <motion.div
                key={`${sc.id}-result`}
                initial={reduce ? false : "hidden"}
                animate="show"
                exit={{ opacity: 0 }}
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
              >
                <motion.div
                  variants={{ hidden: { opacity: 0, y: 6 }, show: { opacity: 1, y: 0 } }}
                  className="mb-1 flex items-center gap-2 font-sans text-base font-semibold"
                >
                  <span className={`h-2 w-2 rounded-full ${sc.result.tone === "ok" ? "bg-emerald-500" : "bg-accent"}`} />
                  {sc.result.title}
                </motion.div>
                {sc.result.lines.map(([k, v]) => (
                  <motion.div
                    key={k}
                    variants={{ hidden: { opacity: 0, y: 6 }, show: { opacity: 1, y: 0 } }}
                    className="flex gap-4"
                  >
                    <span className="w-16 shrink-0 text-muted">{k}</span>
                    <span className="truncate text-fg">{v}</span>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div key="waiting" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-muted">
                <span className="animate-pulse">waiting for process…</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
