"use client";

import {
  useEffect,
  useId,
  useReducer,
  useRef,
  useState,
  type KeyboardEvent,
  type RefObject,
  type ReactNode,
} from "react";

import { submitContactRequest } from "@/app/actions/contact";
import { site } from "@/lib/site";

import {
  contactRules,
  dateBounds,
  FIELD_KEYS,
  findInvalidStep,
  getPath,
  hasErrors,
  isReason,
  nextSteps,
  NAME_MAX,
  pathAnswers,
  PHONE_MAX,
  EMAIL_MAX,
  progressLabel,
  resolve,
  sanitizeAnswers,
  summarize,
  TEXT_MAX,
  type Answers,
  type ChoiceStep,
  type DateStep,
  type Errors,
  type FieldKey,
  type Presence,
  type Reason,
  type Step,
  type TextareaStep,
} from "./flow";

const DRAFT_KEY = "lucknowi-contact-draft";
export const CONTACT_EVENT = "lucknowi:contact";

/* ---------------------------------- State --------------------------------- */

type Direction = "forward" | "back";

type State = {
  answers: Answers;
  stepId: string;
  errors: Errors;
  direction: Direction;
  announcement: string;
  /** Bumped to move focus to the step heading. */
  focusToken: number;
  /** Bumped to move focus to the first invalid field. */
  invalidToken: number;
  hydrated: boolean;
};

type Action =
  | { type: "hydrate"; draft: { answers: Answers; stepId: string } | null }
  | { type: "field"; key: FieldKey; value: string }
  | { type: "goTo"; stepId: string; direction: Direction }
  | { type: "invalid"; errors: Errors; stepId?: string }
  | { type: "preselect"; reason: Reason }
  | { type: "reset" };

const initialState: State = {
  answers: {},
  stepId: "reason",
  errors: {},
  direction: "forward",
  announcement: "",
  focusToken: 0,
  invalidToken: 0,
  hydrated: false,
};

function currentIndex(answers: Answers, stepId: string): number {
  return Math.max(
    0,
    getPath(answers).findIndex((step) => step.id === stepId),
  );
}

function announce(answers: Answers, stepId: string): string {
  const path = getPath(answers);
  const index = currentIndex(answers, stepId);
  return `${progressLabel(index, answers)}: ${path[index].title}`;
}

function navigate(
  state: State,
  answers: Answers,
  stepId: string,
  direction: Direction,
): State {
  return {
    ...state,
    answers,
    stepId,
    direction,
    errors: {},
    announcement: announce(answers, stepId),
    focusToken: state.focusToken + 1,
  };
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "hydrate":
      return action.draft
        ? { ...state, ...action.draft, hydrated: true }
        : { ...state, hydrated: true };
    case "field": {
      const errors = { ...state.errors };
      delete errors[action.key];
      // Phone and email share the "at least one" rule, so editing either clears both.
      if (action.key === "phone" || action.key === "email") {
        delete errors.phone;
        delete errors.email;
      }
      return {
        ...state,
        errors,
        answers: { ...state.answers, [action.key]: action.value },
      };
    }
    case "goTo":
      return navigate(state, state.answers, action.stepId, action.direction);
    case "invalid":
      return {
        ...state,
        errors: action.errors,
        stepId: action.stepId ?? state.stepId,
        direction: action.stepId ? "back" : state.direction,
        invalidToken: state.invalidToken + 1,
      };
    case "preselect": {
      if (state.stepId !== "reason") return state;
      const answers = { ...state.answers, reason: action.reason };
      return navigate(state, answers, getPath(answers)[1].id, "forward");
    }
    case "reset":
      return {
        ...initialState,
        hydrated: true,
        announcement: announce({}, "reason"),
        focusToken: state.focusToken + 1,
        invalidToken: state.invalidToken,
      };
  }
}

/* ------------------------------ Draft storage ------------------------------ */

function readDraft(): { answers: Answers; stepId: string } | null {
  try {
    const raw = window.sessionStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return null;
    const { answers: rawAnswers, stepId } = parsed as Record<string, unknown>;
    const answers = sanitizeAnswers(rawAnswers);
    const known = getPath(answers).some((step) => step.id === stepId);
    return { answers, stepId: known ? (stepId as string) : "reason" };
  } catch {
    return null;
  }
}

function writeDraft(answers: Answers, stepId: string): void {
  try {
    const empty = FIELD_KEYS.every((key) => !answers[key]);
    if (empty) window.sessionStorage.removeItem(DRAFT_KEY);
    else window.sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ answers, stepId }));
  } catch {
    // Storage can be unavailable (private mode, quota). The form still works without it.
  }
}

function clearDraft(): void {
  try {
    window.sessionStorage.removeItem(DRAFT_KEY);
  } catch {
    // Nothing to clear.
  }
}

/* --------------------------------- Styling -------------------------------- */

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper";

const inputClass = `block w-full min-w-0 rounded-control border border-border bg-white/60 px-4 text-base text-onyx focus:border-espresso aria-invalid:border-[#9B1C1C] ${focusRing}`;

const primaryButton = `inline-flex h-12 items-center justify-center gap-2 rounded-control bg-espresso px-6 label-caps text-linen hover:bg-espresso-deep disabled:cursor-not-allowed disabled:opacity-70 ${focusRing}`;

const secondaryButton = `inline-flex h-12 items-center justify-center gap-2 rounded-control border border-onyx/25 px-6 label-caps text-onyx hover:border-onyx ${focusRing}`;

/* ---------------------------------- Icons --------------------------------- */

function Icon({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className ?? ""}`}
    >
      {children}
    </svg>
  );
}

const ArrowLeft = () => (
  <Icon>
    <path d="M16 10H4M9 5l-5 5 5 5" />
  </Icon>
);
const ArrowRight = () => (
  <Icon>
    <path d="M4 10h12M11 5l5 5-5 5" />
  </Icon>
);
const Check = () => (
  <Icon className="size-3">
    <path d="M4 10.5l4 4 8-9" />
  </Icon>
);
const Alert = () => (
  <Icon className="mt-0.5">
    <circle cx="10" cy="10" r="8" />
    <path d="M10 6v5M10 14h.01" />
  </Icon>
);
const Spinner = () => (
  <Icon className="motion-safe:animate-spin">
    <path d="M10 2a8 8 0 1 0 8 8" />
  </Icon>
);

/* ------------------------------ Field building blocks ---------------------- */

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p id={id} className="mt-2 flex items-start gap-2 text-sm text-[#9B1C1C]">
      <Alert />
      <span>
        <span className="sr-only">Error: </span>
        {message}
      </span>
    </p>
  );
}

function Field({
  id,
  label,
  presence,
  error,
  children,
}: {
  id: string;
  label: string;
  presence: Presence;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
        {presence !== "hidden" && (
          <span className="font-normal text-ink-muted"> ({presence})</span>
        )}
      </label>
      <div className="mt-2">{children}</div>
      {error && <FieldError id={`${id}-error`} message={error} />}
    </div>
  );
}

const describedBy = (...ids: Array<string | false | undefined>) =>
  ids.filter(Boolean).join(" ") || undefined;

type FieldProps = {
  uid: string;
  answers: Answers;
  errors: Errors;
  hintId?: string;
  onChange: (key: FieldKey, value: string) => void;
};

const layoutClass = {
  rows: "grid gap-3",
  grid: "grid gap-3 sm:grid-cols-2",
  "grid-3": "grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:grid-cols-3",
} as const;

function ChoiceField({ step, uid, answers, errors, hintId, onChange }: FieldProps & { step: ChoiceStep }) {
  const error = errors[step.field];
  const errorId = `${uid}-${step.field}-error`;
  const groups = step.choices(answers);

  return (
    <fieldset
      role="radiogroup"
      aria-invalid={error ? true : undefined}
      aria-required="true"
      aria-describedby={describedBy(hintId, error && errorId)}
      className="min-w-0 space-y-6"
    >
      <legend className="sr-only">{resolve(step.question, answers)}</legend>
      {groups.map((group, groupIndex) => {
        const headingId = `${uid}-${step.field}-group-${groupIndex}`;
        return (
          <div
            key={group.heading ?? "options"}
            role={group.heading ? "group" : undefined}
            aria-labelledby={group.heading ? headingId : undefined}
          >
            {group.heading && (
              <p id={headingId} className="label-caps mb-3 text-ink-muted">
                {group.heading}
              </p>
            )}
            <div className={layoutClass[step.layout]}>
              {group.options.map((option) => {
                const selected = answers[step.field] === option.value;
                return (
                  <label
                    key={option.value}
                    className={`flex min-h-14 min-w-0 cursor-pointer items-center gap-3 rounded-control border px-4 py-3 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-copper ${
                      selected
                        ? "border-espresso bg-espresso/[0.06]"
                        : "border-border bg-white/40 hover:border-onyx/50"
                    }`}
                  >
                    <input
                      type="radio"
                      className="sr-only"
                      name={`${uid}-${step.field}`}
                      value={option.value}
                      checked={selected}
                      onChange={() => onChange(step.field, option.value)}
                    />
                    <span
                      aria-hidden="true"
                      className={`flex size-5 shrink-0 items-center justify-center rounded-full border ${
                        selected
                          ? "border-espresso bg-espresso text-linen"
                          : "border-border bg-white/60"
                      }`}
                    >
                      {selected && <Check />}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-medium">{option.label}</span>
                      {option.description && (
                        <span className="block text-sm text-ink-muted">
                          {option.description}
                        </span>
                      )}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        );
      })}
      {error && <FieldError id={errorId} message={error} />}
    </fieldset>
  );
}

function DateField({ step, uid, answers, errors, hintId, onChange }: FieldProps & { step: DateStep }) {
  const id = `${uid}-${step.field}`;
  const error = errors[step.field];
  const bounds = dateBounds();
  return (
    <Field id={id} label={step.label} presence="required" error={error}>
      <input
        id={id}
        type="date"
        className={`${inputClass} h-12 sm:max-w-xs`}
        value={answers[step.field] ?? ""}
        min={step.range === "future" ? bounds.earliest : undefined}
        max={step.range === "past" ? bounds.latest : undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(hintId, error && `${id}-error`)}
        onChange={(e) => onChange(step.field, e.target.value)}
      />
    </Field>
  );
}

function TextareaField({ step, uid, answers, errors, hintId, onChange }: FieldProps & { step: TextareaStep }) {
  const id = `${uid}-${step.field}`;
  const error = errors[step.field];
  return (
    <Field
      id={id}
      label={step.label}
      presence={step.required ? "required" : "optional"}
      error={error}
    >
      <textarea
        id={id}
        rows={5}
        maxLength={TEXT_MAX}
        className={`${inputClass} min-h-32 py-3`}
        value={answers[step.field] ?? ""}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(hintId, error && `${id}-error`)}
        onChange={(e) => onChange(step.field, e.target.value)}
      />
    </Field>
  );
}

function ContactFields({ uid, answers, errors, hintId, onChange }: FieldProps) {
  const rules = contactRules(answers);
  const input = (
    key: "name" | "phone" | "email",
    config: {
      label: string;
      presence: Presence;
      type: string;
      autoComplete: string;
      inputMode?: "tel" | "email";
      maxLength: number;
    },
  ) => {
    const id = `${uid}-${key}`;
    const error = errors[key];
    return (
      <Field id={id} label={config.label} presence={config.presence} error={error}>
        <input
          id={id}
          name={key}
          type={config.type}
          autoComplete={config.autoComplete}
          inputMode={config.inputMode}
          maxLength={config.maxLength}
          className={`${inputClass} h-12`}
          value={answers[key] ?? ""}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(key === "name" && hintId, error && `${id}-error`)}
          onChange={(e) => onChange(key, e.target.value)}
        />
      </Field>
    );
  };

  return (
    <div className="space-y-6">
      {input("name", {
        label: "Name",
        presence: "required",
        type: "text",
        autoComplete: "name",
        maxLength: NAME_MAX,
      })}
      {rules.phone !== "hidden" &&
        input("phone", {
          label: "Phone",
          presence: rules.phone,
          type: "tel",
          autoComplete: "tel",
          inputMode: "tel",
          maxLength: PHONE_MAX,
        })}
      {rules.email !== "hidden" &&
        input("email", {
          label: "Email",
          presence: rules.email,
          type: "email",
          autoComplete: "email",
          inputMode: "email",
          maxLength: EMAIL_MAX,
        })}
    </div>
  );
}

function StepFields(props: FieldProps & { step: Step }) {
  const { step, ...rest } = props;
  switch (step.kind) {
    case "choice":
      return <ChoiceField step={step} {...rest} />;
    case "date":
      return <DateField step={step} {...rest} />;
    case "textarea":
      return <TextareaField step={step} {...rest} />;
    case "contact":
      return <ContactFields {...rest} />;
  }
}

/* -------------------------------- Confirmation ---------------------------- */

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "error"; message: string }
  | { kind: "success"; reference: string; submitted: Answers };

function Confirmation({
  submitted,
  reference,
  onReset,
  panelRef,
}: {
  submitted: Answers;
  reference: string;
  onReset: () => void;
  panelRef: RefObject<HTMLDivElement | null>;
}) {
  const firstName = (submitted.name ?? "").split(/\s+/)[0];
  return (
    <div
      ref={panelRef}
      tabIndex={-1}
      className="border border-pale-oak bg-white/40 p-5 outline-none sm:p-10"
    >
      <p className="label-caps text-ink-muted">Request received</p>
      <h3 className="mt-3 font-heading text-3xl font-medium leading-tight sm:text-4xl">
        Thank you, {firstName}.
      </h3>
      <div className="mt-8 space-y-4">
        <p className="font-medium">{summarize(submitted)}</p>
        <p>{nextSteps(submitted)}</p>
        <p className="text-sm text-ink-muted">
          Need us sooner? Call{" "}
          <a
            href={site.phone.href}
            className="font-medium text-onyx underline underline-offset-4"
          >
            {site.phone.display}
          </a>
          . Your reference is {reference}.
        </p>
      </div>
      <div className="mt-10">
        <button type="button" className={secondaryButton} onClick={onReset}>
          Send another request
        </button>
      </div>
    </div>
  );
}

/* ----------------------------------- Form --------------------------------- */

const INVALID_SELECTOR =
  'input[aria-invalid="true"], textarea[aria-invalid="true"], [role="radiogroup"][aria-invalid="true"] input';

export default function GuidedContactForm() {
  const uid = useId();
  const [state, dispatch] = useReducer(reducer, initialState);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const sendingRef = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const retryRef = useRef<HTMLButtonElement>(null);

  const { answers, stepId, errors } = state;
  const path = getPath(answers);
  const index = currentIndex(answers, stepId);
  const step = path[index];
  const isLast = isReason(answers.reason) && index === path.length - 1;
  const sending = status.kind === "sending";
  // Until a reason is picked the path is unknown, so show step 1 of a neutral five-part track.
  const total = isReason(answers.reason) ? path.length : 5;
  const hintText = resolve(step.hint, answers);
  const hintId = hintText ? `${uid}-hint` : undefined;

  // Read the saved draft after mount so server and client markup match on first render.
  useEffect(() => {
    dispatch({ type: "hydrate", draft: readDraft() });
  }, []);

  useEffect(() => {
    if (!state.hydrated || status.kind === "success") return;
    writeDraft(answers, stepId);
  }, [state.hydrated, status.kind, answers, stepId]);

  // Other sections can preselect a reason: window.dispatchEvent(new CustomEvent("lucknowi:contact", { detail: { reason } })).
  const succeeded = status.kind === "success";
  useEffect(() => {
    const onSelect = (event: Event) => {
      const reason: unknown = (event as CustomEvent<{ reason?: unknown }>).detail?.reason;
      if (!isReason(reason)) return;
      if (succeeded) {
        setStatus({ kind: "idle" });
        dispatch({ type: "reset" });
      }
      dispatch({ type: "preselect", reason });
    };
    window.addEventListener(CONTACT_EVENT, onSelect);
    return () => window.removeEventListener(CONTACT_EVENT, onSelect);
  }, [succeeded]);

  useEffect(() => {
    if (state.focusToken > 0) headingRef.current?.focus();
  }, [state.focusToken]);

  useEffect(() => {
    if (state.invalidToken > 0) {
      formRef.current?.querySelector<HTMLElement>(INVALID_SELECTOR)?.focus();
    }
  }, [state.invalidToken]);

  useEffect(() => {
    if (succeeded) panelRef.current?.focus();
  }, [succeeded]);

  const failed = status.kind === "error";
  useEffect(() => {
    if (failed) retryRef.current?.focus();
  }, [failed]);

  function goNext() {
    const found = step.validate(answers, dateBounds());
    if (hasErrors(found)) dispatch({ type: "invalid", errors: found });
    else dispatch({ type: "goTo", stepId: path[index + 1].id, direction: "forward" });
  }

  function goBack() {
    if (status.kind === "error") setStatus({ kind: "idle" });
    dispatch({ type: "goTo", stepId: path[index - 1].id, direction: "back" });
  }

  async function submit() {
    if (sendingRef.current) return;
    const invalid = findInvalidStep(answers, dateBounds());
    if (invalid) {
      dispatch({
        type: "invalid",
        errors: invalid.errors,
        stepId: invalid.step.id === step.id ? undefined : invalid.step.id,
      });
      return;
    }

    sendingRef.current = true;
    setStatus({ kind: "sending" });
    const submitted = pathAnswers(answers);
    try {
      const result = await submitContactRequest({ answers: submitted });
      if (result.ok) {
        clearDraft();
        setStatus({ kind: "success", reference: result.reference, submitted });
      } else {
        setStatus({ kind: "error", message: result.error });
      }
    } catch {
      setStatus({
        kind: "error",
        message: "We couldn't send your request. Please check your connection and try again.",
      });
    } finally {
      sendingRef.current = false;
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLFormElement>) {
    if (event.key !== "Enter") return;
    const target = event.target;
    // Textareas keep Enter for new lines; buttons and radios keep their native behavior.
    if (!(target instanceof HTMLInputElement)) return;
    if (target.type === "radio" || target.type === "checkbox") return;
    event.preventDefault();
    if (event.nativeEvent.isComposing) return;
    if (isLast) void submit();
    else goNext();
  }

  function reset() {
    setStatus({ kind: "idle" });
    dispatch({ type: "reset" });
  }

  const liveRegion = (
    <div className="sr-only" aria-live="polite" aria-atomic="true">
      {state.announcement}
    </div>
  );

  if (status.kind === "success") {
    return (
      <>
        {liveRegion}
        <Confirmation
          submitted={status.submitted}
          reference={status.reference}
          onReset={reset}
          panelRef={panelRef}
        />
      </>
    );
  }

  const enter =
    state.direction === "forward"
      ? "motion-safe:starting:translate-x-4"
      : "motion-safe:starting:-translate-x-4";

  return (
    <>
      {liveRegion}
      <form
        ref={formRef}
        noValidate
        aria-busy={sending}
        onSubmit={(event) => {
          event.preventDefault();
          void submit();
        }}
        onKeyDown={onKeyDown}
        className="overflow-hidden border border-pale-oak bg-white/40 p-5 sm:p-10"
      >
        <p className="label-caps text-ink-muted">{progressLabel(index, answers)}</p>
        <div aria-hidden="true" className="mt-3 flex gap-1">
          {Array.from({ length: total }, (_, i) => (
            <span
              key={i}
              className={`h-1 flex-1 ${i <= index ? "bg-espresso" : "bg-pale-oak"}`}
            />
          ))}
        </div>

        <div
          key={step.id}
          className={`mt-8 motion-safe:transition-[opacity,translate] motion-safe:duration-200 motion-safe:ease-out motion-safe:starting:opacity-0 ${enter}`}
        >
          <h3
            ref={headingRef}
            tabIndex={-1}
            className="font-heading text-3xl font-medium leading-tight outline-none sm:text-4xl"
          >
            {resolve(step.question, answers)}
          </h3>
          {hintText && (
            <p id={hintId} className="mt-3 text-ink-muted">
              {hintText}
            </p>
          )}
          <div className="mt-8">
            <StepFields
              step={step}
              uid={uid}
              answers={answers}
              errors={errors}
              hintId={hintId}
              onChange={(key, value) => dispatch({ type: "field", key, value })}
            />
          </div>
        </div>

        {status.kind === "error" && (
          <div
            role="alert"
            className="mt-8 flex flex-wrap items-center justify-between gap-3 border border-[#9B1C1C] px-4 py-3 text-sm text-[#9B1C1C]"
          >
            <p className="flex min-w-0 items-start gap-2">
              <Alert />
              <span>
                <span className="sr-only">Error: </span>
                {status.message}
              </span>
            </p>
            <button
              ref={retryRef}
              type="button"
              className={`h-11 rounded-control px-3 font-medium underline underline-offset-4 ${focusRing}`}
              onClick={() => void submit()}
            >
              Try again
            </button>
          </div>
        )}

        <div className="mt-10 flex items-center justify-between gap-4">
          {index > 0 ? (
            <button
              type="button"
              disabled={sending}
              onClick={goBack}
              className={`-ml-3 inline-flex h-12 items-center gap-2 rounded-control px-3 text-sm font-medium hover:underline underline-offset-4 disabled:opacity-60 ${focusRing}`}
            >
              <ArrowLeft />
              Back
            </button>
          ) : (
            <span />
          )}
          {isLast ? (
            <button key="submit" type="submit" disabled={sending} className={primaryButton}>
              {sending ? (
                <>
                  <Spinner />
                  Sending…
                </>
              ) : (
                "Send request"
              )}
            </button>
          ) : (
            <button key="next" type="button" onClick={goNext} className={primaryButton}>
              Continue
              <ArrowRight />
            </button>
          )}
        </div>
      </form>
    </>
  );
}
