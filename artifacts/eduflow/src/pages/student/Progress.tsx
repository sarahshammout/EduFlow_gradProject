import AppLayout from "@/layouts/AppLayout";
import { COURSE_PROGRESS, BADGES } from "@/data/mockData";
import { Trophy, Star, Flame, CheckCircle, Clock, Book, Brain } from "lucide-react";

const BADGE_ICONS: Record<string, React.ReactNode> = {
  star: <Star className="w-5 h-5" />,
  flame: <Flame className="w-5 h-5" />,
  check: <CheckCircle className="w-5 h-5" />,
  clock: <Clock className="w-5 h-5" />,
  brain: <Brain className="w-5 h-5" />,
  book: <Book className="w-5 h-5" />,
};

const GRADE_COLORS: Record<string, string> = {
  "A": "text-green-600",
  "A-": "text-green-500",
  "B+": "text-accent",
  "B": "text-accent",
  "C+": "text-orange-500",
  "C": "text-orange-500",
};

export default function Progress() {
  const totalPoints = 1240;
  const level = Math.floor(totalPoints / 500) + 1;
  const pointsInLevel = totalPoints % 500;
  const earnedBadges = BADGES.filter((b) => b.earned);

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-secondary">Progress Tracker</h1>
          <p className="text-muted-foreground text-sm mt-1">Track your academic performance and achievements</p>
        </div>

        {/* Points + Level */}
        <div className="bg-gradient-to-br from-secondary to-primary text-white rounded-2xl p-8 flex items-center gap-8">
          <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
            <Trophy className="w-12 h-12 text-yellow-300" />
          </div>
          <div className="flex-1">
            <p className="text-white/70 text-sm font-medium uppercase tracking-wide">Academic Level</p>
            <h2 className="text-5xl font-bold mt-1">Level {level}</h2>
            <div className="mt-3">
              <div className="flex justify-between text-sm text-white/70 mb-1">
                <span>{pointsInLevel} XP</span>
                <span>500 XP to next level</span>
              </div>
              <div className="h-2.5 bg-white/20 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-yellow-300"
                  style={{ width: `${(pointsInLevel / 500) * 100}%` }}
                />
              </div>
            </div>
            <p className="text-white/60 text-sm mt-2">{totalPoints} total XP earned</p>
          </div>
          <div className="text-right">
            <p className="text-white/70 text-sm">Badges Earned</p>
            <p className="text-4xl font-bold text-yellow-300">{earnedBadges.length}</p>
          </div>
        </div>

        {/* Course progress */}
        <div className="bg-white border border-border rounded-xl p-6">
          <h2 className="font-semibold text-secondary mb-5">Course Progress</h2>
          <div className="space-y-5">
            {COURSE_PROGRESS.map((cp) => (
              <div key={cp.course}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
                      <Book className="w-4 h-4 text-accent" />
                    </div>
                    <span className="font-medium text-sm text-foreground">{cp.course}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`text-sm font-bold ${GRADE_COLORS[cp.grade] || "text-secondary"}`}>
                      {cp.grade}
                    </span>
                    <span className="text-sm font-semibold text-secondary w-10 text-right">{cp.progress}%</span>
                  </div>
                </div>
                <div className="h-2.5 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${cp.progress}%`,
                      backgroundColor: cp.progress >= 80 ? "#22C55E" : cp.progress >= 60 ? "#6C4FBF" : cp.progress >= 40 ? "#F59E0B" : "#EF4444",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Badges */}
        <div className="bg-white border border-border rounded-xl p-6">
          <h2 className="font-semibold text-secondary mb-5">Achievements</h2>
          <div className="grid grid-cols-3 gap-4">
            {BADGES.map((badge) => (
              <div
                key={badge.id}
                data-testid={`badge-${badge.id}`}
                className={`flex flex-col items-center gap-3 p-5 rounded-xl border-2 transition-all ${
                  badge.earned
                    ? "border-accent/30 bg-accent/5"
                    : "border-border bg-muted/30 opacity-50"
                }`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  badge.earned ? "bg-accent text-white" : "bg-muted text-muted-foreground"
                }`}>
                  {BADGE_ICONS[badge.icon]}
                </div>
                <div className="text-center">
                  <p className={`text-sm font-semibold ${badge.earned ? "text-secondary" : "text-muted-foreground"}`}>
                    {badge.name}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">{badge.description}</p>
                </div>
                {badge.earned && (
                  <span className="text-xs bg-accent/10 text-accent px-2 py-0.5 rounded-full font-medium">Earned</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
