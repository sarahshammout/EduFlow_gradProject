import AppLayout from "@/layouts/AppLayout";
import { STUDENTS, GANTT_PHASES } from "@/data/mockData";
import { useLocation } from "wouter";
import { Users, FileCheck, Clock, ChevronRight, AlertTriangle } from "lucide-react";

export default function SupervisorDashboard() {
  const [, setLocation] = useLocation();

  const pendingReviews = GANTT_PHASES.filter((p) => p.submission?.status === "Pending Review").length;
  const needsRevision = GANTT_PHASES.filter((p) => p.submission?.status === "Needs Revision").length;
  const approved = GANTT_PHASES.filter((p) => p.submission?.status === "Approved").length;

  const recentActivity = [
    { student: "Omar Hassan", action: "Submitted Phase 3 – Requirements Engineering", time: "2 hours ago", type: "submission" },
    { student: "Fatima Al-Rashid", action: "Resubmitted Phase 2 – Literature Review", time: "1 day ago", type: "resubmission" },
    { student: "Nour Al-Din", action: "Submitted Phase 1 – Topic Selection", time: "3 days ago", type: "submission" },
  ];

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-secondary">Supervisor Dashboard</h1>
          <p className="text-muted-foreground text-sm mt-1">Overview of your students and pending reviews</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Assigned Students", value: STUDENTS.length, icon: <Users className="w-5 h-5" />, color: "text-secondary", bg: "bg-secondary/10", action: () => setLocation("/supervisor/students") },
            { label: "Pending Reviews", value: pendingReviews, icon: <Clock className="w-5 h-5" />, color: "text-orange-500", bg: "bg-orange-50", action: () => setLocation("/supervisor/submissions") },
            { label: "Needs Revision", value: needsRevision, icon: <AlertTriangle className="w-5 h-5" />, color: "text-destructive", bg: "bg-destructive/10", action: () => setLocation("/supervisor/submissions") },
            { label: "Approved", value: approved, icon: <FileCheck className="w-5 h-5" />, color: "text-green-600", bg: "bg-green-50", action: () => {} },
          ].map((s) => (
            <button
              key={s.label}
              data-testid={`stat-${s.label.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={s.action}
              className="bg-white border border-border rounded-xl p-5 text-left hover:shadow-md transition-all"
            >
              <div className={`w-10 h-10 ${s.bg} rounded-lg flex items-center justify-center ${s.color} mb-3`}>
                {s.icon}
              </div>
              <p className="text-2xl font-bold text-foreground">{s.value}</p>
              <p className="text-sm text-muted-foreground mt-0.5">{s.label}</p>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-6">
          {/* Recent activity */}
          <div className="bg-white border border-border rounded-xl p-6">
            <h2 className="font-semibold text-secondary mb-4">Recent Student Activity</h2>
            <div className="space-y-4">
              {recentActivity.map((a, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 text-accent text-sm font-bold">
                    {a.student.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">{a.student}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{a.action}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{a.time}</p>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0 ${
                    a.type === "submission" ? "bg-accent/10 text-accent" : "bg-orange-50 text-orange-600"
                  }`}>
                    {a.type}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick actions + student list preview */}
          <div className="space-y-4">
            <div className="bg-white border border-border rounded-xl p-6">
              <h2 className="font-semibold text-secondary mb-4">Quick Actions</h2>
              <div className="space-y-2">
                {[
                  { label: "View all students", path: "/supervisor/students" },
                  { label: "Review pending submissions", path: "/supervisor/submissions" },
                  { label: "Search for student", path: "/supervisor/search" },
                ].map((action) => (
                  <button
                    key={action.label}
                    data-testid={`quick-action-${action.label.slice(0, 10)}`}
                    onClick={() => setLocation(action.path)}
                    className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors text-sm font-medium text-secondary"
                  >
                    {action.label}
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white border border-border rounded-xl p-6">
              <h2 className="font-semibold text-secondary mb-3">Student Status Overview</h2>
              <div className="space-y-2">
                {STUDENTS.filter((s) => s.role === "graduate").map((s) => (
                  <div key={s.id} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{
                      backgroundColor: s.projectStatus === "On Track" ? "#22C55E" :
                        s.projectStatus === "At Risk" ? "#F59E0B" : "#EF4444"
                    }} />
                    <span className="text-sm text-foreground flex-1">{s.name}</span>
                    <span className="text-xs text-muted-foreground">{s.completionPercentage}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
