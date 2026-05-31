import { useLocation } from "wouter";
import { BookOpen, CheckCircle, Clock, Brain, GraduationCap, Users, Award, Sun, Moon } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

export default function Landing() {
  const [, setLocation] = useLocation();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <header className="bg-card border-b border-border px-8 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-secondary">EduFlow</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
          >
            {theme === "light" ? (
              <Moon className="w-5 h-5 text-muted-foreground" />
            ) : (
              <Sun className="w-5 h-5 text-muted-foreground" />
            )}
          </button>
          <button
            data-testid="button-login-nav"
            onClick={() => setLocation("/login")}
            className="px-4 py-2 text-sm font-medium text-secondary hover:text-primary transition-colors"
          >
            Sign In
          </button>
          <button
            data-testid="button-register-nav"
            onClick={() => setLocation("/register")}
            className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-accent transition-colors"
          >
            Get Started
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 via-primary/5 to-accent/5" />
        <div className="relative max-w-6xl mx-auto px-8 py-24 text-center">
          <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <GraduationCap className="w-4 h-4" />
            The Academic Management Platform
          </div>
          <h1 className="text-6xl font-bold text-secondary leading-tight mb-6">
            Your Academic Journey,<br />
            <span className="text-primary">Organized.</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            EduFlow brings together task management, study tracking, graduation project supervision, and AI-powered guidance — all in one unified platform.
          </p>
          <div className="flex items-center justify-center gap-4">
            <button
              data-testid="button-cta-register"
              onClick={() => setLocation("/register")}
              className="px-8 py-3.5 bg-primary text-white font-semibold rounded-xl hover:bg-accent transition-colors text-lg shadow-lg"
            >
              Start for Free
            </button>
            <button
              data-testid="button-cta-login"
              onClick={() => setLocation("/login")}
              className="px-8 py-3.5 bg-white text-secondary font-semibold rounded-xl border border-border hover:bg-muted transition-colors text-lg"
            >
              Sign In
            </button>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            For students, graduate students, supervisors, and administrators
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-secondary text-white py-14">
        <div className="max-w-6xl mx-auto px-8 grid grid-cols-4 gap-8 text-center">
          {[
            { value: "12,400+", label: "Active Students" },
            { value: "850+", label: "Graduation Projects" },
            { value: "320+", label: "Supervisors" },
            { value: "94%", label: "On-Time Submissions" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-4xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-white/60 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-8 py-20">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-secondary mb-4">Everything you need to succeed</h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            From daily task management to graduation project tracking — EduFlow covers your entire academic lifecycle.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-6">
          {[
            {
              icon: <CheckCircle className="w-7 h-7 text-accent" />,
              title: "Smart Task Management",
              desc: "Organize assignments by course, priority, and deadline. Never miss a submission again.",
            },
            {
              icon: <Clock className="w-7 h-7 text-accent" />,
              title: "Study Timer & Analytics",
              desc: "Track focused study sessions and analyze your learning patterns over time.",
            },
            {
              icon: <Brain className="w-7 h-7 text-accent" />,
              title: "AI Academic Assistant",
              desc: "Get personalized study recommendations and academic guidance powered by AI.",
            },
            {
              icon: <GraduationCap className="w-7 h-7 text-accent" />,
              title: "Graduation Project Tracker",
              desc: "Interactive Gantt chart for all 8 project phases with real-time submission and feedback.",
            },
            {
              icon: <Users className="w-7 h-7 text-accent" />,
              title: "Supervisor Collaboration",
              desc: "Seamless submission, review, and feedback between students and supervisors.",
            },
            {
              icon: <Award className="w-7 h-7 text-accent" />,
              title: "Gamified Progress",
              desc: "Earn badges and track achievements to stay motivated throughout your studies.",
            },
          ].map((feat) => (
            <div key={feat.title} className="bg-white rounded-2xl p-6 border border-border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                {feat.icon}
              </div>
              <h3 className="text-lg font-semibold text-secondary mb-2">{feat.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Role cards */}
      <section className="bg-muted py-20">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-secondary mb-4">Built for every role</h2>
          </div>
          <div className="grid grid-cols-4 gap-5">
            {[
              { role: "Student", color: "bg-secondary", desc: "Manage tasks, track study time, get AI guidance" },
              { role: "Graduate Student", color: "bg-primary", desc: "All student features plus full project phase management" },
              { role: "Supervisor", color: "bg-accent", desc: "Review submissions, provide feedback, monitor progress" },
              { role: "Administrator", color: "bg-secondary/80", desc: "Manage users, roles, and system configuration" },
            ].map((item) => (
              <div key={item.role} className="bg-white rounded-2xl overflow-hidden border border-border">
                <div className={`${item.color} h-2`} />
                <div className="p-5">
                  <h3 className="font-bold text-secondary mb-2">{item.role}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-secondary py-20 text-center">
        <div className="max-w-2xl mx-auto px-8">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to take control of your academics?</h2>
          <p className="text-white/70 text-lg mb-8">Join thousands of students already using EduFlow.</p>
          <button
            data-testid="button-footer-cta"
            onClick={() => setLocation("/register")}
            className="px-10 py-4 bg-accent text-white font-bold rounded-xl hover:bg-accent/90 transition-colors text-lg"
          >
            Create Free Account
          </button>
        </div>
      </section>

      <footer className="bg-secondary/90 text-white/50 text-center py-6 text-sm">
        <p>© 2026 EduFlow. All rights reserved.</p>
      </footer>
    </div>
  );
}
