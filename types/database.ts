export type JobStatus = "open" | "closed";

export type CandidateStatus =
  | "uploaded"
  | "screening"
  | "evaluated"
  | "shortlisted"
  | "rejected";

export type ScheduleStatus = "pending" | "approved" | "rejected";

export type CompanyRow = {
  id: string;
  name: string;
  industry: string | null;
  hr_email: string;
  created_at: string;
};

export type CompanyInsert = {
  id?: string;
  name: string;
  industry?: string | null;
  hr_email: string;
  created_at?: string;
};

export type CompanyUpdate = {
  id?: string;
  name?: string;
  industry?: string | null;
  hr_email?: string;
  created_at?: string;
};

export type JobRow = {
  id: string;
  company_id: string;
  title: string;
  description: string | null;
  skills: string[];
  min_exp: number;
  min_score: number;
  status: JobStatus;
  created_at: string;
};

export type JobInsert = {
  id?: string;
  company_id: string;
  title: string;
  description?: string | null;
  skills?: string[];
  min_exp?: number;
  min_score?: number;
  status?: JobStatus;
  created_at?: string;
};

export type JobUpdate = {
  id?: string;
  company_id?: string;
  title?: string;
  description?: string | null;
  skills?: string[];
  min_exp?: number;
  min_score?: number;
  status?: JobStatus;
  created_at?: string;
};

export type CandidateRow = {
  id: string;
  job_id: string;
  name: string;
  email: string;
  cv_url: string;
  cv_text: string | null;
  status: CandidateStatus;
  created_at: string;
};

export type CandidateInsert = {
  id?: string;
  job_id: string;
  name: string;
  email: string;
  cv_url: string;
  cv_text?: string | null;
  status?: CandidateStatus;
  created_at?: string;
};

export type CandidateUpdate = {
  id?: string;
  job_id?: string;
  name?: string;
  email?: string;
  cv_url?: string;
  cv_text?: string | null;
  status?: CandidateStatus;
  created_at?: string;
};

export type EvaluationRow = {
  id: string;
  candidate_id: string;
  score: number;
  reason: string;
  matched: string[];
  gaps: string[];
  questions: string[];
  recommended: boolean;
  created_at: string;
};

export type EvaluationInsert = {
  id?: string;
  candidate_id: string;
  score: number;
  reason: string;
  matched?: string[];
  gaps?: string[];
  questions?: string[];
  recommended?: boolean;
  created_at?: string;
};

export type EvaluationUpdate = {
  id?: string;
  candidate_id?: string;
  score?: number;
  reason?: string;
  matched?: string[];
  gaps?: string[];
  questions?: string[];
  recommended?: boolean;
  created_at?: string;
};

export type InterviewScheduleRow = {
  id: string;
  candidate_id: string;
  slot: string | null;
  subject: string | null;
  draft: string | null;
  status: ScheduleStatus;
  event_id: string | null;
  event_url: string | null;
  meet_url: string | null;
  approved_at: string | null;
  created_at: string;
};

export type InterviewScheduleInsert = {
  id?: string;
  candidate_id: string;
  slot?: string | null;
  subject?: string | null;
  draft?: string | null;
  status?: ScheduleStatus;
  event_id?: string | null;
  event_url?: string | null;
  meet_url?: string | null;
  approved_at?: string | null;
  created_at?: string;
};

export type InterviewScheduleUpdate = {
  id?: string;
  candidate_id?: string;
  slot?: string | null;
  subject?: string | null;
  draft?: string | null;
  status?: ScheduleStatus;
  event_id?: string | null;
  event_url?: string | null;
  meet_url?: string | null;
  approved_at?: string | null;
  created_at?: string;
};

export type Database = {
  public: {
    Tables: {
      companies: {
        Row: CompanyRow;
        Insert: CompanyInsert;
        Update: CompanyUpdate;
        Relationships: [];
      };
      jobs: {
        Row: JobRow;
        Insert: JobInsert;
        Update: JobUpdate;
        Relationships: [
          {
            foreignKeyName: "jobs_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
        ];
      };
      candidates: {
        Row: CandidateRow;
        Insert: CandidateInsert;
        Update: CandidateUpdate;
        Relationships: [
          {
            foreignKeyName: "candidates_job_id_fkey";
            columns: ["job_id"];
            isOneToOne: false;
            referencedRelation: "jobs";
            referencedColumns: ["id"];
          },
        ];
      };
      evaluations: {
        Row: EvaluationRow;
        Insert: EvaluationInsert;
        Update: EvaluationUpdate;
        Relationships: [
          {
            foreignKeyName: "evaluations_candidate_id_fkey";
            columns: ["candidate_id"];
            isOneToOne: true;
            referencedRelation: "candidates";
            referencedColumns: ["id"];
          },
        ];
      };
      interview_schedules: {
        Row: InterviewScheduleRow;
        Insert: InterviewScheduleInsert;
        Update: InterviewScheduleUpdate;
        Relationships: [
          {
            foreignKeyName: "interview_schedules_candidate_id_fkey";
            columns: ["candidate_id"];
            isOneToOne: false;
            referencedRelation: "candidates";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      job_status: JobStatus;
      candidate_status: CandidateStatus;
      schedule_status: ScheduleStatus;
    };
    CompositeTypes: Record<string, never>;
  };
};
