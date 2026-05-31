import { useState } from "react";
import { useLocation } from "wouter";
import { BookOpen, Eye, EyeOff, AlertCircle, Sun, Moon } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

const schema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

type FormValues = z.infer<typeof schema>;

export default function Login() {
  const { login } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [, setLocation] = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = (values: FormValues) => {
    setLoginError("");
    const result = login(values.email, values.password);
    if (result.success) {
      const role = JSON.parse(localStorage.getItem("ef_role") || '""');
      void role;
    } else {
      setLoginError(result.error || "Login failed");
    }
  };

  const { currentUser } = useAuth();
  if (currentUser) {
    const dashMap: Record<string, string> = {
      student: "/student/dashboard",
      graduate: "/graduate/project",
      supervisor: "/supervisor/dashboard",
      admin: "/admin/dashboard",
    };
    setLocation(dashMap[currentUser.role] || "/student/dashboard");
    return null;
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left panel */}
      <div className="hidden lg:flex w-1/2 bg-secondary flex-col justify-between p-12">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-white">EduFlow</span>
        </div>
        <div>
          <blockquote className="text-2xl font-medium text-white/90 leading-relaxed mb-6">
            "EduFlow transformed how I manage my graduation project. The Gantt chart keeps me on track and the supervisor feedback loop is seamless."
          </blockquote>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-white font-bold text-sm">OH</div>
            <div>
              <p className="text-white font-medium">Omar Hassan</p>
              <p className="text-white/50 text-sm">Graduate Student, Computer Science</p>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <div className="w-2 h-2 rounded-full bg-accent" />
          <div className="w-2 h-2 rounded-full bg-card/20" />
          <div className="w-2 h-2 rounded-full bg-card/20" />
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-8 relative">
        <button
          onClick={toggleTheme}
          title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
          className="absolute top-4 right-4 p-2 rounded-lg hover:bg-muted transition-colors"
        >
          {theme === "light" ? (
            <Moon className="w-5 h-5 text-muted-foreground" />
          ) : (
            <Sun className="w-5 h-5 text-muted-foreground" />
          )}
        </button>
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-secondary">EduFlow</span>
          </div>

          <h1 className="text-3xl font-bold text-secondary mb-2">Welcome back</h1>
          <p className="text-muted-foreground mb-8">Sign in to your EduFlow account</p>

          {loginError && (
            <div
              data-testid="alert-login-error"
              className="flex items-start gap-3 p-4 bg-destructive/10 border border-destructive/20 rounded-lg mb-6"
            >
              <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              <p className="text-destructive text-sm">{loginError}</p>
            </div>
          )}

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-foreground">Email address</FormLabel>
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
                    <div className="flex items-center justify-between">
                      <FormLabel className="text-sm font-medium text-foreground">Password</FormLabel>
                      <button
                        type="button"
                        data-testid="link-forgot-password"
                        onClick={() => setLocation("/forgot-password")}
                        className="text-xs text-accent hover:underline"
                      >
                        Forgot password?
                      </button>
                    </div>
                    <FormControl>
                      <div className="relative">
                        <input
                          {...field}
                          type={showPassword ? "text" : "password"}
                          data-testid="input-password"
                          placeholder="Enter your password"
                          className="w-full px-4 py-2.5 pr-10 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring bg-background placeholder:text-muted-foreground"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((v) => !v)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </FormControl>
                    <FormMessage className="text-destructive text-xs" />
                  </FormItem>
                )}
              />

              <button
                type="submit"
                data-testid="button-submit-login"
                className="w-full py-2.5 bg-primary text-white font-semibold rounded-lg hover:bg-accent transition-colors text-sm"
              >
                Sign In
              </button>
            </form>
          </Form>

          <div className="mt-6 p-4 bg-muted rounded-lg">
            <p className="text-xs text-muted-foreground font-medium mb-2">Demo accounts:</p>
            <div className="space-y-1">
              {[
                ["sarah@edu.com", "Student"],
                ["omar@edu.com", "Graduate Student"],
                ["layla@edu.com", "Supervisor"],
                ["admin@edu.com", "Admin"],
              ].map(([email, role]) => (
                <button
                  key={email}
                  data-testid={`button-demo-${role.toLowerCase().replace(/\s/g, "-")}`}
                  onClick={() => {
                    form.setValue("email", email);
                    form.setValue("password", "demo");
                  }}
                  className="w-full text-left text-xs px-2 py-1 rounded hover:bg-border transition-colors text-muted-foreground"
                >
                  {email} — <span className="text-accent font-medium">{role}</span>
                </button>
              ))}
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <button
              data-testid="link-register"
              onClick={() => setLocation("/register")}
              className="text-accent font-medium hover:underline"
            >
              Create account
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
