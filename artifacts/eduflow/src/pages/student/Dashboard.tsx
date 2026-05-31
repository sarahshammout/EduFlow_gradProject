import AppLayout from "@/layouts/AppLayout";
import { useAuth } from "@/contexts/AuthContext";
import { TASKS, STUDY_SESSIONS, NOTIFICATIONS, COURSE_PROGRESS, AI_SUGGESTIONS } from "@/data/mockData";
import { CheckSquare, Clock, Flame, Brain, TrendingUp, AlertCircle } from "lucide-react";
import { useLocation } from "wouter";

function ProgressRing({ percent, size = 80 }: { percent: number; size?: number }) {
  const r = size / 2 - 8;
  const circ = 2 * Math.PI * r;
  const offset = circ - (percent / 100) * circ;
  return (
    <svg width={size} height={size} className="rotate-[-90deg]">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#E2E8F0" strokeWidth={8} />
      <circle
        cx={size / 2} cy={size / 2} r={r} fill="none"
        stroke="#6C4FBF" strokeWidth={8}
        strokeDasharray={circ} strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 0.8s ease" }}
      />
    </svg>
  );
}

export default function StudentDashboard() {
  const { currentUser } = useAuth();
  const [, setLocation] = useLocation();

  const pendingTasks = TASKS.filter((t) => t.status !== "completed");
  const completedTasks = TASKS.filter((t) => t.status === "completed");
  const overallProgress = Math.round((completedTasks.length / TASKS.length) * 100);
  const unreadNotifications = NOTIFICATIONS.filter((n) => !n.read).length;
  const totalStudyMinutes = STUDY_SESSIONS.reduce((s, ss) => s + ss.duration, 0);
  const upcomingDeadlines = TASKS.filter((t) => t.status !== "completed").slice(0, 3);
  const aiTip = AI_SUGGESTIONS[0];

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-secondary">
              Good morning, {currentUser?.name.split(" ")[0]}
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Here's your academic overview for today
            </p>
          </div>
          <div className="text-sm text-muted-foreground bg-white border border-border px-4 py-2 rounded-lg">
            {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-4 gap-4">
          {[
            {
              label: "Pending Tasks",
              value: pendingTasks.length,
              icon: <CheckSquare className="w-5 h-5" />,
              color: "text-primary",
              bg: "bg-primary/10",
              sub: `${completedTasks.length} completed`,
              action: () => setLocation("/student/tasks"),
            },
            {
              label: "Study Time",
              value: `${Math.floor(totalStudyMinutes / 60)}h ${totalStudyMinutes % 60}m`,
              icon: <Clock className="w-5 h-5" />,
              color: "text-accent",
              bg: "bg-accent/10",
              sub: "This week",
              action: () => setLocation("/student/timer"),
            },
            {
              label: "Study Streak",
              value: "5 days",
              icon: <Flame className="w-5 h-5" />,
              color: "text-orange-500",
              bg: "bg-orange-50",
              sub: "Keep it up!",
              action: () => setLocation("/student/progress"),
            },
            {
              label: "Notifications",
              value: unreadNotifications,
              icon: <AlertCircle className="w-5 h-5" />,
              color: "text-destructive",
              bg: "bg-destructive/10",
              sub: "Unread alerts",
              action: () => setLocation("/student/notifications"),
            },
          ].map((stat) => (
            <button
              key={stat.label}
              data-testid={`card-stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={stat.action}
              className="bg-white border border-border rounded-xl p-5 text-left hover:shadow-md transition-all"
            >
              <div className={`w-10 h-10 ${stat.bg} rounded-lg flex items-center justify-center ${stat.color} mb-3`}>
                {stat.icon}
              </div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm font-medium text-secondary mt-0.5">{stat.label}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{stat.sub}</p>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Upcoming deadlines */}
          <div className="col-span-2 bg-white border border-border rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-secondary">Upcoming Deadlines</h2>
              <button
                data-testid="link-view-all-tasks"
                onClick={() => setLocation("/student/tasks")}
                className="text-xs text-accent hover:underline"
              >
                View all
              </button>
            </div>
            <div className="space-y-3">
              {upcomingDeadlines.map((task) => {
                const daysLeft = Math.ceil(
                  (new Date(task.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
                );
                const urgency = daysLeft <= 3 ? "text-destructive" : daysLeft <= 7 ? "text-warning" : "text-muted-foreground";
                return (
                  <div
                    key={task.id}
                    data-testid={`task-item-${task.id}`}
                    className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted transition-colors cursor-pointer"
                    onClick={() => setLocation("/student/tasks")}
                  >
                    <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                      task.priority === "high" ? "bg-destructive" :
                      task.priority === "medium" ? "bg-warning" : "bg-muted-foreground"
                    }`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{task.title}</p>
                      <p className="text-xs text-muted-foreground">{task.course}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className={`text-xs font-medium ${urgency}`}>
                        {daysLeft <= 0 ? "Overdue" : daysLeft === 1 ? "Tomorrow" : `${daysLeft} days`}
                      </p>
                      <p className="text-xs text-muted-foreground">{task.deadline}</p>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0 ${
                      task.status === "in-progress" ? "bg-accent/10 text-accent" : "bg-muted text-muted-foreground"
                    }`}>
                      {task.status}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Progress ring + AI tip */}
          <div className="space-y-4">
            <div className="bg-white border border-border rounded-xl p-6">
              <h2 className="font-semibold text-secondary mb-4">Overall Progress</h2>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <ProgressRing percent={overallProgress} size={80} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-sm font-bold text-secondary">{overallProgress}%</span>
                  </div>
                </div>
                <div className="space-y-2 flex-1">
                  {COURSE_PROGRESS.slice(0, 3).map((cp) => (
                    <div key={cp.course}>
                      <div className="flex justify-between text-xs mb-0.5">
                        <span className="text-muted-foreground truncate">{cp.course}</span>
                        <span className="font-medium text-secondary">{cp.progress}%</span>
                      </div>
                      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-accent"
                          style={{ width: `${cp.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary to-accent text-white rounded-xl p-5">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Brain className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold text-sm mb-1">AI Tip</p>
                  <p className="text-xs text-white/80 leading-relaxed">{aiTip}</p>
                </div>
              </div>
              <button
                data-testid="button-open-ai"
                onClick={() => setLocation("/student/ai")}
                className="mt-4 w-full py-1.5 bg-white/20 hover:bg-white/30 rounded-lg text-xs font-medium transition-colors"
              >
                Open AI Assistant
              </button>
            </div>
          </div>
        </div>

        {/* Study trend */}
        <div className="bg-white border border-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-accent" />
              <h2 className="font-semibold text-secondary">Study Sessions This Week</h2>
            </div>
          </div>
          <div className="flex items-end gap-3 h-24">
            {STUDY_SESSIONS.map((s, i) => {
              const maxDur = Math.max(...STUDY_SESSIONS.map((x) => x.duration));
              const pct = (s.duration / maxDur) * 100;
              return (
                <div key={s.id} className="flex-1 flex flex-col items-center gap-1">
                  <span className="text-xs text-muted-foreground font-medium">{s.duration}m</span>
                  <div className="w-full rounded-t-md bg-accent/20 relative" style={{ height: `${Math.max(pct * 0.7, 10)}px` }}>
                    <div className="absolute bottom-0 w-full rounded-t-md bg-accent" style={{ height: "60%" }} />
                  </div>
                  <span className="text-xs text-muted-foreground">{["Mon", "Tue", "Wed", "Thu", "Fri"][i]}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
