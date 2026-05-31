# EduFlow

A complete frontend-only educational management platform prototype serving 4 roles: Student, Graduate Student, Supervisor, and Admin.

## Run

```
pnpm --filter @workspace/eduflow run dev
```

Runs on port `21570` (set by workflow via `PORT` env var).

## Stack

- React + Vite + TypeScript
- Tailwind CSS v4 with custom EduFlow design system
- Wouter (routing)
- react-hook-form + Zod (forms + validation)
- shadcn/ui components
- Framer Motion (available)
- All data from `src/data/mockData.ts` — no backend calls

## Design System

- Navy: `#1B2A6B` → `hsl(228 58% 27%)` — sidebar, secondary
- Dark Purple: `#3D1A6E` → `hsl(272 61% 27%)` — primary
- Mid Purple: `#6C4FBF` → `hsl(258 43% 53%)` — accent/ring
- Background: `#F4F6FB` → `hsl(225 43% 97%)`

## Architecture

- `src/contexts/AuthContext.tsx` — Auth state, login/logout, mock users
- `src/data/mockData.ts` — All mock data (tasks, phases, students, users)
- `src/layouts/AppLayout.tsx` — Authenticated shell (sidebar + navbar)
- `src/components/Sidebar.tsx` — Role-aware navigation
- `src/components/Navbar.tsx` — Top bar with search + notifications + user menu
- `src/App.tsx` — All routes (40+ screens)

## Demo Accounts

| Email | Role |
|-------|------|
| sarah@edu.com | Student |
| omar@edu.com | Graduate Student |
| layla@edu.com | Supervisor |
| admin@edu.com | Admin |

Password: any (demo)

## Screens Built (60+)

### Auth (5)
- Landing, Login, Register, Forgot Password, Email Sent

### Student (9)
- Dashboard, Tasks (CRUD), Task Form, Schedule (week calendar), Study Timer (Pomodoro), Notifications, AI Assistant (chat), Progress (badges + course bars), Profile

### Graduate (4)
- Project Dashboard (custom div-based Gantt, 8 phases), Phase Detail (submission + feedback + activity log), Submission History, Notifications

### Supervisor (7)
- Dashboard, Student List, Search Student (by username), Student Profile (mini Gantt), View Submission (feedback form), Notifications, Profile

### Admin (3)
- Dashboard, User Management (table with toggle/delete), Add User

## Gantt Chart

Custom CSS/div-based (NOT recharts). Phase bars are clickable → `/graduate/project/phase/:id`. Phase statuses: completed (green), in-progress (purple pulse), upcoming (navy faded), blocked (red).
