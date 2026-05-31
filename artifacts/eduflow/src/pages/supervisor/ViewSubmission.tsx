import { useState } from "react";
import AppLayout from "@/layouts/AppLayout";
import { STUDENTS, GANTT_PHASES } from "@/data/mockData";
import { useLocation, useParams } from "wouter";
import { ArrowLeft, FileText, Send, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

const schema = z.object({
  feedback: z.string().min(10, "Feedback must be at least 10 characters"),
  decision: z.enum(["approve", "revision"]),
});

type FormValues = z.infer<typeof schema>;

const PHASE_STATUSES: Record<string, string> = {
  "Pending Review": "bg-yellow-50 text-yellow-700 border-yellow-200",
  "Approved": "bg-green-50 text-green-700 border-green-200",
  "Needs Revision": "bg-destructive/10 text-destructive border-destructive/20",
};

export default function ViewSubmission() {
  const [, setLocation] = useLocation();
  const params = useParams<{ id: string }>();
  const { toast } = useToast();
  const student = STUDENTS.find((s) => s.id === params.id) || STUDENTS[0];

  const submittedPhases = GANTT_PHASES.filter((p) => p.submission);
  const latestPhase = submittedPhases[submittedPhases.length - 2] || submittedPhases[0];

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { feedback: "", decision: "approve" },
  });

  const onSubmit = (_values: FormValues) => {
    toast({
      title: "Feedback submitted",
      description: `Your feedback has been sent to ${student.name} successfully.`,
    });
    form.reset();
  };

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <button
            data-testid="button-back"
            onClick={() => setLocation(`/supervisor/students/${student.id}`)}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Student Profile
          </button>
          <h1 className="text-2xl font-bold text-secondary">Review Submission</h1>
          <p className="text-muted-foreground text-sm mt-1">
            {student.name} · {latestPhase?.name}
          </p>
        </div>

        {/* File preview */}
        {latestPhase?.submission && (
          <div className="bg-white border border-border rounded-xl p-6">
            <h2 className="font-semibold text-secondary mb-4">Submitted File</h2>
            <div className="flex items-center gap-4 p-4 bg-muted rounded-xl mb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">{latestPhase.submission.filename}</p>
                <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                  <Clock className="w-3 h-3" />
                  Submitted {latestPhase.submission.timestamp}
                </p>
              </div>
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${PHASE_STATUSES[latestPhase.submission.status]}`}>
                {latestPhase.submission.status}
              </span>
            </div>

            {/* File placeholder */}
            <div className="bg-muted/50 border border-border rounded-xl h-48 flex flex-col items-center justify-center gap-2">
              <FileText className="w-12 h-12 text-muted-foreground" />
              <p className="text-sm text-muted-foreground font-medium">File Preview</p>
              <p className="text-xs text-muted-foreground">Preview available for PDF files</p>
            </div>

            {/* Submission notes */}
            <div className="mt-4 p-4 bg-background border border-border rounded-xl">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">Student Notes</p>
              <p className="text-sm text-foreground">No additional notes from the student.</p>
            </div>
          </div>
        )}

        {/* Feedback form */}
        <div className="bg-white border border-border rounded-xl p-6">
          <h2 className="font-semibold text-secondary mb-5">Provide Feedback</h2>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              <FormField
                control={form.control}
                name="feedback"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-foreground">Feedback Comments</FormLabel>
                    <FormControl>
                      <textarea
                        {...field}
                        data-testid="input-feedback"
                        rows={5}
                        placeholder="Provide detailed feedback on the submission. Be specific about what was done well and what needs improvement..."
                        className="w-full px-4 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                      />
                    </FormControl>
                    <FormMessage className="text-destructive text-xs" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="decision"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-foreground">Decision</FormLabel>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { value: "approve", label: "Approve", desc: "Submission meets requirements", color: "border-green-400 bg-green-50" },
                        { value: "revision", label: "Request Revision", desc: "Student needs to revise", color: "border-orange-400 bg-orange-50" },
                      ].map((opt) => (
                        <label
                          key={opt.value}
                          data-testid={`radio-decision-${opt.value}`}
                          className={`flex items-start gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                            field.value === opt.value ? opt.color : "border-border hover:border-border/70"
                          }`}
                        >
                          <input
                            type="radio"
                            value={opt.value}
                            checked={field.value === opt.value}
                            onChange={() => field.onChange(opt.value)}
                            className="mt-0.5"
                          />
                          <div>
                            <p className="font-medium text-sm text-foreground">{opt.label}</p>
                            <p className="text-xs text-muted-foreground">{opt.desc}</p>
                          </div>
                        </label>
                      ))}
                    </div>
                  </FormItem>
                )}
              />

              <button
                type="submit"
                data-testid="button-submit-feedback"
                className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-lg text-sm font-medium hover:bg-accent transition-colors"
              >
                <Send className="w-4 h-4" />
                Submit Feedback
              </button>
            </form>
          </Form>
        </div>
      </div>
    </AppLayout>
  );
}
