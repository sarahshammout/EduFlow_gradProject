import { useState } from "react";
import { useLocation, useParams } from "wouter";
import AppLayout from "@/layouts/AppLayout";
import { GANTT_PHASES } from "@/data/mockData";
import {
  ArrowLeft, Upload, Send, RefreshCw, CheckSquare, Square,
  FileText, Clock, User, AlertCircle, MessageSquare, Activity
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const STATUS_COLORS: Record<string, string> = {
  completed: "bg-green-50 text-green-700 border-green-200",
  "in-progress": "bg-accent/10 text-accent border-accent/20",
  upcoming: "bg-muted text-muted-foreground border-border",
  blocked: "bg-destructive/10 text-destructive border-destructive/20",
};

const SUBMISSION_STATUS_COLORS: Record<string, string> = {
  "Pending Review": "bg-yellow-50 text-yellow-700 border-yellow-200",
  "Approved": "bg-green-50 text-green-700 border-green-200",
  "Needs Revision": "bg-destructive/10 text-destructive border-destructive/20",
};

export default function PhaseDetail() {
  const [, setLocation] = useLocation();
  const params = useParams<{ phaseId: string }>();
  const { toast } = useToast();
  const phaseId = parseInt(params.phaseId || "1");
  const phase = GANTT_PHASES.find((p) => p.id === phaseId);

  const [fileError, setFileError] = useState("");
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [notes, setNotes] = useState("");

  if (!phase) {
    return (
      <AppLayout>
        <div className="text-center py-20">
          <p className="text-muted-foreground">Phase not found</p>
          <button onClick={() => setLocation("/graduate/project")} className="mt-4 text-accent hover:underline">
            Back to Project
          </button>
        </div>
      </AppLayout>
    );
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const allowed = ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
    if (!allowed.includes(file.type)) {
      setFileError("Unsupported file format. Please upload a PDF or DOCX file.");
      setSelectedFile(null);
      return;
    }
    setFileError("");
    setSelectedFile(file.name);
  };

  const handleSubmit = () => {
    if (!selectedFile && !phase.submission) {
      toast({ title: "No file selected", description: "Please upload a file before submitting.", variant: "destructive" });
      return;
    }
    toast({
      title: "Submission received",
      description: `${phase.name} submitted at ${new Date().toLocaleString()}. Your supervisor will review it shortly.`,
    });
    setSelectedFile(null);
    setNotes("");
  };

  const phaseStartDates: Record<number, string> = {
    1: "Feb 01", 2: "Feb 13", 3: "Mar 19", 4: "Apr 15",
    5: "Jun 01", 6: "Jul 01", 7: "Sep 01", 8: "Oct 01",
  };
  const phaseEndDates: Record<number, string> = {
    1: "Feb 12", 2: "Mar 14", 3: "Apr 12", 4: "May 31",
    5: "Jun 28", 6: "Aug 28", 7: "Sep 28", 8: "Oct 19",
  };

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <button
            data-testid="button-back-project"
            onClick={() => setLocation("/graduate/project")}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Project Dashboard
          </button>

          <div className="bg-white border border-border rounded-xl p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-mono text-muted-foreground bg-muted px-2 py-0.5 rounded">Phase {phase.id}</span>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${STATUS_COLORS[phase.status]}`}>
                    {phase.status}
                  </span>
                </div>
                <h1 className="text-2xl font-bold text-secondary">{phase.name}</h1>
                <p className="text-muted-foreground text-sm mt-1">
                  {phaseStartDates[phase.id]} – {phaseEndDates[phase.id]}, 2026
                </p>
              </div>
            </div>

            {/* Phase progress bar */}
            <div className="mt-4">
              <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
                <span>Phase completion</span>
                <span className="font-medium text-accent">
                  {phase.deliverables.filter((d) => d.done).length}/{phase.deliverables.length} deliverables
                </span>
              </div>
              <div className="h-2.5 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${(phase.deliverables.filter((d) => d.done).length / phase.deliverables.length) * 100}%`,
                    backgroundColor: "#6C4FBF",
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 1: Overview */}
        <div className="bg-white border border-border rounded-xl p-6">
          <h2 className="font-semibold text-secondary mb-3 flex items-center gap-2">
            <FileText className="w-4 h-4 text-accent" />
            Phase Overview
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-5">{phase.description}</p>

          <h3 className="text-sm font-semibold text-secondary mb-3">Deliverables Checklist</h3>
          <div className="space-y-2">
            {phase.deliverables.map((d, i) => (
              <div key={i} className="flex items-center gap-3">
                {d.done
                  ? <CheckSquare className="w-4 h-4 flex-shrink-0" style={{ color: "#22C55E" }} />
                  : <Square className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                }
                <span className={`text-sm ${d.done ? "line-through text-muted-foreground" : "text-foreground"}`}>
                  {d.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Submission */}
        <div className="bg-white border border-border rounded-xl p-6">
          <h2 className="font-semibold text-secondary mb-4 flex items-center gap-2">
            <Upload className="w-4 h-4 text-accent" />
            Submission Panel
          </h2>

          {phase.submission && (
            <div className="bg-muted rounded-lg p-4 mb-5 flex items-center gap-4">
              <FileText className="w-8 h-8 text-accent flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{phase.submission.filename}</p>
                <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  Submitted {phase.submission.timestamp}
                </p>
              </div>
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full border flex-shrink-0 ${SUBMISSION_STATUS_COLORS[phase.submission.status]}`}>
                {phase.submission.status}
              </span>
            </div>
          )}

          {/* Upload dropzone */}
          <label
            data-testid="dropzone-upload"
            className={`block border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
              fileError ? "border-destructive/50 bg-destructive/5" : "border-border hover:border-accent/50 hover:bg-accent/5"
            }`}
          >
            <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
            {selectedFile ? (
              <p className="text-sm font-medium text-accent">{selectedFile}</p>
            ) : (
              <>
                <p className="text-sm font-medium text-secondary">
                  {phase.submission ? "Upload new version" : "Drop your file here or click to browse"}
                </p>
                <p className="text-xs text-muted-foreground mt-1">PDF or DOCX files only, max 50MB</p>
              </>
            )}
            <input
              type="file"
              data-testid="input-file-upload"
              accept=".pdf,.docx"
              onChange={handleFileSelect}
              className="hidden"
            />
          </label>

          {fileError && (
            <div
              data-testid="alert-file-error"
              className="flex items-center gap-2 mt-3 p-3 bg-destructive/10 border border-destructive/20 rounded-lg"
            >
              <AlertCircle className="w-4 h-4 text-destructive flex-shrink-0" />
              <p className="text-destructive text-sm">{fileError}</p>
            </div>
          )}

          <div className="mt-4">
            <label className="block text-sm font-medium text-foreground mb-2">Submission Notes (optional)</label>
            <textarea
              data-testid="input-submission-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              placeholder="Add any notes for your supervisor..."
              className="w-full px-4 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
            />
          </div>

          <button
            data-testid="button-submit-phase"
            onClick={handleSubmit}
            className="mt-4 flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-lg text-sm font-medium hover:bg-accent transition-colors"
          >
            <Send className="w-4 h-4" />
            Submit for Review
          </button>
        </div>

        {/* Section 3: Supervisor Feedback */}
        <div className="bg-white border border-border rounded-xl p-6">
          <h2 className="font-semibold text-secondary mb-4 flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-accent" />
            Supervisor Feedback
          </h2>

          {phase.feedback ? (
            <div className="bg-background rounded-xl p-5 border border-border">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-white text-sm font-bold">
                  LN
                </div>
                <div>
                  <p className="font-semibold text-sm text-secondary">{phase.feedback.supervisorName}</p>
                  <p className="text-xs text-muted-foreground">{phase.feedback.date}</p>
                </div>
              </div>
              <p className="text-sm text-foreground leading-relaxed">{phase.feedback.comment}</p>
            </div>
          ) : (
            <div
              data-testid="empty-state-feedback"
              className="flex flex-col items-center py-10 text-center"
            >
              <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mb-3">
                <MessageSquare className="w-6 h-6 text-muted-foreground" />
              </div>
              <p className="font-medium text-secondary">No feedback yet</p>
              <p className="text-muted-foreground text-sm mt-1">Your supervisor hasn't reviewed this phase yet</p>
            </div>
          )}
        </div>

        {/* Section 4: Activity Log */}
        <div className="bg-white border border-border rounded-xl p-6">
          <h2 className="font-semibold text-secondary mb-4 flex items-center gap-2">
            <Activity className="w-4 h-4 text-accent" />
            Phase Activity Log
          </h2>

          {phase.activityLog.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-6">No activity yet for this phase</p>
          ) : (
            <div className="space-y-0">
              {phase.activityLog.map((log, i) => (
                <div key={i} className="flex items-start gap-4 relative">
                  {i < phase.activityLog.length - 1 && (
                    <div className="absolute left-4 top-8 bottom-0 w-px bg-border" />
                  )}
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0 z-10">
                    <User className="w-3.5 h-3.5 text-muted-foreground" />
                  </div>
                  <div className="flex-1 pb-4">
                    <p className="text-sm font-medium text-foreground">{log.event}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {log.actor} · {log.timestamp}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Resubmit button */}
        {phase.submission?.status === "Needs Revision" && (
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-5 flex items-center justify-between">
            <div>
              <p className="font-semibold text-orange-700">Revision Required</p>
              <p className="text-sm text-orange-600 mt-0.5">Your supervisor has requested changes to this phase</p>
            </div>
            <button
              data-testid="button-resubmit"
              onClick={() => {
                toast({
                  title: "Resubmission uploaded",
                  description: `Phase ${phase.id} resubmitted for review.`,
                });
              }}
              className="flex items-center gap-2 px-5 py-2.5 bg-orange-600 text-white rounded-lg text-sm font-medium hover:bg-orange-700 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Resubmit
            </button>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
