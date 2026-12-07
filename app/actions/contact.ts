"use server";

import { randomInt } from "node:crypto";

import {
  dateBounds,
  findInvalidStep,
  pathAnswers,
  sanitizeAnswers,
  type Answers,
} from "@/components/contact/flow";

export type ContactRequest = {
  /** Answers for the steps the visitor completed. Re-validated here; never trusted. */
  answers: Answers;
};

const REFERENCE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function createReference(): string {
  let code = "";
  for (let i = 0; i < 5; i += 1) {
    code += REFERENCE_CHARS[randomInt(REFERENCE_CHARS.length)];
  }
  return `LK-${code}`;
}

export async function submitContactRequest(
  input: ContactRequest,
): Promise<{ ok: true; reference: string } | { ok: false; error: string }> {
  // Server and visitor may be in different timezones, so allow a day either side.
  const answers = sanitizeAnswers(input?.answers);
  if (findInvalidStep(answers, dateBounds(1))) {
    return {
      ok: false,
      error:
        "Some details look incomplete. Please go back, check your answers and try again.",
    };
  }
  const request = pathAnswers(answers);

  // Simulated network latency while the backend is a placeholder.
  await new Promise((resolve) => setTimeout(resolve, 900));

  // Development-only switch to exercise the retry path: include #fail in any message.
  if (
    process.env.NODE_ENV !== "production" &&
    Object.values(request).some((text) => text.includes("#fail"))
  ) {
    return {
      ok: false,
      error: "We couldn't send your request. Please try again.",
    };
  }

  const reference = createReference();
  console.info("[contact] request", { reference, ...request });

  // TODO: deliver this request (email, CRM, or messaging) once the backend is chosen.

  return { ok: true, reference };
}
