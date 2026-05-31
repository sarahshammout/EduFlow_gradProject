import AppLayout from "@/layouts/AppLayout";
import { STUDENTS } from "@/data/mockData";
import { useLocation } from "wouter";
import { FileText, RefreshCw, ChevronRight, Bell } from "lucide-react";

const SV_NOTIFICATIONS = [
  { id: "svn1", type: "submission", student: "Omar Hassan", studentId: "s1", message: "Submitted Phase 3 – Requirements Engineering for review", time: "2 hours ago", read: false },
  { id: "svn2", type: "resubmission", student: "Fatima Al-Rashid", studentId: "s2", message: "Resubmitted Phase 2 – Literature Review with revisions", time: "1 day ago", read: false },
  { id: "svn3", type: "submission", student: "Nour Al-Din", studentId: "s4", message: "Submitted Phase 1 – Topic Selection for first review", time: "3 days ago", read: true },
  { id: "svn4", type: "submission", student: "Omar Hassan", studentId: "s1", message: "Submitted Phase 2 – Literature Review (Final)", time: "2 weeks ago", read: true },
];

export default function SupervisorNotifications() {
  const [, setLocation] = useLocation();
  const unread = SV_NOTIFICATIONS.filter((n) => !n.read).length;

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-secondary">Notifications</h1>
          <p className="text-muted-foreground text-sm mt-1">
            {unread > 0 ? `${unread} new submissions requiring your attention` : "All caught up!"}
          </p>
        </div>

        {SV_NOTIFICATIONS.length === 0 ? (
          <div className="bg-white border border-border rounded-xl p-16 text-center">
            <div className="w-14 h-14 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Bell className="w-7 h-7 text-muted-foreground" />
            </div>
            <p className="font-semibold text-secondary">No notifications</p>
          </div>
        ) : (
          <div className="space-y-2">
            {SV_NOTIFICATIONS.map((n) => {
              const student = STUDENTS.find((s) => s.id === n.studentId);
              return (
                <button
                  key={n.id}
                  data-testid={`sv-notification-${n.id}`}
                  onClick={() => setLocation(`/supervisor/submissions/${n.studentId}`)}
                  className={`w-full bg-white border border-border rounded-xl p-5 flex items-start gap-4 hover:shadow-sm transition-all text-left ${
                    !n.read ? "border-l-4 border-l-accent" : ""
                  }`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    n.type === "resubmission" ? "bg-orange-50" : "bg-accent/10"
                  }`}>
                    {n.type === "resubmission"
                      ? <RefreshCw className="w-5 h-5 text-orange-500" />
                      : <FileText className="w-5 h-5 text-accent" />
                    }
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-semibold text-sm text-secondary">{n.student}</p>
                      {!n.read && <span className="w-2 h-2 rounded-full bg-accent" />}
                    </div>
                    <p className="text-sm text-muted-foreground">{n.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">{n.time}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0 ${
                      n.type === "resubmission" ? "bg-orange-50 text-orange-600" : "bg-accent/10 text-accent"
                    }`}>
                      {n.type}
                    </span>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
