import { useState } from "react";
import AppLayout from "@/layouts/AppLayout";
import { APP_USERS, AppUser } from "@/data/mockData";
import { useLocation } from "wouter";
import { Plus, Search, ToggleLeft, ToggleRight, Trash2, Shield } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";

const ROLE_COLORS: Record<string, string> = {
  student: "bg-secondary/10 text-secondary border-secondary/20",
  graduate: "bg-primary/10 text-primary border-primary/20",
  supervisor: "bg-accent/10 text-accent border-accent/20",
  admin: "bg-green-50 text-green-700 border-green-200",
};

export default function UserManagement() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [users, setUsers] = useState<AppUser[]>(APP_USERS);
  const [search, setSearch] = useState("");
  const [filterRole, setFilterRole] = useState("all");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = users
    .filter((u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
    )
    .filter((u) => filterRole === "all" || u.role === filterRole);

  const toggleStatus = (id: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, status: u.status === "active" ? "disabled" : "active" } : u
      )
    );
    const user = users.find((u) => u.id === id);
    const newStatus = user?.status === "active" ? "disabled" : "active";
    toast({ title: `User ${newStatus}`, description: `${user?.name} has been ${newStatus}.` });
  };

  const handleDelete = (id: string) => {
    const user = users.find((u) => u.id === id);
    setUsers((prev) => prev.filter((u) => u.id !== id));
    setDeleteId(null);
    toast({ title: "User removed", description: `${user?.name} has been removed from the system.` });
  };

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-secondary">User Management</h1>
            <p className="text-muted-foreground text-sm mt-1">{users.length} total users in the system</p>
          </div>
          <button
            data-testid="button-add-user"
            onClick={() => setLocation("/admin/users/new")}
            className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white rounded-lg hover:bg-accent transition-colors text-sm font-medium"
          >
            <Plus className="w-4 h-4" />
            Add User
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white border border-border rounded-xl p-4 flex gap-3 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="search"
              data-testid="input-search-users"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <select
            data-testid="select-filter-role"
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            className="text-sm border border-border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring bg-white"
          >
            <option value="all">All Roles</option>
            <option value="student">Students</option>
            <option value="graduate">Graduate Students</option>
            <option value="supervisor">Supervisors</option>
            <option value="admin">Admins</option>
          </select>
        </div>

        {/* User table */}
        <div className="bg-white border border-border rounded-xl overflow-hidden">
          <table className="w-full">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">User</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Role</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Status</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Joined</th>
                <th className="text-right px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-12 text-muted-foreground text-sm">
                    No users found
                  </td>
                </tr>
              ) : (
                filtered.map((u) => (
                  <tr key={u.id} data-testid={`user-row-${u.id}`} className="hover:bg-muted/30 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                          {u.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{u.name}</p>
                          <p className="text-xs text-muted-foreground">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full border capitalize ${ROLE_COLORS[u.role]}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                        u.status === "active" ? "bg-green-50 text-green-700" : "bg-destructive/10 text-destructive"
                      }`}>
                        {u.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm text-muted-foreground">{u.joinedDate}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          data-testid={`button-toggle-status-${u.id}`}
                          onClick={() => toggleStatus(u.id)}
                          title={u.status === "active" ? "Disable user" : "Enable user"}
                          className={`p-1.5 rounded-lg transition-colors ${
                            u.status === "active"
                              ? "text-green-600 hover:bg-green-50"
                              : "text-muted-foreground hover:bg-muted"
                          }`}
                        >
                          {u.status === "active"
                            ? <ToggleRight className="w-5 h-5" />
                            : <ToggleLeft className="w-5 h-5" />
                          }
                        </button>
                        {u.role !== "admin" && (
                          <button
                            data-testid={`button-delete-user-${u.id}`}
                            onClick={() => setDeleteId(u.id)}
                            className="p-1.5 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Dialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Remove User</DialogTitle>
          </DialogHeader>
          <p className="text-muted-foreground text-sm">
            Are you sure you want to remove{" "}
            <span className="font-semibold text-foreground">
              {users.find((u) => u.id === deleteId)?.name}
            </span>{" "}
            from the system? This action cannot be undone.
          </p>
          <DialogFooter>
            <button
              onClick={() => setDeleteId(null)}
              className="px-4 py-2 text-sm font-medium border border-border rounded-lg hover:bg-muted"
            >
              Cancel
            </button>
            <button
              data-testid="button-confirm-delete-user"
              onClick={() => deleteId && handleDelete(deleteId)}
              className="px-4 py-2 text-sm font-medium bg-destructive text-white rounded-lg hover:bg-destructive/90"
            >
              Remove User
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
}
