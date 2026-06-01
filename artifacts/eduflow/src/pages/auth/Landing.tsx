import { useLocation } from "wouter";
import { BookOpen, CheckCircle2, GraduationCap, Bot, Trophy, Sun, Moon } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

/* ─────────────────────────────────────────────────────────────
   The landing page always renders in the Figma dark palette,
   regardless of the app-wide theme toggle.
───────────────────────────────────────────────────────────── */
export default function Landing() {
  const [, setLocation] = useLocation();
  const { theme, toggleTheme } = useTheme();

  return (
    /* Force dark background with the exact Figma navy */
    <div
      className="min-h-screen overflow-hidden relative font-sans"
      style={{ backgroundColor: "hsl(226 55% 7%)", color: "#fff" }}
    >
      {/* ── Decorative circles ── */}
      <div
        className="absolute rounded-full blur-0 pointer-events-none"
        style={{
          width: 480,
          height: 480,
          background: "hsl(228 60% 22%)",
          top: -60,
          left: "8%",
          borderRadius: "50%",
          opacity: 0.85,
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 340,
          height: 340,
          background: "hsl(192 58% 16%)",
          bottom: 20,
          right: "6%",
          borderRadius: "50%",
          opacity: 0.9,
        }}
      />

      {/* ── Navbar ── */}
      <nav
        className="relative z-20 flex items-center justify-between px-10 py-5"
      >
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "hsl(221 83% 53%)" }}
          >
            <BookOpen className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-bold text-white tracking-tight">EduFlow</span>
        </div>

        {/* Center nav */}
        <div className="hidden md:flex items-center gap-1">
          {["Features", "About", "Contact"].map((item) => (
            <button
              key={item}
              className="px-4 py-1.5 text-sm transition-colors rounded-md"
              style={{ color: "hsl(225 25% 72%)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "hsl(225 25% 72%)")}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            title={theme === "dark" ? "Light mode" : "Dark mode"}
            className="p-2 rounded-md transition-colors"
            style={{ color: "hsl(225 25% 62%)" }}
          >
            {theme === "dark"
              ? <Sun className="w-4 h-4" />
              : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setLocation("/login")}
            className="px-4 py-1.5 text-sm font-medium rounded-lg border transition-colors"
            style={{
              border: "1px solid hsl(226 45% 28%)",
              color: "#fff",
              background: "transparent",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "hsl(226 50% 14%)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "transparent";
            }}
          >
            Sign In
          </button>

          <button
            onClick={() => setLocation("/register")}
            className="px-4 py-1.5 text-sm font-semibold rounded-lg transition-opacity"
            style={{ background: "hsl(221 83% 53%)", color: "#fff" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = "0.88")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = "1")}
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* ── Hero ── */}
      <div className="relative z-10 flex flex-col lg:flex-row items-center gap-12 px-10 pt-14 pb-20 max-w-7xl mx-auto">

        {/* Left column */}
        <div className="flex-1 min-w-0">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-8"
            style={{
              background: "hsl(226 52% 15%)",
              color: "hsl(221 83% 65%)",
              border: "1px solid hsl(226 50% 22%)",
            }}
          >
            <span style={{ color: "hsl(221 83% 65%)" }}>✦</span>
            Academic Management Platform
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-6xl font-bold leading-[1.1] tracking-tight mb-6">
            <span className="text-white">Manage Your</span>
            <br />
            <span style={{ color: "hsl(221 83% 62%)" }}>Academic Journey</span>
            <br />
            <span className="text-white">Smarter</span>
          </h1>

          {/* Subtitle */}
          <p
            className="text-lg leading-relaxed mb-10 max-w-lg"
            style={{ color: "hsl(225 20% 68%)" }}
          >
            One platform for tasks, graduation projects,<br />
            AI assistance, progress tracking and supervisor feedback.
          </p>

          {/* CTAs */}
          <div className="flex items-center gap-3 mb-14">
            <button
              onClick={() => setLocation("/register")}
              className="px-6 py-3 text-base font-semibold rounded-xl transition-opacity"
              style={{ background: "hsl(221 83% 53%)", color: "#fff" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = "0.88")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = "1")}
            >
              Get Started Free
            </button>

            <button
              onClick={() => setLocation("/login")}
              className="px-6 py-3 text-base font-semibold rounded-xl transition-colors"
              style={{
                background: "hsl(226 50% 14%)",
                color: "#fff",
                border: "1px solid hsl(226 45% 22%)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "hsl(226 50% 18%)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "hsl(226 50% 14%)";
              }}
            >
              Watch Demo
            </button>
          </div>

          {/* Stats strip */}
          <div
            className="inline-flex items-center gap-8 px-7 py-4 rounded-2xl"
            style={{
              background: "hsl(226 50% 11%)",
              border: "1px solid hsl(226 45% 18%)",
            }}
          >
            {[
              { value: "500+", label: "Students" },
              { value: "50+", label: "Supervisors" },
              { value: "99%", label: "Uptime" },
              { value: "AI", label: "Powered" },
            ].map((s, i) => (
              <div key={s.label} className="text-center">
                <div
                  className="text-xl font-bold"
                  style={{ color: i === 2 ? "hsl(221 83% 62%)" : "#fff" }}
                >
                  {s.value}
                </div>
                <div className="text-xs mt-0.5" style={{ color: "hsl(225 20% 55%)" }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right column — Feature cards 2×2 */}
        <div className="flex-shrink-0 w-full lg:w-[440px] grid grid-cols-2 gap-4">
          {[
            {
              icon: <CheckCircle2 className="w-5 h-5" />,
              iconBg: "hsl(226 52% 18%)",
              title: "Task Management",
              desc: "Organize tasks with deadlines & priorities",
            },
            {
              icon: <GraduationCap className="w-5 h-5" />,
              iconBg: "hsl(226 52% 18%)",
              title: "Graduation Projects",
              desc: "Submit progress & receive supervisor feedback",
            },
            {
              icon: <Bot className="w-5 h-5" />,
              iconBg: "hsl(192 60% 18%)",
              title: "AI Assistance",
              desc: "Smart academic recommendations powered by AI",
            },
            {
              icon: <Trophy className="w-5 h-5" />,
              iconBg: "hsl(38 70% 22%)",
              title: "Gamification",
              desc: "Earn points for consistent study habits",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-2xl p-5 flex flex-col gap-3 transition-all duration-200"
              style={{
                background: "hsl(226 50% 12%)",
                border: "1px solid hsl(226 45% 18%)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "hsl(221 83% 40%)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "hsl(226 45% 18%)";
              }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: card.iconBg, color: "#fff" }}
              >
                {card.icon}
              </div>
              <div>
                <div className="text-sm font-semibold text-white mb-1">{card.title}</div>
                <div className="text-xs leading-relaxed" style={{ color: "hsl(225 20% 60%)" }}>
                  {card.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
