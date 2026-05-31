import { ReactNode } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useLocation } from "wouter";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";

interface AppLayoutProps {
  children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const { currentUser } = useAuth();
  const [, setLocation] = useLocation();

  if (!currentUser) {
    setLocation("/login");
    return null;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar role={currentUser.role} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
