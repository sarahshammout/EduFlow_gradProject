import { useState } from "react";
import AppLayout from "@/layouts/AppLayout";
import { STUDENTS } from "@/data/mockData";
import { useLocation } from "wouter";
import { Search, ChevronRight, Users } from "lucide-react";

const STATUS_COLORS: Record<string, string> = {
  "On Track": "bg-green-50 text-green-700 border-green-200",
  "At Risk": "bg-orange-50 text-orange-700 border-orange-200",
  "Delayed": "bg-destructive/10 text-destructive border-destructive/20",
};

export default function StudentList() {
  const [, setLocation] = useLocation();
  const [search, setSearch] = useState("");

  const filtered = STUDENTS.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase()) ||
    s.username.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-secondary">My Students</h1>
            <p className="text-muted-foreground text-sm mt-1">{STUDENTS.length} assigned students</p>
          </div>
        </div>

        {/* Search */}
        <div className="bg-white border border-border rounded-xl p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="search"
              data-testid="input-search-students"
              placeholder="Search by name, email, or username..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white border border-border rounded-xl p-16 text-center">
            <div className="w-14 h-14 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-7 h-7 text-muted-foreground" />
            </div>
            <p className="font-semibold text-secondary">No students found</p>
            <p className="text-muted-foreground text-sm mt-1">Try a different search term</p>
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map((s) => (
              <button
                key={s.id}
                data-testid={`student-row-${s.id}`}
                onClick={() => setLocation(`/supervisor/students/${s.id}`)}
                className="w-full bg-white border border-border rounded-xl px-6 py-4 flex items-center gap-4 hover:shadow-sm hover:border-accent/30 transition-all text-left"
              >
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  {s.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground">{s.name}</p>
                  <p className="text-sm text-muted-foreground">@{s.username} · {s.email}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs px-2.5 py-0.5 rounded-full border font-medium ${
                    s.role === "graduate" ? "bg-primary/10 text-primary border-primary/20" : "bg-muted text-muted-foreground border-border"
                  }`}>
                    {s.role === "graduate" ? "Graduate" : "Student"}
                  </span>
                  {s.projectStatus && (
                    <span className={`text-xs px-2.5 py-0.5 rounded-full border font-medium ${STATUS_COLORS[s.projectStatus]}`}>
                      {s.projectStatus}
                    </span>
                  )}
                  {s.completionPercentage !== undefined && (
                    <div className="flex items-center gap-2 w-24">
                      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                        <div className="h-full rounded-full bg-accent" style={{ width: `${s.completionPercentage}%` }} />
                      </div>
                      <span className="text-xs text-muted-foreground w-8 text-right">{s.completionPercentage}%</span>
                    </div>
                  )}
                  <span className="text-xs text-muted-foreground">{s.lastActivity}</span>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
