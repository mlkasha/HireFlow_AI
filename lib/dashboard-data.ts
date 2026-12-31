export interface JobOpening {
  id: string;
  title: string;
  category: "Tech" | "Design";
  status: "Open" | "Closed";
  minScore: number;
  skills: string[];
  cvsUploaded: number;
  recommended: number;
  extraStat: string;
  featured?: boolean;
}

export interface PendingApproval {
  id: string;
  jobId: string;
  candidateName: string;
  matchScore: number;
  jobTitle: string;
  proposedSlot: string;
}

export interface AgentLogEntry {
  id: string;
  time: string;
  message: string;
}

export const INITIAL_JOBS: JobOpening[] = [
  {
    id: "job-1",
    title: "Junior Frontend Developer",
    category: "Tech",
    status: "Open",
    minScore: 75,
    skills: ["TypeScript", "Next.js", "Tailwind CSS", "REST API"],
    cvsUploaded: 12,
    recommended: 4,
    extraStat: "2 Waiting Approval",
    featured: true,
  },
  {
    id: "job-2",
    title: "UI/UX Designer",
    category: "Design",
    status: "Open",
    minScore: 75,
    skills: ["Figma", "Design System", "Prototyping"],
    cvsUploaded: 7,
    recommended: 2,
    extraStat: "1 Scheduled",
  },
  {
    id: "job-3",
    title: "Backend Engineer (Node.js)",
    category: "Tech",
    status: "Open",
    minScore: 80,
    skills: ["PostgreSQL", "Node.js", "API Security"],
    cvsUploaded: 5,
    recommended: 1,
    extraStat: "0 Pending",
  },
];

export const INITIAL_PENDING_APPROVALS: PendingApproval[] = [
  {
    id: "cand-1",
    jobId: "job-1",
    candidateName: "Raka Pratama",
    matchScore: 92,
    jobTitle: "Junior Frontend Developer",
    proposedSlot: "Tomorrow, 10:00 WIB",
  },
  {
    id: "cand-2",
    jobId: "job-1",
    candidateName: "Nadia Putri",
    matchScore: 84,
    jobTitle: "Junior Frontend Developer",
    proposedSlot: "Tomorrow, 14:00 WIB",
  },
];

export const RECENT_AGENT_LOGS: AgentLogEntry[] = [
  {
    id: "log-1",
    time: "10:14 WIB",
    message: "check_calendar_slots() found 3 open slots for HR.",
  },
  {
    id: "log-2",
    time: "10:13 WIB",
    message: "save_candidate_evaluation() scored 3 dummy CVs.",
  },
  {
    id: "log-3",
    time: "10:12 WIB",
    message: "get_job_criteria() loaded Frontend Developer rubric.",
  },
];
