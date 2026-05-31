import { useState } from "react";
import AppLayout from "@/layouts/AppLayout";
import { NOTIFICATIONS, Notification } from "@/data/mockData";
import { Bell, CheckCheck, Clock, MessageSquare, CheckCircle, Info } from "lucide-react";

const TYPE_CONFIG = {
  deadline: { icon: <Clock className="w-4 h-4" />, color: "text-orange-500", bg: "bg-orange-50" },
  feedback: { icon: <MessageSquare className="w-4 h-4" />, color: "text-accent", bg: "bg-accent/10" },
  approval: { icon: <CheckCircle className="w-4 h-4" />, color: "text-green-600", bg: "bg-green-50" },
  system: { icon: <Info className="w-4 h-4" />, color: "text-secondary", bg: "bg-secondary/10" },
};

export default function Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>(NOTIFICATIONS);
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const markAllRead = () => setNotifications((n) => n.map((x) => ({ ...x, read: true })));
  const markRead = (id: string) => setNotifications((n) => n.map((x) => x.id === id ? { ...x, read: true } : x));

  const filtered = filter === "unread" ? notifications.filter((n) => !n.read) : notifications;
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-secondary">Notifications</h1>
            <p className="text-muted-foreground text-sm mt-1">
              {unreadCount > 0 ? `${unreadCount} unread notifications` : "All caught up!"}
            </p>
          </div>
          {unreadCount > 0 && (
            <button
              data-testid="button-mark-all-read"
              onClick={markAllRead}
              className="flex items-center gap-2 text-sm text-accent hover:underline font-medium"
            >
              <CheckCheck className="w-4 h-4" />
              Mark all read
            </button>
          )}
        </div>

        <div className="flex gap-2">
          {["all", "unread"].map((f) => (
            <button
              key={f}
              data-testid={`button-filter-${f}`}
              onClick={() => setFilter(f as "all" | "unread")}
              className={`px-4 py-1.5 text-sm font-medium rounded-full transition-colors ${
                filter === f
                  ? "bg-accent text-white"
                  : "bg-white border border-border text-muted-foreground hover:border-accent hover:text-accent"
              }`}
            >
              {f === "all" ? "All" : `Unread (${unreadCount})`}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white border border-border rounded-xl p-16 text-center">
            <div className="w-14 h-14 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Bell className="w-7 h-7 text-muted-foreground" />
            </div>
            <p className="font-semibold text-secondary">No notifications</p>
            <p className="text-muted-foreground text-sm mt-1">You're all caught up!</p>
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map((n) => {
              const config = TYPE_CONFIG[n.type];
              return (
                <div
                  key={n.id}
                  data-testid={`notification-${n.id}`}
                  onClick={() => markRead(n.id)}
                  className={`bg-white border border-border rounded-xl p-5 flex items-start gap-4 cursor-pointer hover:shadow-sm transition-all ${
                    !n.read ? "border-l-4 border-l-accent" : ""
                  }`}
                >
                  <div className={`w-10 h-10 ${config.bg} rounded-lg flex items-center justify-center flex-shrink-0 ${config.color}`}>
                    {config.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="font-semibold text-sm text-foreground">{n.title}</p>
                      {!n.read && (
                        <span className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{n.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">{n.timestamp}</p>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0 ${
                    n.type === "deadline" ? "bg-orange-50 text-orange-600" :
                    n.type === "feedback" ? "bg-accent/10 text-accent" :
                    n.type === "approval" ? "bg-green-50 text-green-600" :
                    "bg-muted text-muted-foreground"
                  }`}>
                    {n.type}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
