import { useState, useEffect, useRef } from "react";
import AppLayout from "@/layouts/AppLayout";
import { STUDY_SESSIONS, COURSES } from "@/data/mockData";
import { Play, Pause, Square, Clock, BookOpen } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type TimerState = "idle" | "running" | "paused";

export default function Timer() {
  const { toast } = useToast();
  const [timerState, setTimerState] = useState<TimerState>("idle");
  const [elapsed, setElapsed] = useState(0);
  const [selectedCourse, setSelectedCourse] = useState(COURSES[0]);
  const [sessions, setSessions] = useState(STUDY_SESSIONS);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (timerState === "running") {
      intervalRef.current = setInterval(() => setElapsed((e) => e + 1), 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [timerState]);

  const format = (secs: number) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const handleStart = () => setTimerState("running");
  const handlePause = () => setTimerState("paused");

  const handleStop = () => {
    if (elapsed > 0) {
      const minutes = Math.max(1, Math.round(elapsed / 60));
      setSessions((prev) => [
        {
          id: `ss${Date.now()}`,
          course: selectedCourse,
          duration: minutes,
          date: new Date().toISOString().split("T")[0],
        },
        ...prev,
      ]);
      toast({
        title: "Study session saved",
        description: `${format(elapsed)} recorded for ${selectedCourse}.`,
      });
    }
    setTimerState("idle");
    setElapsed(0);
  };

  const totalToday = sessions
    .filter((s) => s.date === new Date().toISOString().split("T")[0])
    .reduce((sum, s) => sum + s.duration, 0);

  const phaseProgress = Math.min((elapsed / (25 * 60)) * 100, 100);
  const circumference = 2 * Math.PI * 70;
  const offset = circumference - (phaseProgress / 100) * circumference;

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-secondary">Study Timer</h1>
          <p className="text-muted-foreground text-sm mt-1">Track focused study sessions with your Pomodoro-style timer</p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Today", value: `${Math.floor(totalToday / 60)}h ${totalToday % 60}m`, icon: <Clock className="w-4 h-4" /> },
            { label: "Sessions Today", value: sessions.filter((s) => s.date === new Date().toISOString().split("T")[0]).length, icon: <BookOpen className="w-4 h-4" /> },
            { label: "Total This Week", value: `${Math.floor(sessions.reduce((a, s) => a + s.duration, 0) / 60)}h`, icon: <Clock className="w-4 h-4" /> },
          ].map((stat) => (
            <div key={stat.label} className="bg-white border border-border rounded-xl p-5 flex items-center gap-4">
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center text-accent">
                {stat.icon}
              </div>
              <div>
                <p className="text-xl font-bold text-secondary">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white border border-border rounded-xl p-10 flex flex-col items-center gap-8">
          {/* Course selector */}
          {timerState === "idle" && (
            <div className="w-full max-w-xs">
              <label className="block text-sm font-medium text-muted-foreground mb-2 text-center">Study Subject</label>
              <select
                data-testid="select-timer-course"
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                className="w-full px-4 py-2.5 border border-border rounded-lg text-sm text-center focus:outline-none focus:ring-2 focus:ring-ring bg-white font-medium text-secondary"
              >
                {COURSES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          )}

          {timerState !== "idle" && (
            <div className="text-sm font-medium text-accent">{selectedCourse}</div>
          )}

          {/* Timer ring */}
          <div className="relative">
            <svg width={180} height={180} className="rotate-[-90deg]">
              <circle cx={90} cy={90} r={70} fill="none" stroke="#E2E8F0" strokeWidth={10} />
              <circle
                cx={90} cy={90} r={70} fill="none"
                stroke="#6C4FBF" strokeWidth={10}
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                strokeLinecap="round"
                style={{ transition: timerState === "running" ? "stroke-dashoffset 1s linear" : "none" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span
                data-testid="text-timer-display"
                className={`text-4xl font-bold tabular-nums text-secondary ${timerState === "running" ? "timer-running" : ""}`}
              >
                {format(elapsed)}
              </span>
              <span className="text-xs text-muted-foreground mt-1 uppercase tracking-wide">
                {timerState === "idle" ? "Ready" : timerState === "running" ? "Focusing" : "Paused"}
              </span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4">
            {timerState === "idle" && (
              <button
                data-testid="button-start-timer"
                onClick={handleStart}
                className="flex items-center gap-2 px-8 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-accent transition-colors text-sm"
              >
                <Play className="w-5 h-5 fill-white" />
                Start Session
              </button>
            )}
            {timerState === "running" && (
              <>
                <button
                  data-testid="button-pause-timer"
                  onClick={handlePause}
                  className="flex items-center gap-2 px-6 py-3 bg-muted text-secondary font-semibold rounded-xl hover:bg-border transition-colors text-sm"
                >
                  <Pause className="w-5 h-5" />
                  Pause
                </button>
                <button
                  data-testid="button-stop-timer"
                  onClick={handleStop}
                  className="flex items-center gap-2 px-6 py-3 bg-destructive text-white font-semibold rounded-xl hover:bg-destructive/90 transition-colors text-sm"
                >
                  <Square className="w-4 h-4 fill-white" />
                  Stop & Save
                </button>
              </>
            )}
            {timerState === "paused" && (
              <>
                <button
                  data-testid="button-resume-timer"
                  onClick={handleStart}
                  className="flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-accent transition-colors text-sm"
                >
                  <Play className="w-5 h-5 fill-white" />
                  Resume
                </button>
                <button
                  data-testid="button-stop-timer"
                  onClick={handleStop}
                  className="flex items-center gap-2 px-6 py-3 bg-destructive text-white font-semibold rounded-xl hover:bg-destructive/90 transition-colors text-sm"
                >
                  <Square className="w-4 h-4 fill-white" />
                  Stop & Save
                </button>
              </>
            )}
          </div>

          {timerState !== "idle" && (
            <p className="text-xs text-muted-foreground">Target: 25 minutes (Pomodoro)</p>
          )}
        </div>

        {/* Session log */}
        <div className="bg-white border border-border rounded-xl p-6">
          <h2 className="font-semibold text-secondary mb-4">Session Log</h2>
          {sessions.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground text-sm">No sessions recorded yet</div>
          ) : (
            <div className="space-y-2">
              {sessions.slice(0, 8).map((s) => (
                <div
                  key={s.id}
                  data-testid={`session-row-${s.id}`}
                  className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted transition-colors"
                >
                  <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
                    <BookOpen className="w-4 h-4 text-accent" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{s.course}</p>
                    <p className="text-xs text-muted-foreground">{s.date}</p>
                  </div>
                  <span className="text-sm font-semibold text-secondary">{s.duration}m</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
