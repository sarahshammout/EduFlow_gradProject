import AppLayout from "@/layouts/AppLayout";
import { GANTT_PHASES, GanttPhase } from "@/data/mockData";
import { useLocation } from "wouter";

const TOTAL_WEEKS = 20;

const PHASE_COLORS: Record<string, { bar: string; text: string; badge: string }> = {
  completed: { bar: "#22C55E", text: "text-green-700", badge: "bg-green-50 text-green-700 border-green-200" },
  "in-progress": { bar: "#6C4FBF", text: "text-accent", badge: "bg-accent/10 text-accent border-accent/20" },
  upcoming: { bar: "rgba(27,42,107,0.4)", text: "text-secondary/60", badge: "bg-secondary/10 text-secondary/60 border-secondary/20" },
  blocked: { bar: "#EF4444", text: "text-destructive", badge: "bg-destructive/10 text-destructive border-destructive/20" },
};

const STATUS_PROJECT = {
  "On Track": { bg: "bg-green-50", text: "text-green-700", border: "border-green-200" },
  "At Risk": { bg: "bg-orange-50", text: "text-orange-700", border: "border-orange-200" },
  "Delayed": { bg: "bg-destructive/10", text: "text-destructive", border: "border-destructive/20" },
};

function ProgressRing({ percent }: { percent: number }) {
  const r = 36;
  const circ = 2 * Math.PI * r;
  const offset = circ - (percent / 100) * circ;
  return (
    <div className="relative w-24 h-24">
      <svg width={96} height={96} className="rotate-[-90deg]">
        <circle cx={48} cy={48} r={r} fill="none" stroke="#E2E8F0" strokeWidth={8} />
        <circle
          cx={48} cy={48} r={r} fill="none"
          stroke="#6C4FBF" strokeWidth={8}
          strokeDasharray={circ} strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xl font-bold text-secondary">{percent}%</span>
        <span className="text-[10px] text-muted-foreground uppercase tracking-wide">done</span>
      </div>
    </div>
  );
}

export default function ProjectDashboard() {
  const [, setLocation] = useLocation();
  const today = new Date();
  const semesterStart = new Date("2026-02-01");
  const currentWeek = Math.ceil((today.getTime() - semesterStart.getTime()) / (7 * 24 * 60 * 60 * 1000));
  const currentWeekClamped = Math.max(1, Math.min(TOTAL_WEEKS, currentWeek));

  const completedCount = GANTT_PHASES.filter((p) => p.status === "completed").length;
  const inProgressCount = GANTT_PHASES.filter((p) => p.status === "in-progress").length;
  const upcomingCount = GANTT_PHASES.filter((p) => p.status === "upcoming").length;
  const blockedCount = GANTT_PHASES.filter((p) => p.status === "blocked").length;
  const overallPct = Math.round((completedCount / GANTT_PHASES.length) * 100);

  const projectStatus = overallPct >= 40 ? "On Track" : overallPct >= 20 ? "At Risk" : "Delayed";
  const statusConfig = STATUS_PROJECT[projectStatus];

  const weekLabels = Array.from({ length: TOTAL_WEEKS }, (_, i) => `W${i + 1}`);

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white border border-border rounded-xl p-6">
          <div className="flex items-start justify-between gap-6">
            <div className="flex items-center gap-6">
              <ProgressRing percent={overallPct} />
              <div>
                <h1 className="text-2xl font-bold text-secondary">Smart Campus Navigation System</h1>
                <p className="text-muted-foreground text-sm mt-1">Supervised by Dr. Layla Nasser · Computer Science Department</p>
                <div className="flex items-center gap-3 mt-3">
                  <span
                    data-testid="badge-project-status"
                    className={`text-sm font-semibold px-3 py-1 rounded-full border ${statusConfig.bg} ${statusConfig.text} ${statusConfig.border}`}
                  >
                    {projectStatus}
                  </span>
                  <span className="text-sm text-muted-foreground">Semester: Feb – Jun 2026</span>
                  <span className="text-sm text-muted-foreground">Week {currentWeekClamped} of {TOTAL_WEEKS}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Gantt Chart */}
        <div className="bg-white border border-border rounded-xl p-6 overflow-x-auto">
          <h2 className="font-semibold text-secondary mb-5">Project Timeline</h2>
          <div style={{ minWidth: "700px" }}>
            {/* Week header */}
            <div className="flex gap-0 mb-2 pl-52">
              {weekLabels.map((w, i) => (
                <div
                  key={w}
                  className={`text-center text-[9px] flex-1 font-mono text-muted-foreground ${
                    i + 1 === currentWeekClamped ? "text-warning font-bold" : ""
                  }`}
                >
                  {i % 2 === 0 ? w : ""}
                </div>
              ))}
            </div>

            {/* Phase rows */}
            <div className="space-y-1.5">
              {GANTT_PHASES.map((phase) => {
                const colors = PHASE_COLORS[phase.status];
                const left = ((phase.startWeek - 1) / TOTAL_WEEKS) * 100;
                const width = ((phase.endWeek - phase.startWeek) / TOTAL_WEEKS) * 100;
                const todayLeft = ((currentWeekClamped - 1) / TOTAL_WEEKS) * 100;

                return (
                  <div key={phase.id} className="flex items-center gap-0">
                    {/* Phase label */}
                    <div className="w-52 flex-shrink-0 pr-3 flex items-center gap-2">
                      <span className="text-xs text-muted-foreground font-mono w-4">P{phase.id}</span>
                      <span className="text-xs font-medium text-secondary truncate">{phase.name.split("&")[0].trim()}</span>
                    </div>

                    {/* Bar area */}
                    <div className="flex-1 relative h-8 bg-muted/30 rounded-md overflow-visible">
                      {/* Today marker */}
                      <div
                        className="absolute top-0 bottom-0 w-px z-10"
                        style={{
                          left: `${todayLeft}%`,
                          borderLeft: "2px dashed #F59E0B",
                        }}
                      />

                      {/* Phase bar */}
                      <button
                        data-testid={`gantt-bar-phase-${phase.id}`}
                        onClick={() => setLocation(`/graduate/project/phase/${phase.id}`)}
                        className={`absolute top-1 bottom-1 rounded-md cursor-pointer group transition-all hover:brightness-110 hover:shadow-md flex items-center px-2 gap-1.5 ${
                          phase.status === "in-progress" ? "gantt-pulse" : ""
                        }`}
                        style={{
                          left: `${left}%`,
                          width: `${Math.max(width, 3)}%`,
                          backgroundColor: colors.bar,
                        }}
                        title={`${phase.name} (Click to view details)`}
                      >
                        <span className="text-white text-[9px] font-semibold truncate leading-none">
                          {phase.status === "in-progress" ? `● ${phase.name}` : phase.name}
                        </span>
                        {width > 8 && (
                          <span className="text-white/70 text-[9px] ml-auto flex-shrink-0">›</span>
                        )}
                      </button>

                      {/* Status badge */}
                      <span
                        className={`absolute -right-1 top-1/2 -translate-y-1/2 translate-x-full ml-1 text-[9px] font-medium px-1.5 py-0.5 rounded border ${colors.badge} hidden group-hover:flex`}
                      >
                        {phase.status}
                      </span>
                    </div>

                    {/* Status label */}
                    <div className="w-24 flex-shrink-0 pl-3">
                      <span className={`text-[10px] font-medium capitalize ${colors.text}`}>
                        {phase.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Today marker label */}
            <div className="pl-52 relative mt-1">
              <div
                className="absolute text-[9px] text-warning font-bold flex items-center gap-0.5"
                style={{ left: `calc(52px + ${((currentWeekClamped - 1) / TOTAL_WEEKS) * 100}% * (100% - 52px) / 100)` }}
              >
                Today
              </div>
            </div>
          </div>
        </div>

        {/* Summary counts */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Completed", count: completedCount, color: "border-l-green-500", text: "text-green-700", bg: "bg-green-50" },
            { label: "In Progress", count: inProgressCount, color: "border-l-accent", text: "text-accent", bg: "bg-accent/5" },
            { label: "Upcoming", count: upcomingCount, color: "border-l-secondary/40", text: "text-secondary", bg: "bg-secondary/5" },
            { label: "Blocked", count: blockedCount, color: "border-l-destructive", text: "text-destructive", bg: "bg-destructive/5" },
          ].map((s) => (
            <div key={s.label} className={`bg-white border border-border border-l-4 ${s.color} rounded-xl p-5`}>
              <p className={`text-3xl font-bold ${s.text}`}>{s.count}</p>
              <p className="text-sm text-muted-foreground mt-1">{s.label} Phases</p>
            </div>
          ))}
        </div>

        {/* Phase grid quick nav */}
        <div className="bg-white border border-border rounded-xl p-6">
          <h2 className="font-semibold text-secondary mb-4">Phase Overview — Click to view details</h2>
          <div className="grid grid-cols-4 gap-3">
            {GANTT_PHASES.map((phase) => {
              const colors = PHASE_COLORS[phase.status];
              return (
                <button
                  key={phase.id}
                  data-testid={`phase-card-${phase.id}`}
                  onClick={() => setLocation(`/graduate/project/phase/${phase.id}`)}
                  className="flex flex-col gap-2 p-4 border border-border rounded-xl hover:shadow-md hover:border-accent/40 transition-all text-left"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground font-mono">Phase {phase.id}</span>
                    <span className={`w-2.5 h-2.5 rounded-full`} style={{ backgroundColor: PHASE_COLORS[phase.status].bar }} />
                  </div>
                  <p className="text-sm font-medium text-secondary leading-snug">{phase.name}</p>
                  <span className={`text-[10px] font-medium capitalize px-2 py-0.5 rounded-full border w-fit ${colors.badge}`}>
                    {phase.status}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
