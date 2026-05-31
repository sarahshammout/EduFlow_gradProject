export const COURSES = [
  "Data Structures",
  "Algorithms",
  "Software Engineering",
  "Database Systems",
  "Computer Networks",
  "Operating Systems",
  "Machine Learning",
  "Web Development",
];

export interface Task {
  id: string;
  title: string;
  course: string;
  deadline: string;
  status: "pending" | "in-progress" | "completed";
  priority: "low" | "medium" | "high";
}

export const TASKS: Task[] = [
  { id: "t1", title: "Assignment 3 – Sorting Algorithms", course: "Algorithms", deadline: "2026-06-05", status: "pending", priority: "high" },
  { id: "t2", title: "Lab Report – Binary Trees", course: "Data Structures", deadline: "2026-06-08", status: "in-progress", priority: "medium" },
  { id: "t3", title: "Project Proposal Draft", course: "Software Engineering", deadline: "2026-06-12", status: "pending", priority: "high" },
  { id: "t4", title: "Database Schema Design", course: "Database Systems", deadline: "2026-06-15", status: "completed", priority: "medium" },
  { id: "t5", title: "Network Protocol Analysis", course: "Computer Networks", deadline: "2026-06-20", status: "pending", priority: "low" },
  { id: "t6", title: "Mid-term Revision Notes", course: "Operating Systems", deadline: "2026-06-03", status: "completed", priority: "high" },
];

export interface GanttPhase {
  id: number;
  name: string;
  startWeek: number;
  endWeek: number;
  status: "completed" | "in-progress" | "upcoming" | "blocked";
  description: string;
  deliverables: { label: string; done: boolean }[];
  submission?: {
    filename: string;
    timestamp: string;
    status: "Pending Review" | "Approved" | "Needs Revision";
  };
  feedback?: {
    supervisorName: string;
    date: string;
    comment: string;
  };
  activityLog: { event: string; timestamp: string; actor: string }[];
}

export const GANTT_PHASES: GanttPhase[] = [
  {
    id: 1,
    name: "Topic Selection & Approval",
    startWeek: 1,
    endWeek: 2,
    status: "completed",
    description: "Define the project scope, research area, and obtain supervisor approval for the chosen topic.",
    deliverables: [
      { label: "Topic proposal document (1-2 pages)", done: true },
      { label: "Supervisor approval form", done: true },
      { label: "Initial literature scan (5 papers)", done: true },
    ],
    submission: { filename: "topic_proposal_v2.pdf", timestamp: "2026-02-10 14:30", status: "Approved" },
    feedback: {
      supervisorName: "Dr. Layla Nasser",
      date: "2026-02-12",
      comment: "Excellent topic selection. The scope is well-defined and the research gap is clearly articulated. Approved to proceed.",
    },
    activityLog: [
      { event: "Phase started", timestamp: "2026-02-01 09:00", actor: "System" },
      { event: "Document submitted", timestamp: "2026-02-08 16:00", actor: "Omar Hassan" },
      { event: "Resubmission requested", timestamp: "2026-02-09 10:00", actor: "Dr. Layla Nasser" },
      { event: "Revised document submitted", timestamp: "2026-02-10 14:30", actor: "Omar Hassan" },
      { event: "Phase approved", timestamp: "2026-02-12 11:00", actor: "Dr. Layla Nasser" },
    ],
  },
  {
    id: 2,
    name: "Literature Review",
    startWeek: 2,
    endWeek: 5,
    status: "completed",
    description: "Conduct a comprehensive review of existing research, identify key methodologies, and establish the theoretical framework.",
    deliverables: [
      { label: "Annotated bibliography (20+ sources)", done: true },
      { label: "Literature review chapter (10-15 pages)", done: true },
      { label: "Research gap analysis", done: true },
      { label: "Theoretical framework diagram", done: true },
    ],
    submission: { filename: "literature_review_final.pdf", timestamp: "2026-03-14 18:00", status: "Approved" },
    feedback: {
      supervisorName: "Dr. Layla Nasser",
      date: "2026-03-18",
      comment: "Thorough review with strong coverage of the relevant literature. The research gap is well-articulated. Minor formatting improvements suggested.",
    },
    activityLog: [
      { event: "Phase started", timestamp: "2026-02-13 09:00", actor: "System" },
      { event: "Draft submitted", timestamp: "2026-03-10 20:00", actor: "Omar Hassan" },
      { event: "Feedback provided", timestamp: "2026-03-12 14:00", actor: "Dr. Layla Nasser" },
      { event: "Final submission", timestamp: "2026-03-14 18:00", actor: "Omar Hassan" },
      { event: "Phase approved", timestamp: "2026-03-18 10:00", actor: "Dr. Layla Nasser" },
    ],
  },
  {
    id: 3,
    name: "Requirements Engineering",
    startWeek: 5,
    endWeek: 7,
    status: "completed",
    description: "Elicit, analyze, and document functional and non-functional requirements for the Smart Campus Navigation System.",
    deliverables: [
      { label: "Use case diagrams", done: true },
      { label: "Functional requirements specification", done: true },
      { label: "Non-functional requirements list", done: true },
      { label: "User stories backlog", done: false },
    ],
    submission: { filename: "requirements_spec_v1.docx", timestamp: "2026-04-02 12:00", status: "Needs Revision" },
    feedback: {
      supervisorName: "Dr. Layla Nasser",
      date: "2026-04-05",
      comment: "Good overall structure, but the user stories need more detail. Please expand the acceptance criteria for each story and add the non-functional performance requirements.",
    },
    activityLog: [
      { event: "Phase started", timestamp: "2026-03-19 09:00", actor: "System" },
      { event: "Requirements draft submitted", timestamp: "2026-04-02 12:00", actor: "Omar Hassan" },
      { event: "Revision requested", timestamp: "2026-04-05 15:00", actor: "Dr. Layla Nasser" },
    ],
  },
  {
    id: 4,
    name: "System Design & Architecture",
    startWeek: 7,
    endWeek: 10,
    status: "in-progress",
    description: "Design the high-level architecture, select technology stack, and create detailed component and sequence diagrams.",
    deliverables: [
      { label: "System architecture diagram", done: true },
      { label: "Technology stack justification", done: true },
      { label: "Component diagrams", done: false },
      { label: "Sequence diagrams", done: false },
      { label: "Database entity-relationship diagram", done: false },
    ],
    activityLog: [
      { event: "Phase started", timestamp: "2026-04-15 09:00", actor: "System" },
      { event: "Architecture draft created", timestamp: "2026-04-20 14:00", actor: "Omar Hassan" },
    ],
  },
  {
    id: 5,
    name: "Prototype / UI Design",
    startWeek: 10,
    endWeek: 12,
    status: "upcoming",
    description: "Create high-fidelity wireframes and interactive prototypes for all user-facing interfaces.",
    deliverables: [
      { label: "Wireframes for all screens", done: false },
      { label: "High-fidelity mockups", done: false },
      { label: "Interactive prototype link", done: false },
      { label: "User testing report", done: false },
    ],
    activityLog: [],
  },
  {
    id: 6,
    name: "Implementation",
    startWeek: 12,
    endWeek: 17,
    status: "upcoming",
    description: "Develop the full application following the approved design and architecture specifications.",
    deliverables: [
      { label: "Core navigation module", done: false },
      { label: "User authentication system", done: false },
      { label: "Map integration", done: false },
      { label: "Search and filter functionality", done: false },
      { label: "Backend API", done: false },
    ],
    activityLog: [],
  },
  {
    id: 7,
    name: "Testing & QA",
    startWeek: 17,
    endWeek: 19,
    status: "upcoming",
    description: "Conduct comprehensive testing including unit tests, integration tests, and user acceptance testing.",
    deliverables: [
      { label: "Unit test suite (>80% coverage)", done: false },
      { label: "Integration test report", done: false },
      { label: "UAT test cases and results", done: false },
      { label: "Bug fix documentation", done: false },
    ],
    activityLog: [],
  },
  {
    id: 8,
    name: "Final Submission & Defense Preparation",
    startWeek: 19,
    endWeek: 20,
    status: "upcoming",
    description: "Compile the final thesis document, prepare the defense presentation, and submit all deliverables.",
    deliverables: [
      { label: "Complete thesis document", done: false },
      { label: "Defense presentation slides", done: false },
      { label: "Code repository (clean + documented)", done: false },
      { label: "Project demo video", done: false },
    ],
    activityLog: [],
  },
];

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "deadline" | "feedback" | "approval" | "system";
  timestamp: string;
  read: boolean;
}

export const NOTIFICATIONS: Notification[] = [
  { id: "n1", title: "Deadline Reminder", message: "Assignment 3 – Sorting Algorithms is due in 4 days", type: "deadline", timestamp: "2026-06-01 09:00", read: false },
  { id: "n2", title: "Feedback Received", message: "Dr. Layla Nasser provided feedback on Requirements Engineering", type: "feedback", timestamp: "2026-04-05 15:00", read: false },
  { id: "n3", title: "Phase Approved", message: "Literature Review has been approved by your supervisor", type: "approval", timestamp: "2026-03-18 10:00", read: true },
  { id: "n4", title: "Deadline Reminder", message: "Lab Report – Binary Trees is due in 7 days", type: "deadline", timestamp: "2026-05-31 09:00", read: true },
  { id: "n5", title: "System Update", message: "EduFlow has been updated with new features for study tracking", type: "system", timestamp: "2026-05-28 12:00", read: true },
];

export interface StudySession {
  id: string;
  course: string;
  duration: number;
  date: string;
}

export const STUDY_SESSIONS: StudySession[] = [
  { id: "ss1", course: "Algorithms", duration: 90, date: "2026-06-01" },
  { id: "ss2", course: "Data Structures", duration: 60, date: "2026-05-31" },
  { id: "ss3", course: "Software Engineering", duration: 45, date: "2026-05-30" },
  { id: "ss4", course: "Database Systems", duration: 120, date: "2026-05-29" },
  { id: "ss5", course: "Algorithms", duration: 75, date: "2026-05-28" },
];

export interface Student {
  id: string;
  name: string;
  email: string;
  username: string;
  role: "student" | "graduate";
  projectTitle?: string;
  projectStatus?: "On Track" | "At Risk" | "Delayed";
  completionPercentage?: number;
  lastActivity: string;
}

export const STUDENTS: Student[] = [
  { id: "s1", name: "Omar Hassan", email: "omar@edu.com", username: "omarhassan", role: "graduate", projectTitle: "Smart Campus Navigation System", projectStatus: "On Track", completionPercentage: 45, lastActivity: "2026-06-01" },
  { id: "s2", name: "Fatima Al-Rashid", email: "fatima@edu.com", username: "fatimarashid", role: "graduate", projectTitle: "AI-Powered Library Catalog", projectStatus: "At Risk", completionPercentage: 30, lastActivity: "2026-05-28" },
  { id: "s3", name: "Khalid Mansour", email: "khalid@edu.com", username: "khalidm", role: "student", lastActivity: "2026-05-30" },
  { id: "s4", name: "Nour Al-Din", email: "nour@edu.com", username: "nourdin", role: "graduate", projectTitle: "Blockchain Voting System", projectStatus: "Delayed", completionPercentage: 20, lastActivity: "2026-05-20" },
  { id: "s5", name: "Rania Khalil", email: "rania@edu.com", username: "raniakhalil", role: "student", lastActivity: "2026-05-29" },
];

export interface AppUser {
  id: string;
  name: string;
  email: string;
  role: "student" | "graduate" | "supervisor" | "admin";
  status: "active" | "disabled";
  joinedDate: string;
}

export const APP_USERS: AppUser[] = [
  { id: "u1", name: "Sarah Ahmed", email: "sarah@edu.com", role: "student", status: "active", joinedDate: "2025-09-01" },
  { id: "u2", name: "Omar Hassan", email: "omar@edu.com", role: "graduate", status: "active", joinedDate: "2025-09-01" },
  { id: "u3", name: "Dr. Layla Nasser", email: "layla@edu.com", role: "supervisor", status: "active", joinedDate: "2024-01-15" },
  { id: "u4", name: "Admin User", email: "admin@edu.com", role: "admin", status: "active", joinedDate: "2024-01-01" },
  { id: "u5", name: "Fatima Al-Rashid", email: "fatima@edu.com", role: "graduate", status: "active", joinedDate: "2025-09-01" },
  { id: "u6", name: "Khalid Mansour", email: "khalid@edu.com", role: "student", status: "active", joinedDate: "2025-09-01" },
  { id: "u7", name: "Nour Al-Din", email: "nour@edu.com", role: "graduate", status: "disabled", joinedDate: "2025-09-01" },
  { id: "u8", name: "Prof. Ahmad Suleiman", email: "ahmad@edu.com", role: "supervisor", status: "active", joinedDate: "2023-08-20" },
];

export const AI_SUGGESTIONS = [
  "Based on your study patterns, consider reviewing Algorithms before the exam next week.",
  "You have 3 pending tasks due this week — start with the highest priority ones first.",
  "Your study streak is 5 days! Keep it up to earn the 'Consistent Learner' badge.",
  "Consider breaking the Software Engineering project into smaller milestones.",
  "Your average study session is 70 minutes — research suggests 45-90 minute focused sessions are optimal.",
];

export const BADGES = [
  { id: "b1", name: "First Login", description: "Logged in for the first time", earned: true, icon: "star" },
  { id: "b2", name: "Consistent Learner", description: "Studied 5 days in a row", earned: true, icon: "flame" },
  { id: "b3", name: "Task Master", description: "Completed 10 tasks", earned: true, icon: "check" },
  { id: "b4", name: "Early Bird", description: "Completed 3 tasks before deadline", earned: false, icon: "clock" },
  { id: "b5", name: "Deep Focus", description: "Studied for 3+ hours in a day", earned: false, icon: "brain" },
  { id: "b6", name: "All-Rounder", description: "Studied all enrolled courses in a week", earned: false, icon: "book" },
];

export const COURSE_PROGRESS = [
  { course: "Data Structures", progress: 72, grade: "A-" },
  { course: "Algorithms", progress: 60, grade: "B+" },
  { course: "Software Engineering", progress: 45, grade: "B" },
  { course: "Database Systems", progress: 88, grade: "A" },
  { course: "Computer Networks", progress: 35, grade: "C+" },
];
