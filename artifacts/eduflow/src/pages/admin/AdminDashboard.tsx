import AppLayout from "@/layouts/AppLayout";
import { APP_USERS } from "@/data/mockData";
import { useLocation } from "wouter";
import { Users, Shield, UserCheck, UserX, Activity, ChevronRight } from "lucide-react";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();

  const byRole = {
    student: APP_USERS.filter((u) => u.role === "student").length,
    graduate: APP_USERS.filter((u) => u.role === "graduate").length,
    supervisor: APP_USERS.filter((u) => u.role === "supervisor").length,
    admin: APP_USERS.filter((u) => u.role === "admin").length,
  };

  const active = APP_USERS.filter((u) => u.status === "active").length;
  const disabled = APP_USERS.filter((u) => u.status === "disabled").length;

  const recentUsers = APP_USERS.slice(0, 5);

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-secondary">Admin Dashboard</h1>
          <p className="text-muted-foreground text-sm mt-1">System overview and user management</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Total Users", value: APP_USERS.length, icon: <Users className="w-5 h-5" />, color: "text-secondary", bg: "bg-secondary/10", action: () => setLocation("/admin/users") },
            { label: "Active", value: active, icon: <UserCheck className="w-5 h-5" />, color: "text-green-600", bg: "bg-green-50", action: () => setLocation("/admin/users") },
            { label: "Disabled", value: disabled, icon: <UserX className="w-5 h-5" />, color: "text-destructive", bg: "bg-destructive/10", action: () => setLocation("/admin/users") },
            { label: "Admins", value: byRole.admin, icon: <Shield className="w-5 h-5" />, color: "text-primary", bg: "bg-primary/10", action: () => {} },
          ].map((s) => (
            <button
              key={s.label}
              data-testid={`admin-stat-${s.label.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={s.action}
              className="bg-white border border-border rounded-xl p-5 text-left hover:shadow-md transition-all"
            >
              <div className={`w-10 h-10 ${s.bg} rounded-lg flex items-center justify-center ${s.color} mb-3`}>
                {s.icon}
              </div>
              <p className="text-2xl font-bold text-foreground">{s.value}</p>
              <p className="text-sm text-muted-foreground mt-0.5">{s.label}</p>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-6">
          {/* Role breakdown */}
          <div className="bg-white border border-border rounded-xl p-6">
            <h2 className="font-semibold text-secondary mb-5">Users by Role</h2>
            <div className="space-y-4">
              {[
                { role: "Students", count: byRole.student, color: "#1B2A6B" },
                { role: "Graduate Students", count: byRole.graduate, color: "#3D1A6E" },
                { role: "Supervisors", count: byRole.supervisor, color: "#6C4FBF" },
                { role: "Administrators", count: byRole.admin, color: "#22C55E" },
              ].map((item) => (
                <div key={item.role}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-foreground font-medium">{item.role}</span>
                    <span className="text-muted-foreground font-semibold">{item.count}</span>
                  </div>
                  <div className="h-2.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${(item.count / APP_USERS.length) * 100}%`,
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick actions */}
          <div className="space-y-4">
            <div className="bg-white border border-border rounded-xl p-6">
              <h2 className="font-semibold text-secondary mb-4">Quick Actions</h2>
              <div className="space-y-2">
                {[
                  { label: "Manage all users", path: "/admin/users" },
                  { label: "Add new user", path: "/admin/users/new" },
                ].map((action) => (
                  <button
                    key={action.label}
                    data-testid={`admin-action-${action.label.slice(0, 10)}`}
                    onClick={() => setLocation(action.path)}
                    className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors text-sm font-medium text-secondary"
                  >
                    {action.label}
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white border border-border rounded-xl p-6">
              <h2 className="font-semibold text-secondary mb-3 flex items-center gap-2">
                <Activity className="w-4 h-4 text-accent" />
                System Status
              </h2>
              <div className="space-y-2">
                {[
                  { label: "Database", status: "Operational" },
                  { label: "API Server", status: "Operational" },
                  { label: "AI Assistant", status: "Operational" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="flex items-center gap-1.5 text-green-600 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Recent users */}
        <div className="bg-white border border-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-secondary">Recent Users</h2>
            <button
              data-testid="link-view-all-users"
              onClick={() => setLocation("/admin/users")}
              className="text-xs text-accent hover:underline"
            >
              View all
            </button>
          </div>
          <div className="space-y-2">
            {recentUsers.map((u) => (
              <div key={u.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted transition-colors">
                <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-white text-sm font-bold">
                  {u.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{u.name}</p>
                  <p className="text-xs text-muted-foreground">{u.email}</p>
                </div>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-muted text-muted-foreground font-medium capitalize">
                  {u.role}
                </span>
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                  u.status === "active" ? "bg-green-50 text-green-700" : "bg-destructive/10 text-destructive"
                }`}>
                  {u.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
