import type { CompanyInsert } from "@/types/database";

export const DEMO_COMPANY_ID = "11111111-1111-4111-8111-111111111111";

export const DEMO_COMPANY_SEED: Required<
  Pick<CompanyInsert, "id" | "name" | "industry" | "hr_email">
> = {
  id: DEMO_COMPANY_ID,
  name: "HireFlow Demo Corp",
  industry: "Software & AI",
  hr_email: "hr@hireflow-demo.com",
};
