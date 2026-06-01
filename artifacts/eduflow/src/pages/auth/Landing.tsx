import { useLocation } from "wouter";
import {
  BookOpen, CheckCircle, Clock, Brain, GraduationCap, Users,
  Award, Sun, Moon, ArrowRight, Sparkles, BarChart3, Shield,
} from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

/* ── EduFlow Figma palette constants ── */
const C = {
  bgPage:   "#F5F7FF",
  bgCard:   "#FFFFFF",
  border:   "#E0E5F5",
  navy:     "#0D1229",
  navyMid:  "#141A38",
  blue:     "#3870F2",
  teal:     "#1AD1B5",
  green:    "#24BD7D",
  amber:    "#FAB226",
  red:      "#F04545",
  purple:   "#8C45F5",
  purpleBg: "#54268C",
  textBody: "#1A1F38",
  textMute: "#7582A6",
  sideText: "#CCD9FF",
  lightText:"#B2BFE5",
};

export default function Landing() {
  const [, setLocation] = useLocation();
  const { theme, toggleTheme } = useTheme();

  const isDark = theme === "dark";

  /* Surface colours that flip on dark mode */
  const bg      = isDark ? C.navy     : C.bgPage;
  const card    = isDark ? C.navyMid  : C.bgCard;
  const bdColor = isDark ? "#1e2550"  : C.border;
  const heading = isDark ? "#ffffff"  : C.textBody;
  const muted   = isDark ? C.lightText: C.textMute;
  const mutedbg = isDark ? "#1a2040"  : "#eef1ff";

  return (
    <div className="min-h-screen font-sans" style={{ background: bg, color: heading }}>

      {/* ── Navbar ── */}
      <header
        className="sticky top-0 z-50 flex items-center justify-between px-8 h-16 border-b backdrop-blur-md"
        style={{ background: isDark ? `${C.navyMid}cc` : `${C.bgCard}e8`, borderColor: bdColor }}
      >
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: C.blue }}>
            <BookOpen className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight" style={{ color: heading }}>EduFlow</span>
        </div>

        <nav className="hidden md:flex items-center gap-1">
          {["Features", "For Students", "For Supervisors", "Pricing"].map((item) => (
            <button key={item} className="px-3 py-1.5 text-sm rounded-md transition-colors"
              style={{ color: muted }}
              onMouseEnter={e => (e.currentTarget.style.color = heading)}
              onMouseLeave={e => (e.currentTarget.style.color = muted)}>
              {item}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button onClick={toggleTheme} className="p-2 rounded-md transition-colors" style={{ color: muted }}>
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button onClick={() => setLocation("/login")}
            className="px-3.5 py-1.5 text-sm font-medium transition-colors rounded-md"
            style={{ color: muted }}>
            Sign in
          </button>
          <button onClick={() => setLocation("/register")}
            className="px-3.5 py-1.5 text-sm font-semibold rounded-lg text-white transition-opacity"
            style={{ background: C.blue }}
            onMouseEnter={e => (e.currentTarget.style.opacity = "0.88")}
            onMouseLeave={e => (e.currentTarget.style.opacity = "1")}>
            Get started
          </button>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden pt-24 pb-28">
        {/* Subtle grid */}
        <div className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(${bdColor} 1px, transparent 1px), linear-gradient(90deg, ${bdColor} 1px, transparent 1px)`,
            backgroundSize: "48px 48px",
            opacity: 0.5,
          }} />
        {/* Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[420px] rounded-full blur-3xl pointer-events-none"
          style={{ background: `${C.blue}14` }} />

        <div className="relative max-w-5xl mx-auto px-8 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-8 border"
            style={{ background: `${C.blue}12`, borderColor: `${C.blue}30`, color: C.blue }}>
            <Sparkles className="w-3.5 h-3.5" />
            The Academic Management Platform
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-[1.08] tracking-tight mb-6" style={{ color: heading }}>
            Manage your academic<br />
            <span style={{ color: C.blue }}>journey with clarity</span>
          </h1>

          <p className="text-xl max-w-2xl mx-auto mb-10 leading-relaxed" style={{ color: muted }}>
            EduFlow unifies task management, study tracking, graduation project supervision,
            and AI-powered guidance — so every student and supervisor stays in sync.
          </p>

          <div className="flex items-center justify-center gap-3 mb-12">
            <button onClick={() => setLocation("/register")}
              className="inline-flex items-center gap-2 px-6 py-3 font-semibold rounded-xl text-white text-base transition-opacity"
              style={{ background: C.blue, boxShadow: `0 8px 24px ${C.blue}40` }}
              onMouseEnter={e => (e.currentTarget.style.opacity = "0.88")}
              onMouseLeave={e => (e.currentTarget.style.opacity = "1")}>
              Start for free <ArrowRight className="w-4 h-4" />
            </button>
            <button onClick={() => setLocation("/login")}
              className="px-6 py-3 font-semibold rounded-xl text-base border transition-colors"
              style={{ background: card, color: heading, borderColor: bdColor }}
              onMouseEnter={e => (e.currentTarget.style.background = mutedbg)}
              onMouseLeave={e => (e.currentTarget.style.background = card)}>
              Sign in
            </button>
          </div>

          <p className="text-sm" style={{ color: `${muted}99` }}>
            For students · graduate students · supervisors · administrators
          </p>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <section style={{ background: C.navy }} className="py-14">
        <div className="max-w-5xl mx-auto px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "12,400+", label: "Active students",    hi: false },
              { value: "850+",    label: "Graduation projects", hi: false },
              { value: "320+",    label: "Supervisors",         hi: false },
              { value: "94%",     label: "On-time submissions", hi: true  },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-bold mb-1"
                  style={{ color: s.hi ? C.teal : "#ffffff" }}>{s.value}</div>
                <div className="text-sm" style={{ color: C.lightText }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="max-w-5xl mx-auto px-8 py-24">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 border"
            style={{ background: `${C.blue}12`, borderColor: `${C.blue}25`, color: C.blue }}>
            Features
          </div>
          <h2 className="text-4xl font-bold tracking-tight mb-4" style={{ color: heading }}>
            Everything you need to succeed
          </h2>
          <p className="text-lg max-w-xl mx-auto leading-relaxed" style={{ color: muted }}>
            From daily tasks to graduation milestones — EduFlow covers your entire academic lifecycle.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {[
            {
              icon: <CheckCircle className="w-5 h-5" />,
              title: "Smart Task Management",
              desc: "Organize assignments by course, priority, and deadline. Never miss a submission again.",
              ic: C.green, ib: `${C.green}18`,
            },
            {
              icon: <Clock className="w-5 h-5" />,
              title: "Study Timer & Analytics",
              desc: "Track focused study sessions with Pomodoro mode and analyze your learning patterns.",
              ic: C.blue, ib: `${C.blue}18`,
            },
            {
              icon: <Brain className="w-5 h-5" />,
              title: "AI Academic Assistant",
              desc: "Get personalized study recommendations and real-time academic guidance.",
              ic: C.purple, ib: `${C.purple}18`,
            },
            {
              icon: <BarChart3 className="w-5 h-5" />,
              title: "Gantt Project Tracker",
              desc: "Interactive Gantt chart across 8 project phases — with live submission and feedback.",
              ic: C.teal, ib: `${C.teal}18`,
            },
            {
              icon: <Users className="w-5 h-5" />,
              title: "Supervisor Collaboration",
              desc: "Seamless submission review, approval workflow, and annotated feedback.",
              ic: C.amber, ib: `${C.amber}18`,
            },
            {
              icon: <Award className="w-5 h-5" />,
              title: "Gamified Progress",
              desc: "Earn XP and badges that keep you motivated throughout the semester.",
              ic: C.purple, ib: `${C.purple}18`,
            },
          ].map((f) => (
            <div key={f.title}
              className="group rounded-2xl p-6 border transition-all duration-200"
              style={{ background: card, borderColor: bdColor }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = `${C.blue}50`;
                (e.currentTarget as HTMLDivElement).style.boxShadow = `0 8px 24px ${C.blue}12`;
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = bdColor;
                (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
              }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ background: f.ib, color: f.ic }}>
                {f.icon}
              </div>
              <h3 className="text-base font-semibold mb-2" style={{ color: heading }}>{f.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: muted }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Roles ── */}
      <section className="py-24" style={{ background: isDark ? C.navyMid : "#eef1ff" }}>
        <div className="max-w-5xl mx-auto px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 border"
              style={{ background: `${C.blue}12`, borderColor: `${C.blue}25`, color: C.blue }}>
              Roles
            </div>
            <h2 className="text-4xl font-bold tracking-tight" style={{ color: heading }}>
              Built for every role
            </h2>
          </div>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { role: "Student",    emoji: "🎒", top: C.blue,   desc: "Tasks, schedule, study timer, AI assistant, progress tracking" },
              { role: "Graduate",   emoji: "🎓", top: C.teal,   desc: "Gantt project tracker, 8-phase submissions, supervisor feedback loop" },
              { role: "Supervisor", emoji: "👨‍🏫", top: C.green,  desc: "Review submissions, leave feedback, monitor student progress" },
              { role: "Admin",      emoji: "🛡️", top: C.amber,  desc: "Manage users, roles, enrollments, and platform settings" },
            ].map((r) => (
              <div key={r.role}
                className="rounded-2xl overflow-hidden border transition-all"
                style={{ background: card, borderColor: bdColor, borderTop: `3px solid ${r.top}` }}
                onMouseEnter={e => ((e.currentTarget as HTMLDivElement).style.boxShadow = `0 8px 24px ${r.top}22`)}
                onMouseLeave={e => ((e.currentTarget as HTMLDivElement).style.boxShadow = "none")}>
                <div className="p-5">
                  <div className="text-3xl mb-3">{r.emoji}</div>
                  <h3 className="font-bold mb-2" style={{ color: heading }}>{r.role}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: muted }}>{r.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trust / Security callout ── */}
      <section className="max-w-5xl mx-auto px-8 py-20">
        <div className="rounded-3xl p-10 md:p-14 flex flex-col md:flex-row items-center gap-8"
          style={{ background: C.navyMid }}>
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
            style={{ background: `${C.teal}22`, color: C.teal }}>
            <Shield className="w-7 h-7" />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-2xl font-bold text-white mb-2">Secure and reliable</h3>
            <p className="leading-relaxed" style={{ color: C.lightText }}>
              Role-based access control ensures every user only sees what's relevant to them.
              Data is isolated per institution and backed by a robust audit log.
            </p>
          </div>
          <button onClick={() => setLocation("/register")}
            className="flex-shrink-0 px-6 py-3 font-semibold rounded-xl text-sm transition-opacity"
            style={{ background: C.blue, color: "#fff" }}
            onMouseEnter={e => (e.currentTarget.style.opacity = "0.88")}
            onMouseLeave={e => (e.currentTarget.style.opacity = "1")}>
            Get started
          </button>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="border-t py-24 text-center" style={{ borderColor: bdColor, background: card }}>
        <div className="max-w-2xl mx-auto px-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-6 border"
            style={{ background: `${C.blue}12`, borderColor: `${C.blue}25`, color: C.blue }}>
            Get started today
          </div>
          <h2 className="text-4xl font-bold tracking-tight mb-4" style={{ color: heading }}>
            Ready to take control of your academics?
          </h2>
          <p className="text-lg mb-8" style={{ color: muted }}>
            Join thousands of students already using EduFlow to stay on top of their studies.
          </p>
          <div className="flex items-center justify-center gap-3">
            <button onClick={() => setLocation("/register")}
              className="inline-flex items-center gap-2 px-7 py-3.5 font-semibold rounded-xl text-base text-white transition-opacity"
              style={{ background: C.blue, boxShadow: `0 8px 24px ${C.blue}35` }}
              onMouseEnter={e => (e.currentTarget.style.opacity = "0.88")}
              onMouseLeave={e => (e.currentTarget.style.opacity = "1")}>
              Create free account <ArrowRight className="w-4 h-4" />
            </button>
            <button onClick={() => setLocation("/login")}
              className="px-7 py-3.5 font-semibold rounded-xl text-base border transition-colors"
              style={{ borderColor: bdColor, color: heading, background: "transparent" }}
              onMouseEnter={e => (e.currentTarget.style.background = mutedbg)}
              onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>
              Sign in
            </button>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t py-8" style={{ borderColor: bdColor, background: bg }}>
        <div className="max-w-5xl mx-auto px-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md flex items-center justify-center" style={{ background: C.blue }}>
              <BookOpen className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-sm font-bold" style={{ color: heading }}>EduFlow</span>
          </div>
          <p className="text-sm" style={{ color: muted }}>© 2026 EduFlow. All rights reserved.</p>
          <div className="flex items-center gap-4 text-sm" style={{ color: muted }}>
            {["Privacy", "Terms", "Contact"].map(l => (
              <button key={l} className="transition-colors"
                onMouseEnter={e => (e.currentTarget.style.color = heading)}
                onMouseLeave={e => (e.currentTarget.style.color = muted)}>
                {l}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
