export interface JobOpening {
  id: string;
  title: string;
  category: "Tech" | "Design";
  status: "Open" | "Closed";
  minScore: number;
  minExperience: string;
  skills: string[];
  cvsUploaded: number;
  recommended: number;
  extraStat: string;
  featured?: boolean;
}

export interface UploadedCvFile {
  id: string;
  name: string;
  size: string;
}

export interface CandidateSkillGap {
  label: string;
  severity: "warning" | "critical";
}

export interface InterviewSlot {
  id: string;
  label: string;
  recommended?: boolean;
}

export interface CandidateReviewDetail {
  id: string;
  jobId: string;
  name: string;
  email: string;
  initials: string;
  matchScore: number;
  recommended: boolean;
  reasoningSummary: string;
  matchedSkills: string[];
  skillGaps: CandidateSkillGap[];
  interviewQuestions: string[];
  proposedSlots: InterviewSlot[];
  cvFileName: string;
}

export interface RankedCandidate {
  id: string;
  jobId: string;
  name: string;
  email: string;
  initials: string;
  matchScore: number;
  matchedSkills: string[];
  skillGaps: CandidateSkillGap[];
  status: "Waiting HR Approval" | "Not Recommended";
  recommended: boolean;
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
    minExperience: "Min. 1 Year",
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
    minExperience: "Min. 2 Years",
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
    minExperience: "Min. 2 Years",
    skills: ["PostgreSQL", "Node.js", "API Security"],
    cvsUploaded: 5,
    recommended: 1,
    extraStat: "0 Pending",
  },
];

export const DUMMY_CV_FILES: UploadedCvFile[] = [
  { id: "cv-1", name: "CV_Raka_Pratama.pdf", size: "248 KB" },
  { id: "cv-2", name: "CV_Nadia_Putri.pdf", size: "194 KB" },
  { id: "cv-3", name: "CV_Budi_Santoso.pdf", size: "312 KB" },
];

export const INITIAL_CANDIDATES: RankedCandidate[] = [
  {
    id: "cand-1",
    jobId: "job-1",
    name: "Raka Pratama",
    email: "raka.pratama@example.com",
    initials: "RP",
    matchScore: 92,
    matchedSkills: ["TypeScript", "Next.js", "Tailwind"],
    skillGaps: [{ label: "Gap: Unit Testing", severity: "warning" }],
    status: "Waiting HR Approval",
    recommended: true,
  },
  {
    id: "cand-2",
    jobId: "job-1",
    name: "Nadia Putri",
    email: "nadia.putri@example.com",
    initials: "NP",
    matchScore: 84,
    matchedSkills: ["Next.js", "Tailwind"],
    skillGaps: [{ label: "Gap: REST API Auth", severity: "warning" }],
    status: "Waiting HR Approval",
    recommended: true,
  },
  {
    id: "cand-3",
    jobId: "job-1",
    name: "Budi Santoso",
    email: "budi.santoso@example.com",
    initials: "BS",
    matchScore: 48,
    matchedSkills: ["HTML/CSS"],
    skillGaps: [
      { label: "Gap: TypeScript", severity: "critical" },
      { label: "Gap: Next.js", severity: "critical" },
    ],
    status: "Not Recommended",
    recommended: false,
  },
];

const DEFAULT_SLOTS: InterviewSlot[] = [
  {
    id: "slot-1",
    label: "Tomorrow, 26 Dec • 10:00 – 10:45 WIB",
    recommended: true,
  },
  {
    id: "slot-2",
    label: "Tomorrow, 26 Dec • 14:00 – 14:45 WIB",
  },
  {
    id: "slot-3",
    label: "Mon, 28 Dec • 10:00 – 10:45 WIB",
  },
];

export const CANDIDATE_REVIEWS: CandidateReviewDetail[] = [
  {
    id: "cand-1",
    jobId: "job-1",
    name: "Raka Pratama",
    email: "raka.pratama@example.com",
    initials: "RP",
    matchScore: 92,
    recommended: true,
    reasoningSummary:
      "Strong hands-on experience with TypeScript, Next.js App Router, and Tailwind CSS across 2 production web apps. Minor gap in automated unit testing.",
    matchedSkills: ["TypeScript", "Next.js", "Tailwind CSS", "REST API"],
    skillGaps: [
      { label: "Unit Testing (Jest/Vitest)", severity: "warning" },
      { label: "CI/CD Pipeline", severity: "warning" },
    ],
    interviewQuestions: [
      "You listed Next.js App Router in your portfolio—how did you handle server vs. client state management?",
      "Your CV doesn't mention automated testing. How do you currently ensure your frontend code is bug-free before deployment?",
      "Walk us through a challenging REST API integration you built and how you handled error states.",
    ],
    proposedSlots: DEFAULT_SLOTS,
    cvFileName: "CV_Raka_Pratama.pdf",
  },
  {
    id: "cand-2",
    jobId: "job-1",
    name: "Nadia Putri",
    email: "nadia.putri@example.com",
    initials: "NP",
    matchScore: 84,
    recommended: true,
    reasoningSummary:
      "Consistent delivery of responsive Next.js and Tailwind CSS interfaces with clean component architecture. Should verify authentication and token-refresh handling.",
    matchedSkills: ["Next.js", "Tailwind CSS", "UI Components", "TypeScript"],
    skillGaps: [
      { label: "REST API Auth", severity: "warning" },
      { label: "Error Monitoring", severity: "warning" },
    ],
    interviewQuestions: [
      "How do you structure authentication flows and protected routes in a Next.js application?",
      "Tell us about a reusable Tailwind design system component you maintained across multiple pages.",
      "How would you handle expired API tokens gracefully without disrupting the user's form state?",
    ],
    proposedSlots: DEFAULT_SLOTS,
    cvFileName: "CV_Nadia_Putri.pdf",
  },
  {
    id: "cand-3",
    jobId: "job-1",
    name: "Budi Santoso",
    email: "budi.santoso@example.com",
    initials: "BS",
    matchScore: 48,
    recommended: false,
    reasoningSummary:
      "Solid foundation in static HTML/CSS layouts, but lacks required production experience with TypeScript and Next.js App Router.",
    matchedSkills: ["HTML/CSS", "Responsive Layout"],
    skillGaps: [
      { label: "TypeScript", severity: "critical" },
      { label: "Next.js", severity: "critical" },
      { label: "REST API", severity: "warning" },
    ],
    interviewQuestions: [
      "What projects have you used to begin learning TypeScript or modern React frameworks?",
      "How do you approach turning a complex Figma mockup into an accessible, responsive web page?",
      "Can you walk through how you fetch and render dynamic data from an API using JavaScript?",
    ],
    proposedSlots: DEFAULT_SLOTS,
    cvFileName: "CV_Budi_Santoso.pdf",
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
