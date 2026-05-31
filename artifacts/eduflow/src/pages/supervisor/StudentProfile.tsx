import AppLayout from "@/layouts/AppLayout";
import { STUDENTS, GANTT_PHASES } from "@/data/mockData";
import { useLocation, useParams } from "wouter";
import { ArrowLeft, Mail, ExternalLink } from "lucide-react";

const STATUS_COLORS: Record<string, string> = {
  "On Track": "bg-green-50 text-green-700 border-green-200",
  "At Risk": "bg-orange-50 text-orange-700 border-orange-200",
  "Delayed": "bg-destructive/10 text-destructive border-destructive/20",
};

const PHASE_COLORS: Record<string, string> = {
  completed: "#22C55E",
  "in-progress": "#6C4FBF",
  upcoming: "rgba(27,42,107,0.3)",
  blocked: "#EF4444",
};

export default function StudentProfile() {
  const [, setLocation] = useLocation();
  const params = useParams<{ id: string }>();
  const student = STUDENTS.find((s) => s.id === params.id);

  if (!student) {
    return (
      <AppLayout>
        <div className="text-center py-20">
          <p className="text-muted-foreground">Student not found</p>
          <button onClick={() => setLocation("/supervisor/students")} className="mt-4 text-accent hover:underline">
            Back to Students
          </button>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <button
            data-testid="button-back-students"
            onClick={() => setLocation("/supervisor/students")}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Students
          </button>

          <div className="bg-white border border-border rounded-xl p-6 flex items-start gap-6">
            <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
              {student.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-secondary">{student.name}</h1>
              <div className="flex items-center gap-3 mt-1">
                <span className={`text-xs px-2.5 py-0.5 rounded-full border font-medium ${
                  student.role === "graduate" ? "bg-primary/10 text-primary border-primary/20" : "bg-muted text-muted-foreground border-border"
                }`}>
                  {student.role === "graduate" ? "Graduate Student" : "Student"}
                </span>
                <span className="text-sm text-muted-foreground flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5" />
                  {student.email}
                </span>
                <span className="text-sm text-muted-foreground">@{student.username}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Last active: {student.lastActivity}</p>
            </div>
          </div>
        </div>

        {student.role === "graduate" && student.projectTitle && (
          <div className="bg-white border border-border rounded-xl p-6 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="font-semibold text-secondary">Graduation Project</h2>
                <p className="text-xl font-bold text-secondary mt-1">{student.projectTitle}</p>
              </div>
              <div className="flex items-center gap-3">
                {student.projectStatus && (
                  <span className={`text-sm font-medium px-3 py-1 rounded-full border ${STATUS_COLORS[student.projectStatus]}`}>
                    {student.projectStatus}
                  </span>
                )}
                <button
                  data-testid="button-view-full-gantt"
                  onClick={() => setLocation("/graduate/project")}
                  className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm hover:bg-muted transition-colors text-secondary"
                >
                  <ExternalLink className="w-4 h-4" />
                  View Full Gantt
                </button>
              </div>
            </div>

            {/* Mini Gantt */}
            <div className="border border-border rounded-xl p-4 bg-background">
              <p className="text-xs font-medium text-muted-foreground mb-3 uppercase tracking-wide">Project Timeline Summary</p>
              <div className="space-y-1.5">
                {GANTT_PHASES.map((phase) => {
                  const w = ((phase.endWeek - phase.startWeek) / 20) * 100;
                  const l = ((phase.startWeek - 1) / 20) * 100;
                  return (
                    <div key={phase.id} className="flex items-center gap-2">
                      <span className="text-[10px] text-muted-foreground w-6 font-mono">P{phase.id}</span>
                      <div className="flex-1 h-3 bg-muted rounded-sm overflow-hidden relative">
                        <div
                          className="absolute h-full rounded-sm"
                          style={{
                            left: `${l}%`,
                            width: `${Math.max(w, 2)}%`,
                            backgroundColor: PHASE_COLORS[phase.status],
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-between mt-2 text-[9px] text-muted-foreground">
                <span>Week 1</span><span>Week 10</span><span>Week 20</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Overall Completion</span>
              <span className="font-bold text-secondary">{student.completionPercentage}%</span>
            </div>
            <div className="h-2.5 bg-muted rounded-full overflow-hidden">
              <div className="h-full rounded-full bg-accent" style={{ width: `${student.completionPercentage}%` }} />
            </div>
          </div>
        )}

        <div className="bg-white border border-border rounded-xl p-6">
          <h2 className="font-semibold text-secondary mb-4">Quick Actions</h2>
          <div className="flex gap-3">
            <button
              data-testid="button-review-submission"
              onClick={() => setLocation(`/supervisor/submissions/${student.id}`)}
              className="flex-1 py-2.5 bg-primary text-white rounded-lg text-sm font-medium hover:bg-accent transition-colors"
            >
              Review Latest Submission
            </button>
            <button
              data-testid="button-send-feedback"
              onClick={() => setLocation(`/supervisor/submissions/${student.id}`)}
              className="flex-1 py-2.5 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors text-secondary"
            >
              Provide Feedback
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
