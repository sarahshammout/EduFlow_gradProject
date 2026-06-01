import { useLocation } from "wouter";
import { BookOpen, CheckCircle, Clock, Brain, GraduationCap, Users, Award, Sun, Moon, ArrowRight, Sparkles, BarChart3, Shield } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

export default function Landing() {
  const [, setLocation] = useLocation();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-background font-sans">

      {/* ── Navbar ── */}
      <header className="bg-card/80 backdrop-blur-md border-b border-border px-8 py-0 flex items-center justify-between sticky top-0 z-50 h-16">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <BookOpen className="w-4.5 h-4.5 text-white" />
          </div>
          <span className="text-lg font-bold text-foreground tracking-tight">EduFlow</span>
        </div>

        <nav className="hidden md:flex items-center gap-1">
          {["Features", "For Students", "For Supervisors", "Pricing"].map((item) => (
            <button key={item} className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors">
              {item}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            title={theme === "light" ? "Dark mode" : "Light mode"}
            className="p-2 rounded-md hover:bg-muted transition-colors"
          >
            {theme === "light"
              ? <Moon className="w-4 h-4 text-muted-foreground" />
              : <Sun className="w-4 h-4 text-muted-foreground" />}
          </button>
          <button
            onClick={() => setLocation("/login")}
            className="px-3.5 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Sign in
          </button>
          <button
            onClick={() => setLocation("/register")}
            className="px-3.5 py-1.5 text-sm font-semibold bg-primary text-white rounded-lg hover:opacity-90 transition-opacity"
          >
            Get started
          </button>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden pt-24 pb-28">
        {/* Background grid + gradient */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(250_12%_88%/0.4)_1px,transparent_1px),linear-gradient(to_bottom,hsl(250_12%_88%/0.4)_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-transparent" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-accent/8 rounded-full blur-3xl" />

        <div className="relative max-w-5xl mx-auto px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 text-accent px-4 py-1.5 rounded-full text-sm font-medium mb-8">
            <Sparkles className="w-3.5 h-3.5" />
            The Academic Management Platform
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-[1.08] tracking-tight mb-6">
            Manage your academic<br />
            <span className="text-accent">journey with clarity</span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            EduFlow unifies task management, study tracking, graduation project supervision,
            and AI-powered guidance — so every student and supervisor stays in sync.
          </p>

          <div className="flex items-center justify-center gap-3 mb-12">
            <button
              onClick={() => setLocation("/register")}
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-accent transition-colors text-base shadow-lg shadow-primary/25"
            >
              Start for free
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setLocation("/login")}
              className="px-6 py-3 bg-card text-foreground font-semibold rounded-xl border border-border hover:bg-muted transition-colors text-base"
            >
              Sign in
            </button>
          </div>

          <p className="text-sm text-muted-foreground/70">
            For students · graduate students · supervisors · administrators
          </p>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="bg-primary py-14">
        <div className="max-w-5xl mx-auto px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "12,400+", label: "Active students" },
              { value: "850+",    label: "Graduation projects" },
              { value: "320+",    label: "Supervisors" },
              { value: "94%",     label: "On-time submissions" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-bold text-white mb-1">{s.value}</div>
                <div className="text-sm text-white/55">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="max-w-5xl mx-auto px-8 py-24">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/15 text-accent px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
            Features
          </div>
          <h2 className="text-4xl font-bold text-foreground tracking-tight mb-4">
            Everything you need to succeed
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
            From daily tasks to graduation milestones — EduFlow covers your entire academic lifecycle.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {[
            {
              icon: <CheckCircle className="w-5 h-5" />,
              title: "Smart Task Management",
              desc: "Organize assignments by course, priority, and deadline. Never miss a submission again.",
              color: "text-emerald-500 bg-emerald-50 dark:bg-emerald-950/40",
            },
            {
              icon: <Clock className="w-5 h-5" />,
              title: "Study Timer & Analytics",
              desc: "Track focused study sessions with Pomodoro mode and analyze your learning patterns.",
              color: "text-blue-500 bg-blue-50 dark:bg-blue-950/40",
            },
            {
              icon: <Brain className="w-5 h-5" />,
              title: "AI Academic Assistant",
              desc: "Get personalized study recommendations and real-time academic guidance.",
              color: "text-violet-500 bg-violet-50 dark:bg-violet-950/40",
            },
            {
              icon: <BarChart3 className="w-5 h-5" />,
              title: "Gantt Project Tracker",
              desc: "Interactive Gantt chart across 8 project phases — with live submission and feedback.",
              color: "text-accent bg-accent/10",
            },
            {
              icon: <Users className="w-5 h-5" />,
              title: "Supervisor Collaboration",
              desc: "Seamless submission review, approval workflow, and annotated feedback.",
              color: "text-orange-500 bg-orange-50 dark:bg-orange-950/40",
            },
            {
              icon: <Award className="w-5 h-5" />,
              title: "Gamified Progress",
              desc: "Earn XP and badges that keep you motivated throughout the semester.",
              color: "text-yellow-600 bg-yellow-50 dark:bg-yellow-950/40",
            },
          ].map((f) => (
            <div key={f.title} className="group bg-card rounded-2xl p-6 border border-border hover:border-accent/30 hover:shadow-lg transition-all duration-200">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${f.color}`}>
                {f.icon}
              </div>
              <h3 className="text-base font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Roles ── */}
      <section className="bg-muted py-24">
        <div className="max-w-5xl mx-auto px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/15 text-accent px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
              Roles
            </div>
            <h2 className="text-4xl font-bold text-foreground tracking-tight">
              Built for every role
            </h2>
          </div>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              {
                role: "Student",
                emoji: "🎒",
                accent: "border-t-2 border-t-blue-500",
                desc: "Tasks, schedule, study timer, AI assistant, progress tracking",
              },
              {
                role: "Graduate",
                emoji: "🎓",
                accent: "border-t-2 border-t-accent",
                desc: "Gantt project tracker, 8-phase submissions, supervisor feedback loop",
              },
              {
                role: "Supervisor",
                emoji: "👨‍🏫",
                accent: "border-t-2 border-t-emerald-500",
                desc: "Review submissions, leave feedback, monitor student progress",
              },
              {
                role: "Admin",
                emoji: "🛡️",
                accent: "border-t-2 border-t-orange-500",
                desc: "Manage users, roles, enrollments, and platform settings",
              },
            ].map((r) => (
              <div key={r.role} className={`bg-card rounded-2xl overflow-hidden border border-border hover:shadow-md transition-all ${r.accent}`}>
                <div className="p-5 pt-5">
                  <div className="text-3xl mb-3">{r.emoji}</div>
                  <h3 className="font-bold text-foreground mb-2">{r.role}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Security callout ── */}
      <section className="max-w-5xl mx-auto px-8 py-20">
        <div className="bg-primary rounded-3xl p-10 md:p-14 flex flex-col md:flex-row items-center gap-8">
          <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center flex-shrink-0">
            <Shield className="w-7 h-7 text-white" />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-2xl font-bold text-white mb-2">Secure and reliable</h3>
            <p className="text-white/60 leading-relaxed">
              Role-based access control ensures every user only sees what's relevant to them.
              Data is isolated per institution and backed by a robust audit log.
            </p>
          </div>
          <button
            onClick={() => setLocation("/register")}
            className="flex-shrink-0 px-6 py-3 bg-white text-primary font-semibold rounded-xl hover:bg-white/90 transition-colors text-sm"
          >
            Get started
          </button>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-card border-t border-border py-24 text-center">
        <div className="max-w-2xl mx-auto px-8">
          <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/15 text-accent px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-6">
            Get started today
          </div>
          <h2 className="text-4xl font-bold text-foreground tracking-tight mb-4">
            Ready to take control of your academics?
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Join thousands of students already using EduFlow to stay on top of their studies.
          </p>
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => setLocation("/register")}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-white font-semibold rounded-xl hover:bg-accent transition-colors text-base shadow-lg shadow-primary/20"
            >
              Create free account
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setLocation("/login")}
              className="px-7 py-3.5 border border-border text-foreground font-semibold rounded-xl hover:bg-muted transition-colors text-base"
            >
              Sign in
            </button>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-border bg-background py-8">
        <div className="max-w-5xl mx-auto px-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center">
              <BookOpen className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-sm font-bold text-foreground">EduFlow</span>
          </div>
          <p className="text-sm text-muted-foreground">© 2026 EduFlow. All rights reserved.</p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <button className="hover:text-foreground transition-colors">Privacy</button>
            <button className="hover:text-foreground transition-colors">Terms</button>
            <button className="hover:text-foreground transition-colors">Contact</button>
          </div>
        </div>
      </footer>

    </div>
  );
}
