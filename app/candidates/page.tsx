import type { Metadata } from "next";
import CandidatesView from "@/components/candidates/CandidatesView";

export const metadata: Metadata = {
  title: "Candidates — HireFlow AI",
  description:
    "All AI-screened applicants across your active job openings.",
};

export default function CandidatesPage() {
  return <CandidatesView />;
}
