import { useLocation } from "wouter";
import { UserRole } from "@/contexts/AuthContext";
import {
  LayoutDashboard,
  CheckSquare,
  Calendar,
  Timer,
  Bell,
  MessageSquare,
  TrendingUp,
  User,
  GanttChartSquare,
  History,
  Users,
  Search,
  FileText,
  Shield,
  UserPlus,
  BookOpen,
} from "lucide-react";

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
}

const studentNav: NavItem[] = [
  { label: "Dashboard", path: "/student/dashboard", icon: <LayoutDashboard className="w-5 h-5" /> },
  { label: "Tasks", path: "/student/tasks", icon: <CheckSquare className="w-5 h-5" /> },
  { label: "Schedule", path: "/student/schedule", icon: <Calendar className="w-5 h-5" /> },
  { label: "Study Timer", path: "/student/timer", icon: <Timer className="w-5 h-5" /> },
  { label: "Notifications", path: "/student/notifications", icon: <Bell className="w-5 h-5" /> },
  { label: "AI Assistant", path: "/student/ai", icon: <MessageSquare className="w-5 h-5" /> },
  { label: "Progress", path: "/student/progress", icon: <TrendingUp className="w-5 h-5" /> },
  { label: "Profile", path: "/student/profile", icon: <User className="w-5 h-5" /> },
];

const graduateNav: NavItem[] = [
  { label: "Dashboard", path: "/student/dashboard", icon: <LayoutDashboard className="w-5 h-5" /> },
  { label: "Graduation Project", path: "/graduate/project", icon: <GanttChartSquare className="w-5 h-5" /> },
  { label: "Tasks", path: "/student/tasks", icon: <CheckSquare className="w-5 h-5" /> },
  { label: "Schedule", path: "/student/schedule", icon: <Calendar className="w-5 h-5" /> },
  { label: "Study Timer", path: "/student/timer", icon: <Timer className="w-5 h-5" /> },
  { label: "Submission History", path: "/graduate/history", icon: <History className="w-5 h-5" /> },
  { label: "Notifications", path: "/graduate/notifications", icon: <Bell className="w-5 h-5" /> },
  { label: "AI Assistant", path: "/student/ai", icon: <MessageSquare className="w-5 h-5" /> },
  { label: "Progress", path: "/student/progress", icon: <TrendingUp className="w-5 h-5" /> },
  { label: "Profile", path: "/student/profile", icon: <User className="w-5 h-5" /> },
];

const supervisorNav: NavItem[] = [
  { label: "Dashboard", path: "/supervisor/dashboard", icon: <LayoutDashboard className="w-5 h-5" /> },
  { label: "My Students", path: "/supervisor/students", icon: <Users className="w-5 h-5" /> },
  { label: "Search Students", path: "/supervisor/search", icon: <Search className="w-5 h-5" /> },
  { label: "Submissions", path: "/supervisor/submissions", icon: <FileText className="w-5 h-5" /> },
  { label: "Notifications", path: "/supervisor/notifications", icon: <Bell className="w-5 h-5" /> },
  { label: "Profile", path: "/supervisor/profile", icon: <User className="w-5 h-5" /> },
];

const adminNav: NavItem[] = [
  { label: "Dashboard", path: "/admin/dashboard", icon: <LayoutDashboard className="w-5 h-5" /> },
  { label: "User Management", path: "/admin/users", icon: <Shield className="w-5 h-5" /> },
  { label: "Add User", path: "/admin/users/new", icon: <UserPlus className="w-5 h-5" /> },
];

const NAV_MAP: Record<UserRole, NavItem[]> = {
  student: studentNav,
  graduate: graduateNav,
  supervisor: supervisorNav,
  admin: adminNav,
};

interface SidebarProps {
  role: UserRole;
}

export default function Sidebar({ role }: SidebarProps) {
  const [location, setLocation] = useLocation();
  const navItems = NAV_MAP[role] || studentNav;

  const isActive = (path: string) => {
    if (path === "/graduate/project") {
      return location === path || location.startsWith("/graduate/project/phase");
    }
    return location === path || location.startsWith(path + "/");
  };

  return (
    <aside className="w-64 flex-shrink-0 h-screen flex flex-col sticky top-0" style={{ background: "#141838" }}>
      <div className="h-16 flex items-center px-6 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">EduFlow</span>
        </div>
      </div>
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.path}>
              <button
                data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                onClick={() => setLocation(item.path)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive(item.path)
                    ? "bg-accent text-white"
                    : "text-white/70 hover:text-white hover:bg-card/10"
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-2 px-3 py-2">
          <div className="w-2 h-2 rounded-full bg-green-400" />
          <span className="text-xs text-white/50">Connected</span>
        </div>
      </div>
    </aside>
  );
}
