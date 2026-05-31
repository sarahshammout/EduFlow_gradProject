import { useState } from "react";
import AppLayout from "@/layouts/AppLayout";
import { STUDENTS } from "@/data/mockData";
import { useLocation } from "wouter";
import { Search, User, AlertCircle, ChevronRight } from "lucide-react";

export default function SearchStudent() {
  const [, setLocation] = useLocation();
  const [query, setQuery] = useState("");
  const [searched, setSearched] = useState(false);

  const results = searched && query
    ? STUDENTS.filter((s) =>
        s.username.toLowerCase().includes(query.toLowerCase()) ||
        s.name.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const handleSearch = () => {
    if (query.trim()) setSearched(true);
  };

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-secondary">Search Students</h1>
          <p className="text-muted-foreground text-sm mt-1">Find any student by username or name</p>
        </div>

        <div className="bg-white border border-border rounded-xl p-6">
          <label className="block text-sm font-medium text-foreground mb-2">Search by Username or Name</label>
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                data-testid="input-search-username"
                placeholder="e.g. omarhassan or Omar Hassan"
                value={query}
                onChange={(e) => { setQuery(e.target.value); setSearched(false); }}
                onKeyDown={(e) => { if (e.key === "Enter") handleSearch(); }}
                className="w-full pl-9 pr-3 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <button
              data-testid="button-search"
              onClick={handleSearch}
              className="px-5 py-2.5 bg-primary text-white rounded-lg text-sm font-medium hover:bg-accent transition-colors"
            >
              Search
            </button>
          </div>
        </div>

        {/* Results */}
        {searched && query && (
          results.length === 0 ? (
            <div
              data-testid="alert-no-user-found"
              className="bg-white border border-border rounded-xl p-10 text-center"
            >
              <div className="w-14 h-14 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-7 h-7 text-destructive" />
              </div>
              <p className="font-semibold text-secondary">No user found</p>
              <p className="text-muted-foreground text-sm mt-1">
                No student found with username or name matching "{query}"
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">{results.length} result{results.length !== 1 ? "s" : ""} found</p>
              {results.map((s) => (
                <button
                  key={s.id}
                  data-testid={`search-result-${s.id}`}
                  onClick={() => setLocation(`/supervisor/students/${s.id}`)}
                  className="w-full bg-white border border-border rounded-xl px-6 py-4 flex items-center gap-4 hover:shadow-sm transition-all text-left"
                >
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white text-sm font-bold">
                    {s.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground">{s.name}</p>
                    <p className="text-sm text-muted-foreground">@{s.username} · {s.email}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2.5 py-0.5 rounded-full border font-medium ${
                      s.role === "graduate" ? "bg-primary/10 text-primary border-primary/20" : "bg-muted text-muted-foreground border-border"
                    }`}>
                      {s.role === "graduate" ? "Graduate" : "Student"}
                    </span>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                </button>
              ))}
            </div>
          )
        )}

        {!searched && (
          <div className="bg-white border border-border rounded-xl p-10 text-center">
            <div className="w-14 h-14 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="w-7 h-7 text-muted-foreground" />
            </div>
            <p className="font-semibold text-secondary">Search for a student</p>
            <p className="text-muted-foreground text-sm mt-1">Enter a username or name above to find a student</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
