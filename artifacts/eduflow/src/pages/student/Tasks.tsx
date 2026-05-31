import { useState } from "react";
import AppLayout from "@/layouts/AppLayout";
import { TASKS, Task, COURSES } from "@/data/mockData";
import { Plus, Search, Trash2, Pencil, Filter } from "lucide-react";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-50 text-yellow-700 border-yellow-200",
  "in-progress": "bg-accent/10 text-accent border-accent/20",
  completed: "bg-green-50 text-green-700 border-green-200",
};

const PRIORITY_COLORS: Record<string, string> = {
  high: "bg-red-50 text-red-600",
  medium: "bg-orange-50 text-orange-600",
  low: "bg-muted text-muted-foreground",
};

export default function Tasks() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [tasks, setTasks] = useState<Task[]>(TASKS);
  const [search, setSearch] = useState("");
  const [filterCourse, setFilterCourse] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [sortBy, setSortBy] = useState("deadline");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = tasks
    .filter((t) => t.title.toLowerCase().includes(search.toLowerCase()))
    .filter((t) => filterCourse === "all" || t.course === filterCourse)
    .filter((t) => filterStatus === "all" || t.status === filterStatus)
    .sort((a, b) => {
      if (sortBy === "deadline") return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
      if (sortBy === "priority") {
        const p: Record<string, number> = { high: 0, medium: 1, low: 2 };
        return p[a.priority] - p[b.priority];
      }
      return a.title.localeCompare(b.title);
    });

  const handleDelete = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    setDeleteId(null);
    toast({ title: "Task deleted", description: "The task has been removed successfully." });
  };

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-secondary">Tasks</h1>
            <p className="text-muted-foreground text-sm mt-1">{tasks.length} tasks total · {tasks.filter((t) => t.status === "completed").length} completed</p>
          </div>
          <button
            data-testid="button-add-task"
            onClick={() => setLocation("/student/tasks/new")}
            className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white rounded-lg hover:bg-accent transition-colors text-sm font-medium"
          >
            <Plus className="w-4 h-4" />
            Add Task
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white border border-border rounded-xl p-4 flex flex-wrap gap-3 items-center">
          <div className="relative flex-1 min-w-48">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="search"
              data-testid="input-search-tasks"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <select
              data-testid="select-filter-course"
              value={filterCourse}
              onChange={(e) => setFilterCourse(e.target.value)}
              className="text-sm border border-border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring bg-white"
            >
              <option value="all">All Courses</option>
              {COURSES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <select
              data-testid="select-filter-status"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="text-sm border border-border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring bg-white"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
            <select
              data-testid="select-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-sm border border-border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring bg-white"
            >
              <option value="deadline">Sort: Deadline</option>
              <option value="priority">Sort: Priority</option>
              <option value="title">Sort: Name</option>
            </select>
          </div>
        </div>

        {/* Task list */}
        {filtered.length === 0 ? (
          <div className="bg-white border border-border rounded-xl p-16 text-center">
            <div className="w-14 h-14 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Filter className="w-7 h-7 text-muted-foreground" />
            </div>
            <p className="font-semibold text-secondary">No tasks found</p>
            <p className="text-muted-foreground text-sm mt-1">Try adjusting your filters or add a new task</p>
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map((task) => (
              <div
                key={task.id}
                data-testid={`task-row-${task.id}`}
                className="bg-white border border-border rounded-xl px-5 py-4 flex items-center gap-4 hover:shadow-sm transition-all"
              >
                <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${
                  task.priority === "high" ? "bg-destructive" :
                  task.priority === "medium" ? "bg-orange-400" : "bg-muted-foreground"
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground">{task.title}</p>
                  <p className="text-sm text-muted-foreground mt-0.5">{task.course}</p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${PRIORITY_COLORS[task.priority]}`}>
                    {task.priority}
                  </span>
                  <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${STATUS_COLORS[task.status]}`}>
                    {task.status}
                  </span>
                  <span className="text-sm text-muted-foreground w-24 text-right">{task.deadline}</span>
                  <div className="flex items-center gap-1">
                    <button
                      data-testid={`button-edit-task-${task.id}`}
                      onClick={() => setLocation(`/student/tasks/${task.id}/edit`)}
                      className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-secondary"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      data-testid={`button-delete-task-${task.id}`}
                      onClick={() => setDeleteId(task.id)}
                      className="p-1.5 rounded-lg hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Delete confirmation modal */}
      <Dialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Task</DialogTitle>
          </DialogHeader>
          <p className="text-muted-foreground text-sm">
            Are you sure you want to delete this task? This action cannot be undone.
          </p>
          <DialogFooter>
            <button
              data-testid="button-cancel-delete"
              onClick={() => setDeleteId(null)}
              className="px-4 py-2 text-sm font-medium border border-border rounded-lg hover:bg-muted transition-colors"
            >
              Cancel
            </button>
            <button
              data-testid="button-confirm-delete"
              onClick={() => deleteId && handleDelete(deleteId)}
              className="px-4 py-2 text-sm font-medium bg-destructive text-white rounded-lg hover:bg-destructive/90 transition-colors"
            >
              Delete Task
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
}
