import AppLayout from "@/layouts/AppLayout";
import { TASKS } from "@/data/mockData";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const HOURS = Array.from({ length: 12 }, (_, i) => i + 8);

function getWeekDates(offset: number) {
  const now = new Date();
  const day = now.getDay();
  const start = new Date(now);
  start.setDate(now.getDate() - day + offset * 7);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return d;
  });
}

export default function Schedule() {
  const [weekOffset, setWeekOffset] = useState(0);
  const weekDates = getWeekDates(weekOffset);
  const today = new Date().toDateString();

  const tasksByDate: Record<string, typeof TASKS> = {};
  TASKS.forEach((t) => {
    const key = new Date(t.deadline).toDateString();
    if (!tasksByDate[key]) tasksByDate[key] = [];
    tasksByDate[key].push(t);
  });

  const weekStart = weekDates[0];
  const weekEnd = weekDates[6];
  const formatRange = `${weekStart.toLocaleDateString("en-US", { month: "short", day: "numeric" })} – ${weekEnd.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`;

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-secondary">Schedule</h1>
            <p className="text-muted-foreground text-sm mt-1">Weekly view of your tasks and deadlines</p>
          </div>
          <div className="flex items-center gap-3 bg-white border border-border rounded-xl px-4 py-2">
            <button
              data-testid="button-prev-week"
              onClick={() => setWeekOffset((o) => o - 1)}
              className="p-1 rounded hover:bg-muted transition-colors"
            >
              <ChevronLeft className="w-4 h-4 text-muted-foreground" />
            </button>
            <span className="text-sm font-medium text-secondary w-52 text-center">{formatRange}</span>
            <button
              data-testid="button-next-week"
              onClick={() => setWeekOffset((o) => o + 1)}
              className="p-1 rounded hover:bg-muted transition-colors"
            >
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
            {weekOffset !== 0 && (
              <button
                data-testid="button-today"
                onClick={() => setWeekOffset(0)}
                className="ml-2 text-xs text-accent hover:underline font-medium"
              >
                Today
              </button>
            )}
          </div>
        </div>

        <div className="bg-white border border-border rounded-xl overflow-hidden">
          {/* Day headers */}
          <div className="grid grid-cols-8 border-b border-border">
            <div className="p-3 border-r border-border" />
            {weekDates.map((d, i) => {
              const isToday = d.toDateString() === today;
              return (
                <div
                  key={i}
                  className={`p-3 text-center border-r border-border last:border-r-0 ${isToday ? "bg-accent/5" : ""}`}
                >
                  <p className="text-xs text-muted-foreground">{DAYS[d.getDay()]}</p>
                  <p className={`text-lg font-bold mt-0.5 ${isToday ? "text-accent" : "text-secondary"}`}>
                    {d.getDate()}
                  </p>
                  {isToday && (
                    <div className="w-1.5 h-1.5 rounded-full bg-accent mx-auto mt-1" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Time slots */}
          <div className="overflow-y-auto max-h-[520px]">
            {HOURS.map((hour) => (
              <div key={hour} className="grid grid-cols-8 border-b border-border last:border-b-0 min-h-[60px]">
                <div className="p-3 border-r border-border flex items-start">
                  <span className="text-xs text-muted-foreground">
                    {hour > 12 ? `${hour - 12}PM` : hour === 12 ? "12PM" : `${hour}AM`}
                  </span>
                </div>
                {weekDates.map((d, di) => {
                  const dateKey = d.toDateString();
                  const dayTasks = tasksByDate[dateKey] || [];
                  const isToday = d.toDateString() === today;
                  return (
                    <div
                      key={di}
                      className={`p-1.5 border-r border-border last:border-r-0 ${isToday ? "bg-accent/3" : ""}`}
                    >
                      {hour === 9 && dayTasks.map((t) => (
                        <div
                          key={t.id}
                          data-testid={`schedule-task-${t.id}`}
                          className={`text-xs p-1.5 rounded-md mb-1 truncate font-medium cursor-pointer ${
                            t.priority === "high"
                              ? "bg-destructive/10 text-destructive"
                              : t.priority === "medium"
                              ? "bg-accent/10 text-accent"
                              : "bg-muted text-muted-foreground"
                          }`}
                          title={`${t.title} – ${t.course}`}
                        >
                          {t.title}
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-6 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm bg-destructive/10 border border-destructive/20" />
            <span>High Priority Deadline</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm bg-accent/10 border border-accent/20" />
            <span>Medium Priority Deadline</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm bg-muted border border-border" />
            <span>Low Priority Deadline</span>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
