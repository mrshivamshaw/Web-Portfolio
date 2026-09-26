import type { Project } from "@/data/projects";

const PALETTE = ["#ff6a2b", "#7c5cff", "#10b981", "#0ea5e9", "#f43f5e", "#eab308"];

/** Animated gradient + system-diagram visual for projects that don't have screenshots yet. */
export function GenerativeVisual({ project, index }: { project: Project; index: number }) {
  const c1 = PALETTE[index % PALETTE.length];
  const c2 = PALETTE[(index + 2) % PALETTE.length];
  const nodes = (project.architecture ?? project.stack).slice(0, 5);

  return (
    <div className="absolute inset-0 overflow-hidden bg-bg">
      <div className="blob absolute -left-1/4 -top-1/4 h-3/4 w-3/4 rounded-full opacity-40" style={{ background: c1 }} />
      <div
        className="blob absolute -bottom-1/4 -right-1/4 h-3/4 w-3/4 rounded-full opacity-30"
        style={{ background: c2, animationDelay: "-7s" }}
      />
      <div className="absolute inset-0 [background-image:radial-gradient(var(--line)_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="label absolute left-5 top-5 flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: c1 }} /> System overview
      </div>
      <div className="label absolute bottom-5 right-5">Screenshots soon</div>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {nodes.map((n, i) => (
          <div key={n} className="flex flex-col items-center">
            <span className="rounded-lg border border-line bg-bg/85 px-3.5 py-2 font-mono text-xs text-fg/90 shadow-sm backdrop-blur">
              {n}
            </span>
            {i < nodes.length - 1 && (
              <svg width="2" height="22" aria-hidden className="text-fg/40">
                <line x1="1" y1="0" x2="1" y2="22" stroke="currentColor" strokeWidth="1.5" className="flow-line" />
              </svg>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
