import "server-only";
import { google } from "googleapis";
import { getGoogleCalendarEnv, getInterviewIntegrationMode } from "@/lib/env";

const CALENDAR_SCOPE = "https://www.googleapis.com/auth/calendar.events";

export type CreateCalendarEventInput = {
  summary: string;
  description: string;
  startIso: string;
  durationMinutes: number;
  requestId: string;
};

export type CreateCalendarEventResult = {
  event_id: string;
  event_url: string | null;
  meet_url: string | null;
  mode: "live" | "mock";
};

function createCalendarClient() {
  const env = getGoogleCalendarEnv();
  const auth = new google.auth.JWT({
    email: env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    key: env.GOOGLE_PRIVATE_KEY,
    scopes: [CALENDAR_SCOPE],
  });

  return {
    calendar: google.calendar({ version: "v3", auth }),
    calendarId: env.GOOGLE_CALENDAR_ID,
  };
}

function isConferenceRejectionError(error: unknown): boolean {
  if (error && typeof error === "object") {
    const record = error as Record<string, unknown>;
    const status =
      typeof record.code === "number"
        ? record.code
        : typeof record.status === "number"
          ? record.status
          : null;
    if (status === 400) {
      return true;
    }
    const response = record.response as Record<string, unknown> | undefined;
    if (response && response.status === 400) {
      return true;
    }
  }

  const message =
    error instanceof Error
      ? error.message
      : typeof error === "string"
        ? error
        : "";
  const lower = message.toLowerCase();
  return (
    lower.includes("invalid conference type") ||
    lower.includes("conference") ||
    lower.includes("hangoutsmeet")
  );
}

export async function createInterviewCalendarEvent(
  input: CreateCalendarEventInput,
): Promise<CreateCalendarEventResult> {
  if (getInterviewIntegrationMode() === "mock") {
    return {
      event_id: `mock_event_${input.requestId}`,
      event_url: `https://calendar.google.com/calendar/event?eid=mock_${input.requestId}`,
      meet_url: "https://meet.google.com/mock-interview-room",
      mode: "mock",
    };
  }

  const { calendar, calendarId } = createCalendarClient();
  const startMs = Date.parse(input.startIso);
  const endIso = new Date(startMs + input.durationMinutes * 60_000).toISOString();

  const baseEventBody = {
    summary: input.summary,
    description: input.description,
    start: {
      dateTime: input.startIso,
      timeZone: "UTC",
    },
    end: {
      dateTime: endIso,
      timeZone: "UTC",
    },
  };

  try {
    const response = await calendar.events.insert({
      calendarId,
      conferenceDataVersion: 1,
      requestBody: {
        ...baseEventBody,
        conferenceData: {
          createRequest: {
            requestId: input.requestId,
            conferenceSolutionKey: {
              type: "hangoutsMeet",
            },
          },
        },
      },
    });

    const data = response.data;
    if (!data.id) {
      throw new Error("Google Calendar did not return an event id");
    }

    const videoEntry = data.conferenceData?.entryPoints?.find(
      (entry) => entry.entryPointType === "video",
    );

    return {
      event_id: data.id,
      event_url: data.htmlLink ?? null,
      meet_url: data.hangoutLink ?? videoEntry?.uri ?? null,
      mode: "live",
    };
  } catch (error) {
    if (!isConferenceRejectionError(error)) {
      throw error instanceof Error ? error : new Error(String(error));
    }

    const fallbackResponse = await calendar.events.insert({
      calendarId,
      requestBody: baseEventBody,
    });

    const fallbackData = fallbackResponse.data;
    if (!fallbackData.id) {
      throw new Error("Google Calendar fallback did not return an event id");
    }

    return {
      event_id: fallbackData.id,
      event_url: fallbackData.htmlLink ?? null,
      meet_url: null,
      mode: "live",
    };
  }
}

export async function deleteInterviewCalendarEvent(
  eventId: string,
): Promise<void> {
  if (
    getInterviewIntegrationMode() === "mock" ||
    !eventId.trim() ||
    eventId.startsWith("mock_event_")
  ) {
    return;
  }

  try {
    const { calendar, calendarId } = createCalendarClient();
    await calendar.events.delete({
      calendarId,
      eventId,
    });
  } catch {
    return;
  }
}
