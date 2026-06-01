import { Bell, Search, LogOut, ChevronDown, Sun, Moon } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import { NOTIFICATIONS } from "@/data/mockData";
import { useLocation } from "wouter";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [, setLocation] = useLocation();
  const [searchValue, setSearchValue] = useState("");
  const unread = NOTIFICATIONS.filter((n) => !n.read).length;

  const handleLogout = () => {
    logout();
    setLocation("/");
  };

  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  const getRoleLabel = (role: string) => {
    const map: Record<string, string> = {
      student: "Student",
      graduate: "Graduate Student",
      supervisor: "Supervisor",
      admin: "Administrator",
    };
    return map[role] || role;
  };

  return (
    <header className="h-16 bg-card border-b border-border flex items-center px-6 sticky top-0 z-10">
      {/* Left spacer */}
      <div className="flex-1" />

      {/* Center search */}
      <div className="flex-1 flex justify-center">
        <div className="w-full max-w-sm">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search tasks, courses, students..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              data-testid="input-search"
              className="w-full pl-9 pr-4 py-2 text-sm bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground"
            />
          </div>
        </div>
      </div>

      {/* Right controls */}
      <div className="flex-1 flex items-center justify-end gap-3">
        <button
          onClick={toggleTheme}
          title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
          className="relative p-2 rounded-lg hover:bg-muted transition-colors group"
        >
          <span className="relative w-5 h-5 flex items-center justify-center">
            <Sun
              className={`w-5 h-5 text-muted-foreground transition-all duration-300 ${
                theme === "dark" ? "opacity-100 rotate-0 scale-100" : "opacity-0 rotate-90 scale-50 absolute"
              }`}
            />
            <Moon
              className={`w-5 h-5 text-muted-foreground transition-all duration-300 ${
                theme === "light" ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-50 absolute"
              }`}
            />
          </span>
        </button>

        <Popover>
          <PopoverTrigger asChild>
            <button
              data-testid="button-notifications"
              className="relative p-2 rounded-lg hover:bg-muted transition-colors"
            >
              <Bell className="w-5 h-5 text-muted-foreground" />
              {unread > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-destructive text-destructive-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                  {unread}
                </span>
              )}
            </button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-80 p-0">
            <div className="p-4 border-b border-border">
              <h3 className="font-semibold text-sm">Notifications</h3>
              {unread > 0 && (
                <p className="text-xs text-muted-foreground mt-0.5">{unread} unread</p>
              )}
            </div>
            <div className="max-h-64 overflow-y-auto divide-y divide-border">
              {NOTIFICATIONS.slice(0, 4).map((n) => (
                <div
                  key={n.id}
                  className={`px-4 py-3 text-sm transition-colors hover:bg-muted cursor-pointer ${!n.read ? "bg-accent/5" : ""}`}
                >
                  <div className="flex items-start gap-2">
                    {!n.read && (
                      <span className="mt-1.5 w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                    )}
                    <div className={!n.read ? "" : "pl-4"}>
                      <p className="font-medium text-foreground">{n.title}</p>
                      <p className="text-muted-foreground text-xs mt-0.5">{n.message}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </PopoverContent>
        </Popover>

        {currentUser && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                data-testid="button-user-menu"
                className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-lg hover:bg-muted transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold">
                  {getInitials(currentUser.name)}
                </div>
                <div className="hidden md:block text-left">
                  <p className="text-sm font-medium text-foreground leading-none">{currentUser.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{getRoleLabel(currentUser.role)}</p>
                </div>
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem
                data-testid="menu-item-profile"
                onClick={() => {
                  const profileMap: Record<string, string> = {
                    student: "/student/profile",
                    graduate: "/student/profile",
                    supervisor: "/supervisor/profile",
                    admin: "/admin/dashboard",
                  };
                  setLocation(profileMap[currentUser.role] || "/");
                }}
              >
                Profile & Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                data-testid="menu-item-logout"
                className="text-destructive focus:text-destructive"
                onClick={handleLogout}
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </header>
  );
}
