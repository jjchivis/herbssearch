import { prisma } from "@/lib/prisma";
import { LIMITS, visitorIp, withinLimit } from "@/lib/waitlist/rate-limit";
import { ok } from "@/lib/waitlist/http";

// POST /api/marketplace/survey/start — called once, when someone gives their
// first survey answer. Stores only a time, used for the completion rate.

export async function POST(request: Request) {
  try {
    if (!(await withinLimit(LIMITS.surveyStart, visitorIp(request.headers)))) return ok();
    const start = await prisma.surveyStart.create({ data: {}, select: { id: true } });
    return ok({ startId: start.id });
  } catch (error) {
    console.error("[survey-start] failed:", (error as Error).message);
    return ok();
  }
}
