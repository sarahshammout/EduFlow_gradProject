import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext";

import Landing from "@/pages/auth/Landing";
import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";
import ForgotPassword from "@/pages/auth/ForgotPassword";
import EmailSent from "@/pages/auth/EmailSent";

import StudentDashboard from "@/pages/student/Dashboard";
import Tasks from "@/pages/student/Tasks";
import TaskForm from "@/pages/student/TaskForm";
import Schedule from "@/pages/student/Schedule";
import Timer from "@/pages/student/Timer";
import Notifications from "@/pages/student/Notifications";
import AIAssistant from "@/pages/student/AIAssistant";
import Progress from "@/pages/student/Progress";
import Profile from "@/pages/student/Profile";

import ProjectDashboard from "@/pages/graduate/ProjectDashboard";
import PhaseDetail from "@/pages/graduate/PhaseDetail";
import SubmissionHistory from "@/pages/graduate/SubmissionHistory";
import GraduateNotifications from "@/pages/graduate/GraduateNotifications";

import SupervisorDashboard from "@/pages/supervisor/SupervisorDashboard";
import StudentList from "@/pages/supervisor/StudentList";
import SearchStudent from "@/pages/supervisor/SearchStudent";
import StudentProfile from "@/pages/supervisor/StudentProfile";
import ViewSubmission from "@/pages/supervisor/ViewSubmission";
import SupervisorNotifications from "@/pages/supervisor/SupervisorNotifications";
import SupervisorProfile from "@/pages/supervisor/SupervisorProfile";

import AdminDashboard from "@/pages/admin/AdminDashboard";
import UserManagement from "@/pages/admin/UserManagement";
import AddUser from "@/pages/admin/AddUser";

const PUBLIC_ROUTES = ["/", "/login", "/register", "/forgot-password", "/email-sent"];

const DASH_MAP: Record<string, string> = {
  student: "/student/dashboard",
  graduate: "/graduate/project",
  supervisor: "/supervisor/dashboard",
  admin: "/admin/dashboard",
};

function AppRoutes() {
  const { currentUser } = useAuth();
  const [location, setLocation] = useLocation();

  useEffect(() => {
    if (!currentUser && !PUBLIC_ROUTES.includes(location)) {
      setLocation("/login");
    }
    if (currentUser && PUBLIC_ROUTES.includes(location) && location !== "/") {
      setLocation(DASH_MAP[currentUser.role] || "/student/dashboard");
    }
  }, [currentUser, location, setLocation]);

  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/forgot-password" component={ForgotPassword} />
      <Route path="/email-sent" component={EmailSent} />

      <Route path="/student/dashboard" component={StudentDashboard} />
      <Route path="/student/tasks" component={Tasks} />
      <Route path="/student/tasks/new">{() => <TaskForm mode="add" />}</Route>
      <Route path="/student/tasks/:id/edit">{() => <TaskForm mode="edit" />}</Route>
      <Route path="/student/schedule" component={Schedule} />
      <Route path="/student/timer" component={Timer} />
      <Route path="/student/notifications" component={Notifications} />
      <Route path="/student/ai" component={AIAssistant} />
      <Route path="/student/progress" component={Progress} />
      <Route path="/student/profile" component={Profile} />

      <Route path="/graduate/project" component={ProjectDashboard} />
      <Route path="/graduate/project/phase/:phaseId" component={PhaseDetail} />
      <Route path="/graduate/history" component={SubmissionHistory} />
      <Route path="/graduate/notifications" component={GraduateNotifications} />

      <Route path="/supervisor/dashboard" component={SupervisorDashboard} />
      <Route path="/supervisor/students" component={StudentList} />
      <Route path="/supervisor/students/:id" component={StudentProfile} />
      <Route path="/supervisor/search" component={SearchStudent} />
      <Route path="/supervisor/submissions" component={ViewSubmission} />
      <Route path="/supervisor/submissions/:id" component={ViewSubmission} />
      <Route path="/supervisor/notifications" component={SupervisorNotifications} />
      <Route path="/supervisor/profile" component={SupervisorProfile} />

      <Route path="/admin/dashboard" component={AdminDashboard} />
      <Route path="/admin/users" component={UserManagement} />
      <Route path="/admin/users/new" component={AddUser} />

      <Route>
        <div className="min-h-screen flex items-center justify-center bg-background">
          <div className="text-center">
            <h1 className="text-6xl font-bold text-secondary mb-3">404</h1>
            <p className="text-muted-foreground mb-6">This page doesn't exist</p>
            <button
              onClick={() => setLocation("/")}
              className="px-5 py-2.5 bg-primary text-white rounded-lg hover:bg-accent transition-colors"
            >
              Go Home
            </button>
          </div>
        </div>
      </Route>
    </Switch>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <AppRoutes />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
