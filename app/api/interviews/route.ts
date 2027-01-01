import { z } from "zod";
import { jsonError, jsonOk } from "@/lib/api/response";
import { listOwnedInterviews } from "@/lib/interviews/service";
import { interviewStatusQuerySchema } from "@/lib/validators/interviews";
import type { ScheduleStatus } from "@/types/database";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const statusParam = url.searchParams.get("status");

    let statusFilter: ScheduleStatus | undefined;
    if (statusParam !== null) {
      const parsedStatus = interviewStatusQuerySchema.safeParse(statusParam);
      if (!parsedStatus.success) {
        return jsonError(
          "Invalid interview status query parameter",
          400,
          z.flattenError(parsedStatus.error),
        );
      }
      statusFilter = parsedStatus.data;
    }

    const items = await listOwnedInterviews(statusFilter);
    return jsonOk({ items });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected server error";
    return jsonError(message, 500);
  }
}
