import { createContext, useContext, useState, ReactNode } from "react";

export type UserRole = "student" | "graduate" | "supervisor" | "admin";

export interface CurrentUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

interface AuthContextType {
  currentUser: CurrentUser | null;
  login: (email: string, password: string) => { success: boolean; error?: string };
  register: (name: string, email: string, password: string, role: UserRole) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const MOCK_USERS: CurrentUser[] = [
  { id: "1", name: "Sarah Ahmed", email: "sarah@edu.com", role: "student" },
  { id: "2", name: "Omar Hassan", email: "omar@edu.com", role: "graduate" },
  { id: "3", name: "Dr. Layla Nasser", email: "layla@edu.com", role: "supervisor" },
  { id: "4", name: "Admin User", email: "admin@edu.com", role: "admin" },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);

  const login = (email: string, _password: string) => {
    const user = MOCK_USERS.find((u) => u.email === email);
    if (user) {
      setCurrentUser(user);
      return { success: true };
    }
    return { success: false, error: "Invalid email or password. Please try again." };
  };

  const register = (name: string, email: string, _password: string, role: UserRole) => {
    const newUser: CurrentUser = {
      id: String(Date.now()),
      name,
      email,
      role,
    };
    setCurrentUser(newUser);
    return true;
  };

  const logout = () => setCurrentUser(null);

  return (
    <AuthContext.Provider value={{ currentUser, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
