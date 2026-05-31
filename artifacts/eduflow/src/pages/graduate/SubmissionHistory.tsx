import AppLayout from "@/layouts/AppLayout";
import { GANTT_PHASES } from "@/data/mockData";
import { useLocation } from "wouter";
import { FileText, Clock, ChevronRight } from "lucide-react";

const STATUS_COLORS: Record<string, string> = {
  "Approved": "bg-green-50 text-green-700 border-green-200",
  "Needs Revision": "bg-destructive/10 text-destructive border-destructive/20",
  "Pending Review": "bg-yellow-50 text-yellow-700 border-yellow-200",
};

export default function SubmissionHistory() {
  const [, setLocation] = useLocation();
  const submissions = GANTT_PHASES.filter((p) => p.submission);

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-secondary">Submission History</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Complete timeline of all your project submissions across all phases
          </p>
        </div>

        {submissions.length === 0 ? (
          <div className="bg-white border border-border rounded-xl p-16 text-center">
            <div className="w-14 h-14 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="w-7 h-7 text-muted-foreground" />
            </div>
            <p className="font-semibold text-secondary">No submissions yet</p>
            <p className="text-muted-foreground text-sm mt-1">
              Your submission history will appear here after you submit phase deliverables
            </p>
          </div>
        ) : (
          <div className="bg-white border border-border rounded-xl divide-y divide-border">
            {submissions.map((phase, i) => (
              <button
                key={phase.id}
                data-testid={`submission-history-${phase.id}`}
                onClick={() => setLocation(`/graduate/project/phase/${phase.id}`)}
                className="w-full flex items-center gap-5 p-6 hover:bg-muted transition-colors text-left"
              >
                {/* Timeline dot */}
                <div className="relative flex flex-col items-center flex-shrink-0">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    phase.submission?.status === "Approved" ? "bg-green-100" :
                    phase.submission?.status === "Needs Revision" ? "bg-destructive/10" :
                    "bg-yellow-50"
                  }`}>
                    <FileText className={`w-5 h-5 ${
                      phase.submission?.status === "Approved" ? "text-green-600" :
                      phase.submission?.status === "Needs Revision" ? "text-destructive" :
                      "text-yellow-600"
                    }`} />
                  </div>
                  {i < submissions.length - 1 && (
                    <div className="absolute top-10 w-px h-full bg-border -bottom-6" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-xs font-mono text-muted-foreground">Phase {phase.id}</span>
                  </div>
                  <p className="font-semibold text-sm text-secondary">{phase.name}</p>
                  <p className="text-sm text-muted-foreground mt-0.5 truncate">{phase.submission?.filename}</p>
                  <div className="flex items-center gap-1 mt-1.5">
                    <Clock className="w-3 h-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{phase.submission?.timestamp}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${
                    STATUS_COLORS[phase.submission?.status || "Pending Review"]
                  }`}>
                    {phase.submission?.status}
                  </span>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
