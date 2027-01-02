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

export type CandidateDirectoryStatus =
  | "Pending Approval"
  | "Interview Scheduled"
  | "Needs Review"
  | "Reviewed";

export interface DirectoryCandidate {
  id: string;
  jobId: string;
  reviewId: string;
  initials: string;
  name: string;
  email: string;
  appliedRole: string;
  matchScore: number;
  recommended: boolean;
  matchedSkills: string[];
  skillGaps: string[];
  status: CandidateDirectoryStatus;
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

export const ALL_CANDIDATES: DirectoryCandidate[] = [
  {
    id: "dir-1",
    jobId: "job-1",
    reviewId: "cand-1",
    initials: "RP",
    name: "Raka Pratama",
    email: "raka.pratama@example.com",
    appliedRole: "Junior Frontend Developer",
    matchScore: 92,
    recommended: true,
    matchedSkills: ["TypeScript", "Next.js"],
    skillGaps: ["Unit Testing"],
    status: "Pending Approval",
  },
  {
    id: "dir-2",
    jobId: "job-1",
    reviewId: "cand-1",
    initials: "AR",
    name: "Aulia Rahman",
    email: "aulia.rahman@example.com",
    appliedRole: "Senior Frontend Engineer",
    matchScore: 88,
    recommended: true,
    matchedSkills: ["React", "Tailwind CSS"],
    skillGaps: [],
    status: "Interview Scheduled",
  },
  {
    id: "dir-3",
    jobId: "job-1",
    reviewId: "cand-2",
    initials: "DK",
    name: "Dimas Kusuma",
    email: "dimas.k@example.com",
    appliedRole: "Product Manager",
    matchScore: 84,
    recommended: true,
    matchedSkills: ["Roadmapping", "SQL"],
    skillGaps: ["B2B SaaS"],
    status: "Pending Approval",
  },
  {
    id: "dir-4",
    jobId: "job-1",
    reviewId: "cand-2",
    initials: "NS",
    name: "Nadia Siregar",
    email: "nadia.s@example.com",
    appliedRole: "Junior Frontend Developer",
    matchScore: 76,
    recommended: true,
    matchedSkills: ["JavaScript", "CSS"],
    skillGaps: ["TypeScript"],
    status: "Needs Review",
  },
  {
    id: "dir-5",
    jobId: "job-2",
    reviewId: "cand-3",
    initials: "BW",
    name: "Budi Wijaya",
    email: "budi.w@example.com",
    appliedRole: "UI/UX Designer",
    matchScore: 64,
    recommended: false,
    matchedSkills: ["Figma"],
    skillGaps: ["Design Systems"],
    status: "Reviewed",
  },
  {
    id: "dir-6",
    jobId: "job-1",
    reviewId: "cand-2",
    initials: "NP",
    name: "Nadia Putri",
    email: "nadia.putri@example.com",
    appliedRole: "Junior Frontend Developer",
    matchScore: 84,
    recommended: true,
    matchedSkills: ["Next.js", "Tailwind CSS"],
    skillGaps: ["REST API Auth"],
    status: "Pending Approval",
  },
  {
    id: "dir-7",
    jobId: "job-3",
    reviewId: "cand-1",
    initials: "FH",
    name: "Fajar Hidayat",
    email: "fajar.h@example.com",
    appliedRole: "Backend Engineer (Node.js)",
    matchScore: 89,
    recommended: true,
    matchedSkills: ["Node.js", "PostgreSQL"],
    skillGaps: ["API Security"],
    status: "Interview Scheduled",
  },
  {
    id: "dir-8",
    jobId: "job-2",
    reviewId: "cand-1",
    initials: "SL",
    name: "Siti Lestari",
    email: "siti.l@example.com",
    appliedRole: "UI/UX Designer",
    matchScore: 86,
    recommended: true,
    matchedSkills: ["Figma", "Prototyping"],
    skillGaps: [],
    status: "Interview Scheduled",
  },
  {
    id: "dir-9",
    jobId: "job-3",
    reviewId: "cand-2",
    initials: "RP",
    name: "Reza Pahlevi",
    email: "reza.p@example.com",
    appliedRole: "Backend Engineer (Node.js)",
    matchScore: 79,
    recommended: true,
    matchedSkills: ["Node.js", "REST API"],
    skillGaps: ["Redis"],
    status: "Needs Review",
  },
  {
    id: "dir-10",
    jobId: "job-1",
    reviewId: "cand-2",
    initials: "CK",
    name: "Clara Kartika",
    email: "clara.k@example.com",
    appliedRole: "Senior Frontend Engineer",
    matchScore: 91,
    recommended: true,
    matchedSkills: ["TypeScript", "Next.js", "Playwright"],
    skillGaps: [],
    status: "Interview Scheduled",
  },
  {
    id: "dir-11",
    jobId: "job-1",
    reviewId: "cand-3",
    initials: "BS",
    name: "Budi Santoso",
    email: "budi.santoso@example.com",
    appliedRole: "Junior Frontend Developer",
    matchScore: 48,
    recommended: false,
    matchedSkills: ["HTML/CSS"],
    skillGaps: ["TypeScript", "Next.js"],
    status: "Reviewed",
  },
  {
    id: "dir-12",
    jobId: "job-2",
    reviewId: "cand-2",
    initials: "ML",
    name: "Maya Larasati",
    email: "maya.l@example.com",
    appliedRole: "UI/UX Designer",
    matchScore: 81,
    recommended: true,
    matchedSkills: ["Design Systems", "Figma"],
    skillGaps: ["User Research"],
    status: "Needs Review",
  },
  {
    id: "dir-13",
    jobId: "job-3",
    reviewId: "cand-1",
    initials: "AW",
    name: "Andi Wijaya",
    email: "andi.w@example.com",
    appliedRole: "Backend Engineer (Node.js)",
    matchScore: 74,
    recommended: false,
    matchedSkills: ["PostgreSQL", "Express"],
    skillGaps: ["API Security"],
    status: "Needs Review",
  },
  {
    id: "dir-14",
    jobId: "job-1",
    reviewId: "cand-2",
    initials: "TN",
    name: "Tania Nugraha",
    email: "tania.n@example.com",
    appliedRole: "Product Manager",
    matchScore: 82,
    recommended: true,
    matchedSkills: ["Agile", "Analytics"],
    skillGaps: ["SQL"],
    status: "Interview Scheduled",
  },
  {
    id: "dir-15",
    jobId: "job-1",
    reviewId: "cand-3",
    initials: "HS",
    name: "Hendra Saputra",
    email: "hendra.s@example.com",
    appliedRole: "Junior Frontend Developer",
    matchScore: 67,
    recommended: false,
    matchedSkills: ["React", "CSS"],
    skillGaps: ["Next.js"],
    status: "Reviewed",
  },
  {
    id: "dir-16",
    jobId: "job-2",
    reviewId: "cand-3",
    initials: "DW",
    name: "Dewi Wulandari",
    email: "dewi.w@example.com",
    appliedRole: "UI/UX Designer",
    matchScore: 72,
    recommended: false,
    matchedSkills: ["Wireframing", "Figma"],
    skillGaps: ["Prototyping"],
    status: "Reviewed",
  },
  {
    id: "dir-17",
    jobId: "job-1",
    reviewId: "cand-1",
    initials: "IR",
    name: "Iqbal Ramadhan",
    email: "iqbal.r@example.com",
    appliedRole: "Senior Frontend Engineer",
    matchScore: 85,
    recommended: true,
    matchedSkills: ["Next.js", "TypeScript"],
    skillGaps: ["CI/CD"],
    status: "Needs Review",
  },
  {
    id: "dir-18",
    jobId: "job-3",
    reviewId: "cand-3",
    initials: "GP",
    name: "Gilang Pratama",
    email: "gilang.p@example.com",
    appliedRole: "Backend Engineer (Node.js)",
    matchScore: 61,
    recommended: false,
    matchedSkills: ["Node.js"],
    skillGaps: ["PostgreSQL", "API Security"],
    status: "Reviewed",
  },
];
