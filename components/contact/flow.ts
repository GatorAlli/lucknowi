/**
 * Data-driven definition of the guided contact flow.
 * Shared by the client form and the server action so both validate the same rules.
 */

export const REASONS = [
  "reservation",
  "event",
  "menu",
  "feedback",
  "other",
] as const;
export type Reason = (typeof REASONS)[number];

export const FIELD_KEYS = [
  "reason",
  "date",
  "time",
  "partySize",
  "notes",
  "occasion",
  "guests",
  "eventDate",
  "eventDetails",
  "menuTopic",
  "menuQuestion",
  "visitDate",
  "rating",
  "feedbackDetails",
  "wantsReply",
  "message",
  "name",
  "phone",
  "email",
] as const;
export type FieldKey = (typeof FIELD_KEYS)[number];

export type Answers = Partial<Record<FieldKey, string>>;
export type Errors = Partial<Record<FieldKey, string>>;

export const TEXT_MAX = 1000;
export const NAME_MAX = 80;
export const EMAIL_MAX = 254;
export const PHONE_MAX = 20;
const DETAILS_MIN = 10;

export function isReason(value: unknown): value is Reason {
  return typeof value === "string" && (REASONS as readonly string[]).includes(value);
}

/** Keeps only known fields with string values, trimmed and length-capped. Safe for untrusted input. */
export function sanitizeAnswers(value: unknown): Answers {
  const clean: Answers = {};
  if (typeof value !== "object" || value === null) return clean;
  const source = value as Record<string, unknown>;
  for (const key of FIELD_KEYS) {
    const entry = source[key];
    if (typeof entry === "string") clean[key] = entry.slice(0, TEXT_MAX);
  }
  return clean;
}

/* ---------------------------------- Dates --------------------------------- */

const pad = (n: number) => String(n).padStart(2, "0");

/** Formats a Date as YYYY-MM-DD using its local calendar day. */
export function toISODate(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Parses YYYY-MM-DD as a local calendar date (never UTC). Returns null if invalid. */
export function parseLocalDate(iso: string | undefined): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso ?? "");
  if (!match) return null;
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const date = new Date(year, month - 1, day);
  const valid =
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day;
  return valid ? date : null;
}

export type DateBounds = { earliest: string; latest: string };

/**
 * Allowed range for "today or later" and "today or earlier" dates.
 * The server widens it by a day so a visitor's timezone never causes a false rejection.
 */
export function dateBounds(toleranceDays = 0): DateBounds {
  const now = new Date();
  const shift = (days: number) =>
    toISODate(new Date(now.getFullYear(), now.getMonth(), now.getDate() + days));
  return { earliest: shift(-toleranceDays), latest: shift(toleranceDays) };
}

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
});

/** "Friday, 12 December". Assembled from parts so the comma does not depend on ICU version. */
export function formatDate(iso: string | undefined): string {
  const date = parseLocalDate(iso);
  if (!date) return iso ?? "";
  const parts = Object.fromEntries(
    dateFormat.formatToParts(date).map((part) => [part.type, part.value]),
  );
  return `${parts.weekday}, ${parts.day} ${parts.month}`;
}

/* ------------------------------- Step types ------------------------------- */

export type ChoiceOption = { value: string; label: string; description?: string };
export type ChoiceGroup = { heading?: string; options: ChoiceOption[] };
export type ChoiceLayout = "rows" | "grid" | "grid-3";

type Text<T = string> = T | ((answers: Answers) => T);

type StepBase = {
  id: string;
  /** Short name used in the live announcement and progress. */
  title: string;
  question: Text;
  hint?: Text<string | undefined>;
  fields: (answers: Answers) => FieldKey[];
  appliesTo: (answers: Answers) => boolean;
  validate: (answers: Answers, bounds: DateBounds) => Errors;
};

export type ChoiceStep = StepBase & {
  kind: "choice";
  field: FieldKey;
  layout: ChoiceLayout;
  choices: (answers: Answers) => ChoiceGroup[];
};
export type DateStep = StepBase & {
  kind: "date";
  field: FieldKey;
  label: string;
  required: true;
  range: "future" | "past";
};
export type TextareaStep = StepBase & {
  kind: "textarea";
  field: FieldKey;
  label: string;
  required: boolean;
};
export type ContactStep = StepBase & { kind: "contact" };
export type Step = ChoiceStep | DateStep | TextareaStep | ContactStep;

export function resolve<T>(value: Text<T>, answers: Answers): T {
  return typeof value === "function" ? (value as (a: Answers) => T)(answers) : value;
}

/* ------------------------------ Contact rules ----------------------------- */

export type Presence = "required" | "optional" | "hidden";
export type ContactRules = { phone: Presence; email: Presence; needsOne: boolean };

export function contactRules(answers: Answers): ContactRules {
  switch (answers.reason) {
    case "reservation":
    case "event":
      return { phone: "required", email: "optional", needsOne: false };
    case "menu":
    case "other":
      return { phone: "optional", email: "optional", needsOne: true };
    case "feedback":
      return answers.wantsReply === "Yes"
        ? { phone: "optional", email: "optional", needsOne: true }
        : { phone: "hidden", email: "hidden", needsOne: false };
    default:
      return { phone: "hidden", email: "hidden", needsOne: false };
  }
}

export function isValidPhone(value: string): boolean {
  if (!/^[\d\s+-]+$/.test(value)) return false;
  const digits = value.replace(/\D/g, "").length;
  return digits >= 7 && digits <= 16;
}

export function isValidEmail(value: string): boolean {
  return value.length <= EMAIL_MAX && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/* ------------------------------ Step factories ----------------------------- */

const value = (answers: Answers, key: FieldKey) => (answers[key] ?? "").trim();
export const hasErrors = (errors: Errors) => Object.keys(errors).length > 0;
const forReason = (reason: Reason) => (answers: Answers) => answers.reason === reason;

function choiceStep(
  config: Omit<ChoiceStep, "kind" | "fields" | "validate"> & { error: string },
): ChoiceStep {
  const { error, ...step } = config;
  return {
    ...step,
    kind: "choice",
    fields: () => [step.field],
    validate: (answers) => {
      const valid = step
        .choices(answers)
        .some((group) =>
          group.options.some((option) => option.value === answers[step.field]),
        );
      return valid ? {} : { [step.field]: error };
    },
  };
}

function dateStep(
  config: Omit<DateStep, "kind" | "required" | "fields" | "validate">,
): DateStep {
  return {
    ...config,
    kind: "date",
    required: true,
    fields: () => [config.field],
    validate: (answers, bounds) => {
      const raw = value(answers, config.field);
      if (!parseLocalDate(raw)) return { [config.field]: "Choose a date." };
      if (config.range === "future" && raw < bounds.earliest) {
        return { [config.field]: "Choose today or a later date." };
      }
      if (config.range === "past" && raw > bounds.latest) {
        return { [config.field]: "Choose today or an earlier date." };
      }
      return {};
    },
  };
}

function textareaStep(
  config: Omit<TextareaStep, "kind" | "fields" | "validate"> & { minLength?: number },
): TextareaStep {
  const { minLength, ...step } = config;
  return {
    ...step,
    kind: "textarea",
    fields: () => [step.field],
    validate: (answers) => {
      const text = value(answers, step.field);
      if (step.required && text.length === 0) {
        return { [step.field]: "Please write a few words." };
      }
      if (minLength && text.length > 0 && text.length < minLength) {
        return { [step.field]: `Please write at least ${minLength} characters.` };
      }
      if (text.length > TEXT_MAX) {
        return { [step.field]: `Please keep this under ${TEXT_MAX} characters.` };
      }
      return {};
    },
  };
}

const contactStep: ContactStep = {
  id: "contact",
  kind: "contact",
  title: "Contact details",
  question: (answers) =>
    contactRules(answers).phone === "hidden"
      ? "What is your name?"
      : "How can we reach you?",
  hint: (answers) => {
    switch (answers.reason) {
      case "reservation":
        return "We will call this number to confirm your table.";
      case "event":
        return "We will call this number to talk through the details. Email is optional.";
      case "feedback":
        return contactRules(answers).phone === "hidden"
          ? "We will use your name only to read your feedback in context."
          : "Add a phone number, an email address, or both. We need at least one to reply.";
      default:
        return "Add a phone number, an email address, or both. We need at least one to reply.";
    }
  },
  appliesTo: (answers) => isReason(answers.reason),
  fields: (answers) => {
    const rules = contactRules(answers);
    const keys: FieldKey[] = ["name"];
    if (rules.phone !== "hidden") keys.push("phone");
    if (rules.email !== "hidden") keys.push("email");
    return keys;
  },
  validate: (answers) => {
    const rules = contactRules(answers);
    const errors: Errors = {};
    const name = value(answers, "name");
    const phone = value(answers, "phone");
    const email = value(answers, "email");

    if (name.length === 0) errors.name = "Enter your name.";
    else if (name.length > NAME_MAX) errors.name = `Use ${NAME_MAX} characters or fewer.`;

    if (rules.phone !== "hidden") {
      if (phone.length > 0 && !isValidPhone(phone)) {
        errors.phone = "Enter a phone number with 7 to 16 digits, for example 01643-400490.";
      } else if (phone.length === 0 && rules.phone === "required") {
        errors.phone = "Enter a phone number so we can call you.";
      } else if (phone.length === 0 && rules.needsOne && email.length === 0) {
        errors.phone = "Add a phone number or an email address so we can reply.";
      }
    }
    if (rules.email !== "hidden" && email.length > 0 && !isValidEmail(email)) {
      errors.email = "Enter an email address like name@example.com.";
    }
    return errors;
  },
};

/* ---------------------------------- Steps --------------------------------- */

const DINNER_HOURS = [16, 17, 18, 19, 20, 21, 22];
const BREAKFAST_SLOTS = ["7:30 AM", "8:30 AM", "9:30 AM"];
/** Date#getDay values for Thursday, Friday and Saturday. */
const BREAKFAST_DAYS = [4, 5, 6];

const dinnerSlots = DINNER_HOURS.map((hour) => `${hour - 12}:00 PM`);
const slot = (label: string): ChoiceOption => ({ value: label, label });

function timeGroups(answers: Answers): ChoiceGroup[] {
  const day = parseLocalDate(answers.date)?.getDay();
  const breakfast = day !== undefined && BREAKFAST_DAYS.includes(day);
  const dinner: ChoiceGroup = { options: dinnerSlots.map(slot) };
  if (!breakfast) return [dinner];
  return [
    { heading: "Breakfast", options: BREAKFAST_SLOTS.map(slot) },
    { ...dinner, heading: "Dinner" },
  ];
}

const simple = (labels: string[]): (() => ChoiceGroup[]) => () => [
  { options: labels.map((label) => ({ value: label, label })) },
];

export const STEPS: Step[] = [
  choiceStep({
    id: "reason",
    title: "How can we help",
    question: "How can we help?",
    field: "reason",
    layout: "rows",
    error: "Choose an option to continue.",
    appliesTo: () => true,
    choices: () => [
      {
        options: [
          {
            value: "reservation",
            label: "Reserve a table",
            description: "Dinner every day, or breakfast from Thursday to Saturday.",
          },
          {
            value: "event",
            label: "Plan a group meal or event",
            description: "Birthdays, family gatherings and office meals.",
          },
          {
            value: "menu",
            label: "Ask about the menu",
            description: "Dietary needs, spice level, availability.",
          },
          {
            value: "feedback",
            label: "Share feedback on a visit",
            description: "Tell us what went well and what did not.",
          },
          {
            value: "other",
            label: "Something else",
            description: "Any other question for the team.",
          },
        ],
      },
    ],
  }),

  // Reservation
  dateStep({
    id: "reservation-date",
    title: "Date",
    question: "Which day would you like to visit?",
    field: "date",
    label: "Date",
    range: "future",
    appliesTo: forReason("reservation"),
  }),
  choiceStep({
    id: "reservation-time",
    title: "Time",
    question: "What time suits you?",
    hint: (answers) =>
      timeGroups(answers).length > 1
        ? "Breakfast runs 7:30 AM to 10:30 AM from Thursday to Saturday. Dinner starts at 4:00 PM."
        : "Dinner is served every day from 4:00 PM. We will confirm the exact time when we call.",
    field: "time",
    layout: "grid-3",
    error: "Choose a time to continue.",
    appliesTo: forReason("reservation"),
    choices: timeGroups,
  }),
  choiceStep({
    id: "reservation-party",
    title: "Party size",
    question: "How many people?",
    field: "partySize",
    layout: "grid",
    error: "Choose a party size to continue.",
    appliesTo: forReason("reservation"),
    choices: simple(["1–2", "3–4", "5–6", "7–10", "More than 10"]),
  }),
  textareaStep({
    id: "reservation-notes",
    title: "Anything we should know",
    question: "Anything we should know?",
    hint: "Occasion, seating preference, a high chair, or anything else that helps.",
    field: "notes",
    label: "Notes",
    required: false,
    appliesTo: forReason("reservation"),
  }),

  // Event
  choiceStep({
    id: "event-occasion",
    title: "Occasion",
    question: "What are you planning?",
    field: "occasion",
    layout: "grid",
    error: "Choose an occasion to continue.",
    appliesTo: forReason("event"),
    choices: simple(["Birthday", "Family gathering", "Office meal", "Other"]),
  }),
  choiceStep({
    id: "event-guests",
    title: "Guest count",
    question: "How many guests?",
    field: "guests",
    layout: "grid",
    error: "Choose a guest count to continue.",
    appliesTo: forReason("event"),
    choices: simple(["10–20", "21–40", "More than 40"]),
  }),
  dateStep({
    id: "event-date",
    title: "Preferred date",
    question: "What date do you have in mind?",
    hint: "A rough date is fine. We will confirm availability when we call.",
    field: "eventDate",
    label: "Preferred date",
    range: "future",
    appliesTo: forReason("event"),
  }),
  textareaStep({
    id: "event-details",
    title: "Details",
    question: "Tell us a little more",
    hint: "Menu preferences, timing, budget, or anything else that helps us plan.",
    field: "eventDetails",
    label: "Details",
    required: true,
    minLength: DETAILS_MIN,
    appliesTo: forReason("event"),
  }),

  // Menu
  choiceStep({
    id: "menu-topic",
    title: "Topic",
    question: "What would you like to know about?",
    field: "menuTopic",
    layout: "grid",
    error: "Choose a topic to continue.",
    appliesTo: forReason("menu"),
    choices: simple([
      "Dietary needs or allergies",
      "Spice level",
      "Dish availability",
      "Prices and portions",
      "Something else",
    ]),
  }),
  textareaStep({
    id: "menu-question",
    title: "Your question",
    question: "What is your question?",
    field: "menuQuestion",
    label: "Your question",
    required: true,
    appliesTo: forReason("menu"),
  }),

  // Feedback
  dateStep({
    id: "feedback-date",
    title: "Visit date",
    question: "When did you visit?",
    hint: "The closest date is fine.",
    field: "visitDate",
    label: "Visit date",
    range: "past",
    appliesTo: forReason("feedback"),
  }),
  choiceStep({
    id: "feedback-rating",
    title: "Your visit",
    question: "How was your visit?",
    field: "rating",
    layout: "grid",
    error: "Choose an option to continue.",
    appliesTo: forReason("feedback"),
    choices: simple(["Very good", "Good", "Could be better", "Disappointing"]),
  }),
  textareaStep({
    id: "feedback-details",
    title: "Details",
    question: "What would you like to tell us?",
    field: "feedbackDetails",
    label: "Details",
    required: true,
    appliesTo: forReason("feedback"),
  }),
  choiceStep({
    id: "feedback-reply",
    title: "Reply",
    question: "Would you like a reply?",
    field: "wantsReply",
    layout: "grid",
    error: "Choose an option to continue.",
    appliesTo: forReason("feedback"),
    choices: () => [
      {
        options: [
          {
            value: "Yes",
            label: "Yes, please reply",
            description: "We will reply by phone or email.",
          },
          {
            value: "No",
            label: "No, thank you",
            description: "We will read it and pass it to the team.",
          },
        ],
      },
    ],
  }),

  // Other
  textareaStep({
    id: "other-message",
    title: "Message",
    question: "What would you like to ask?",
    field: "message",
    label: "Message",
    required: true,
    appliesTo: forReason("other"),
  }),

  contactStep,
];

/* ------------------------------- Path helpers ------------------------------ */

/** The steps that apply to the current answers, in order. Before a reason is chosen it is just step 1. */
export function getPath(answers: Answers): Step[] {
  return STEPS.filter((step) => step.appliesTo(answers));
}

export function progressLabel(index: number, answers: Answers): string {
  return isReason(answers.reason)
    ? `Step ${index + 1} of ${getPath(answers).length}`
    : `Step ${index + 1}`;
}

/** Only answers for steps on the current path, trimmed and without blanks. */
export function pathAnswers(answers: Answers): Answers {
  const result: Answers = {};
  for (const step of getPath(answers)) {
    for (const key of step.fields(answers)) {
      const text = value(answers, key);
      if (text.length > 0) result[key] = text;
    }
  }
  return result;
}

/** Validates every step on the path. Returns the first failing step, or null when all pass. */
export function findInvalidStep(
  answers: Answers,
  bounds: DateBounds,
): { step: Step; errors: Errors } | null {
  for (const step of getPath(answers)) {
    const errors = step.validate(answers, bounds);
    if (hasErrors(errors)) return { step, errors };
  }
  return null;
}

/* ------------------------------ Confirmation ------------------------------- */

function lowerFirst(text: string): string {
  return text.charAt(0).toLowerCase() + text.slice(1);
}

/** One-line restatement of what the visitor asked for. */
export function summarize(answers: Answers): string {
  switch (answers.reason) {
    case "reservation":
      return `Table for ${lowerFirst(answers.partySize ?? "")} on ${formatDate(answers.date)} at ${answers.time}.`;
    case "event": {
      const occasion = answers.occasion === "Other" ? "Event" : answers.occasion;
      return `${occasion} for ${lowerFirst(answers.guests ?? "")} guests, preferred date ${formatDate(answers.eventDate)}.`;
    }
    case "menu":
      return `Menu question about ${lowerFirst(answers.menuTopic ?? "")}.`;
    case "feedback":
      return `Feedback about your visit on ${formatDate(answers.visitDate)}.`;
    default:
      return "Your message to the team.";
  }
}

function replyChannel(answers: Answers): string {
  const { phone, email } = answers;
  if (phone && email) return "by phone or email";
  if (phone) return `by phone on ${phone}`;
  return `by email at ${email}`;
}

/** What happens after the request is sent, per reason. */
export function nextSteps(answers: Answers): string {
  switch (answers.reason) {
    case "reservation":
      return `We will call you on ${answers.phone} to confirm within a few hours during opening times. Your table is not confirmed until we call.`;
    case "event":
      return `We will call you on ${answers.phone} within one working day to talk through your plans.`;
    case "feedback":
      return answers.wantsReply === "Yes"
        ? `We will reply ${replyChannel(answers)} within one day.`
        : "We have passed your feedback to the team.";
    default:
      return `We will reply ${replyChannel(answers)} within one day.`;
  }
}
