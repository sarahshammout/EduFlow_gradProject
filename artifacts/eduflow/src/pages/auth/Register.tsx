import { useLocation } from "wouter";
import { BookOpen, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useAuth, UserRole } from "@/contexts/AuthContext";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

const schema = z.object({
  name: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["student", "graduate", "supervisor"] as const, {
    required_error: "Please select a role",
  }),
});

type FormValues = z.infer<typeof schema>;

const ROLES = [
  { value: "student", label: "Student", desc: "Task management, study timer, AI assistant" },
  { value: "graduate", label: "Graduate Student", desc: "All student features + graduation project tracking" },
  { value: "supervisor", label: "Supervisor", desc: "Review submissions, monitor student progress" },
];

export default function Register() {
  const { register: registerUser } = useAuth();
  const [, setLocation] = useLocation();
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", password: "", role: "student" },
  });

  const onSubmit = (values: FormValues) => {
    registerUser(values.name, values.email, values.password, values.role as UserRole);
    const dashMap: Record<string, string> = {
      student: "/student/dashboard",
      graduate: "/graduate/project",
      supervisor: "/supervisor/dashboard",
    };
    setLocation(dashMap[values.role] || "/student/dashboard");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-8">
      <div className="w-full max-w-lg">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-secondary">EduFlow</span>
        </div>

        <h1 className="text-3xl font-bold text-secondary mb-2">Create your account</h1>
        <p className="text-muted-foreground mb-8">Join EduFlow and take control of your academic journey</p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-foreground">Full Name</FormLabel>
                  <FormControl>
                    <input
                      {...field}
                      type="text"
                      data-testid="input-name"
                      placeholder="Sarah Ahmed"
                      className="w-full px-4 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring bg-background placeholder:text-muted-foreground"
                    />
                  </FormControl>
                  <FormMessage className="text-destructive text-xs" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-foreground">Email Address</FormLabel>
                  <FormControl>
                    <input
                      {...field}
                      type="email"
                      data-testid="input-email"
                      placeholder="you@university.edu"
                      className="w-full px-4 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring bg-background placeholder:text-muted-foreground"
                    />
                  </FormControl>
                  <FormMessage className="text-destructive text-xs" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-foreground">Password</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <input
                        {...field}
                        type={showPassword ? "text" : "password"}
                        data-testid="input-password"
                        placeholder="At least 6 characters"
                        className="w-full px-4 py-2.5 pr-10 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring bg-background placeholder:text-muted-foreground"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </FormControl>
                  <FormMessage className="text-destructive text-xs" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="role"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-foreground">I am a...</FormLabel>
                  <div className="grid grid-cols-1 gap-3">
                    {ROLES.map((r) => (
                      <label
                        key={r.value}
                        data-testid={`radio-role-${r.value}`}
                        className={`flex items-start gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                          field.value === r.value
                            ? "border-accent bg-accent/5"
                            : "border-border hover:border-accent/50"
                        }`}
                      >
                        <input
                          type="radio"
                          className="mt-1 accent-[#6C4FBF]"
                          value={r.value}
                          checked={field.value === r.value}
                          onChange={() => field.onChange(r.value)}
                        />
                        <div>
                          <p className="font-medium text-sm text-foreground">{r.label}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{r.desc}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                  <FormMessage className="text-destructive text-xs" />
                </FormItem>
              )}
            />

            <button
              type="submit"
              data-testid="button-submit-register"
              className="w-full py-2.5 bg-primary text-white font-semibold rounded-lg hover:bg-accent transition-colors"
            >
              Create Account
            </button>
          </form>
        </Form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <button
            data-testid="link-login"
            onClick={() => setLocation("/login")}
            className="text-accent font-medium hover:underline"
          >
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
}
