import AppLayout from "@/layouts/AppLayout";
import { GANTT_PHASES } from "@/data/mockData";
import { useLocation } from "wouter";
import { MessageSquare, ChevronRight, Bell } from "lucide-react";

export default function GraduateNotifications() {
  const [, setLocation] = useLocation();

  const feedbackNotifications = GANTT_PHASES
    .filter((p) => p.feedback)
    .map((p) => ({
      phaseId: p.id,
      phaseName: p.name,
      supervisor: p.feedback!.supervisorName,
      date: p.feedback!.date,
      comment: p.feedback!.comment,
      status: p.submission?.status,
    }));

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-secondary">Project Notifications</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Feedback and updates from your supervisor on your graduation project
          </p>
        </div>

        {feedbackNotifications.length === 0 ? (
          <div className="bg-white border border-border rounded-xl p-16 text-center">
            <div className="w-14 h-14 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Bell className="w-7 h-7 text-muted-foreground" />
            </div>
            <p className="font-semibold text-secondary">No feedback yet</p>
            <p className="text-muted-foreground text-sm mt-1">
              Supervisor feedback will appear here when they review your submissions
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {feedbackNotifications.map((n) => (
              <button
                key={n.phaseId}
                data-testid={`feedback-notification-${n.phaseId}`}
                onClick={() => setLocation(`/graduate/project/phase/${n.phaseId}`)}
                className="w-full bg-white border border-border rounded-xl p-6 hover:shadow-md transition-all text-left border-l-4 border-l-accent"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="w-5 h-5 text-accent" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono text-muted-foreground bg-muted px-2 py-0.5 rounded">
                        Phase {n.phaseId}
                      </span>
                      {n.status && (
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${
                          n.status === "Approved"
                            ? "bg-green-50 text-green-700 border-green-200"
                            : n.status === "Needs Revision"
                            ? "bg-destructive/10 text-destructive border-destructive/20"
                            : "bg-yellow-50 text-yellow-700 border-yellow-200"
                        }`}>
                          {n.status}
                        </span>
                      )}
                    </div>
                    <p className="font-semibold text-sm text-secondary mb-1">{n.phaseName}</p>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{n.comment}</p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="font-medium text-secondary">{n.supervisor}</span>
                      <span>·</span>
                      <span>{n.date}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-1" />
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
