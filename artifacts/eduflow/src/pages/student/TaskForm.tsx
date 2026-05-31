import { useLocation, useParams } from "wouter";
import AppLayout from "@/layouts/AppLayout";
import { TASKS, COURSES } from "@/data/mockData";
import { ArrowLeft } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

const schema = z.object({
  title: z.string().min(1, "Task title is required").min(3, "Title must be at least 3 characters"),
  course: z.string().min(1, "Please select a course"),
  deadline: z.string().min(1, "Deadline is required"),
  priority: z.enum(["low", "medium", "high"]),
  status: z.enum(["pending", "in-progress", "completed"]),
});

type FormValues = z.infer<typeof schema>;

interface TaskFormProps {
  mode: "add" | "edit";
}

export default function TaskForm({ mode }: TaskFormProps) {
  const [, setLocation] = useLocation();
  const params = useParams<{ id?: string }>();
  const { toast } = useToast();

  const existingTask = mode === "edit" && params.id
    ? TASKS.find((t) => t.id === params.id)
    : null;

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: existingTask
      ? {
          title: existingTask.title,
          course: existingTask.course,
          deadline: existingTask.deadline,
          priority: existingTask.priority,
          status: existingTask.status,
        }
      : {
          title: "",
          course: "",
          deadline: "",
          priority: "medium",
          status: "pending",
        },
  });

  const onSubmit = (_values: FormValues) => {
    toast({
      title: mode === "add" ? "Task created" : "Task updated",
      description: mode === "add"
        ? "Your new task has been added successfully."
        : "Task changes saved successfully.",
    });
    setLocation("/student/tasks");
  };

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <button
            data-testid="button-back-tasks"
            onClick={() => setLocation("/student/tasks")}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Tasks
          </button>
          <h1 className="text-2xl font-bold text-secondary">
            {mode === "add" ? "Add New Task" : "Edit Task"}
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            {mode === "add" ? "Create a new task to track your academic work" : "Update the task details"}
          </p>
        </div>

        <div className="bg-white border border-border rounded-xl p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-foreground">Task Title *</FormLabel>
                    <FormControl>
                      <input
                        {...field}
                        type="text"
                        data-testid="input-task-title"
                        placeholder="e.g. Assignment 3 – Sorting Algorithms"
                        className="w-full px-4 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </FormControl>
                    <FormMessage className="text-destructive text-xs" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="course"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-foreground">Course *</FormLabel>
                    <FormControl>
                      <select
                        {...field}
                        data-testid="select-course"
                        className="w-full px-4 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring bg-white"
                      >
                        <option value="">Select a course</option>
                        {COURSES.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </FormControl>
                    <FormMessage className="text-destructive text-xs" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="deadline"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-foreground">Deadline *</FormLabel>
                    <FormControl>
                      <input
                        {...field}
                        type="date"
                        data-testid="input-deadline"
                        min={new Date().toISOString().split("T")[0]}
                        className="w-full px-4 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring bg-white"
                      />
                    </FormControl>
                    <FormMessage className="text-destructive text-xs" />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="priority"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-foreground">Priority</FormLabel>
                      <FormControl>
                        <select
                          {...field}
                          data-testid="select-priority"
                          className="w-full px-4 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring bg-white"
                        >
                          <option value="low">Low</option>
                          <option value="medium">Medium</option>
                          <option value="high">High</option>
                        </select>
                      </FormControl>
                    </FormItem>
                  )}
                />

                {mode === "edit" && (
                  <FormField
                    control={form.control}
                    name="status"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium text-foreground">Status</FormLabel>
                        <FormControl>
                          <select
                            {...field}
                            data-testid="select-status"
                            className="w-full px-4 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring bg-white"
                          >
                            <option value="pending">Pending</option>
                            <option value="in-progress">In Progress</option>
                            <option value="completed">Completed</option>
                          </select>
                        </FormControl>
                      </FormItem>
                    )}
                  />
                )}
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  data-testid="button-cancel-form"
                  onClick={() => setLocation("/student/tasks")}
                  className="flex-1 py-2.5 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  data-testid="button-submit-task"
                  className="flex-1 py-2.5 bg-primary text-white rounded-lg text-sm font-medium hover:bg-accent transition-colors"
                >
                  {mode === "add" ? "Create Task" : "Save Changes"}
                </button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </AppLayout>
  );
}
