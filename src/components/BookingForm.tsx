"use client";

import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import clsx from "clsx";
import { gsap } from "gsap";
import { Loader2 } from "lucide-react";
import { locations } from "@/lib/locations";
import { site } from "@/lib/site";

const reasons = [
  "Back pain",
  "Neck pain",
  "Car accident / injury",
  "Sports injury",
  "Headaches",
  "Joint pain",
  "Allergy testing",
  "Nutrition / weight",
  "Something else",
];

const serviceToReason: Record<string, string> = {
  "accident-injury": "Car accident / injury",
  "sports-medicine": "Sports injury",
  "allergy-testing": "Allergy testing",
  "nutrition-detox": "Nutrition / weight",
  "weight-management": "Nutrition / weight",
};

// Every service slug we know of: anything a clinic offers, plus the ones mapped to a reason above.
const knownServices = new Set([...locations.flatMap((l) => l.services), ...Object.keys(serviceToReason)]);

/** Clinics that offer `service`; every clinic when no service is given or none offers it. */
function clinicsFor(service: string) {
  const offering = service ? locations.filter((l) => l.services.includes(service)) : [];
  return offering.length ? offering : locations;
}

const pickDate = "I have a date in mind";
const whenOptions = ["As soon as possible", "This week", "Next week", pickDate];
const callTimes = ["ASAP", "Morning", "Afternoon"];
const LETTERS = "ABCDEFGHIJ";

type Answers = {
  location: string;
  reason: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  when: string;
  date: string;
  contactTime: string;
  insured: "" | "yes" | "no";
  insuranceCompany: string;
  smsOptIn: boolean;
};

type StepId =
  "location" | "reason" | "firstName" | "lastName" | "phone" | "email" | "when" | "contactTime" | "insured" | "insuranceCompany" | "review";

type ChoiceKey = "location" | "reason" | "when" | "contactTime" | "insured";

// "demo": the static preview build, which has no server to receive the request.
type Status = "idle" | "sending" | "done" | "demo" | "error";
const noop = () => () => {};

const empty: Answers = {
  location: "",
  reason: "",
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  when: "",
  date: "",
  contactTime: "",
  insured: "",
  insuranceCompany: "",
  smsOptIn: false,
};

function todayInPhoenix(): string {
  return new Date().toLocaleDateString("en-CA", { timeZone: "America/Phoenix" });
}

type Preset = "location" | "reason";

function stepsFor(a: Answers, preset: Preset[]): StepId[] {
  const all: StepId[] = [
    "location",
    "reason",
    "firstName",
    "lastName",
    "phone",
    "email",
    "when",
    "contactTime",
    "insured",
    ...(a.insured === "yes" ? (["insuranceCompany"] as const) : []),
    "review",
  ];
  return all.filter((id) => !preset.some((p) => p === id));
}

function errorFor(id: StepId, a: Answers): string {
  switch (id) {
    case "location":
      return a.location ? "" : "Please pick a clinic";
    case "reason":
      return a.reason ? "" : "Please pick one";
    case "firstName":
    case "lastName":
      return a[id].trim() ? "" : "Please fill this in";
    case "phone":
      return a.phone.replace(/\D/g, "").length >= 10 ? "" : "Please enter a 10-digit phone number";
    case "email":
      return /^\S+@\S+\.\S+$/.test(a.email.trim()) ? "" : "Hmm… that email doesn’t look right";
    case "when":
      if (!a.when) return "Please pick one";
      if (a.when !== pickDate) return "";
      if (!a.date) return "Please choose a date";
      return a.date < todayInPhoenix() ? "Please choose today or a later date" : "";
    case "contactTime":
      return a.contactTime ? "" : "Please pick one";
    case "insured":
      return a.insured ? "" : "Please pick one";
    default:
      return "";
  }
}

export function BookingForm() {
  // Read ?location= / ?concern= / ?service= without useSearchParams, so the page stays fully static (no streamed boundary).
  const search = useSyncExternalStore(
    noop,
    () => window.location.search,
    () => "",
  );
  const [appliedSearch, setAppliedSearch] = useState("");
  const [a, setA] = useState<Answers>(empty);
  const [service, setService] = useState("");
  const [preset, setPreset] = useState<Preset[]>([]);
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [error, setError] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [editing, setEditing] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const advanceTimer = useRef(0);

  if (search !== appliedSearch) {
    setAppliedSearch(search);
    const params = new URLSearchParams(search);
    const loc = params.get("location");
    const concern = params.get("concern")?.trim().slice(0, 80);
    const svc = params.get("service") ?? "";
    const nextService = knownServices.has(svc) ? svc : "";
    const reason = concern || serviceToReason[nextService];
    const allowed = clinicsFor(nextService);
    // A ?location= that doesn't offer the service is ignored; a service only one clinic offers picks that clinic.
    const presetLoc = loc && allowed.some((l) => l.slug === loc) ? loc : nextService && allowed.length === 1 ? allowed[0].slug : "";
    const known = Boolean(presetLoc);
    setService(nextService);
    setA((prev) => ({
      ...prev,
      location: presetLoc || (allowed.some((l) => l.slug === prev.location) ? prev.location : ""),
      reason: reason || prev.reason,
    }));
    setPreset([...(known ? (["location"] as const) : []), ...(reason ? (["reason"] as const) : [])]);
    setIndex(0);
  }

  const steps = stepsFor(a, preset);
  const step = steps[Math.min(index, steps.length - 1)];
  if (editing && step === "review") setEditing(false);
  const clinics = clinicsFor(service);
  const loc = clinics.find((l) => l.slug === a.location);
  const first = a.firstName.trim();
  const progress = Math.round((index / (steps.length - 1)) * 100);
  const whenValue = a.when === pickDate ? a.date : a.when;

  const check = (id: StepId, answers: Answers) =>
    id === "location" && !clinics.some((l) => l.slug === answers.location) ? "Please pick a clinic" : errorFor(id, answers);

  const set = <K extends keyof Answers>(key: K, value: Answers[K]) => {
    setA((prev) => ({ ...prev, [key]: value }));
    setError("");
  };

  const go = (to: number) => {
    window.clearTimeout(advanceTimer.current);
    setDir(to > index ? 1 : -1);
    setIndex(Math.max(0, Math.min(to, steps.length - 1)));
    setError("");
  };

  const after = (answers: Answers) => {
    const nextSteps = stepsFor(answers, preset);
    return editing && nextSteps[index + 1] !== "insuranceCompany" ? nextSteps.length - 1 : index + 1;
  };

  const edit = (id: StepId) => {
    setEditing(step === "review");
    if ((id === "location" || id === "reason") && preset.some((p) => p === id)) {
      const unlocked = preset.filter((p) => p !== id);
      setPreset(unlocked);
      window.clearTimeout(advanceTimer.current);
      setDir(-1);
      setIndex(stepsFor(a, unlocked).indexOf(id));
      setError("");
      return;
    }
    go(steps.indexOf(id));
  };

  const next = () => {
    const msg = check(step, a);
    if (msg) {
      setError(msg);
      // Put the cursor back in the field that needs fixing (choice steps keep focus where it is).
      panel.current?.querySelector<HTMLElement>("input[type=text], input[type=tel], input[type=email]")?.focus();
      return;
    }
    if (step !== "review") return go(after(a));
    // Re-check every answer before sending; jump to the first one that's missing or invalid.
    const invalid = stepsFor(a, []).find((id) => check(id, a));
    if (!invalid) return submit();
    edit(invalid);
    setError(check(invalid, a));
  };

  const choose = <K extends ChoiceKey>(key: K, value: Answers[K], advance = true) => {
    window.clearTimeout(advanceTimer.current);
    set(key, value);
    if (!advance) return;
    const target = after({ ...a, [key]: value });
    advanceTimer.current = window.setTimeout(() => {
      setDir(1);
      setIndex(target);
    }, 250);
  };

  async function submit() {
    if (status === "sending") return;
    // The static demo build (GitHub Pages) has no server to receive the request: say so instead of faking success.
    if (process.env.NEXT_PUBLIC_STATIC_DEMO) {
      setStatus("demo");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/appointment", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...a,
          service,
          insuranceCompany: a.insured === "yes" ? a.insuranceCompany : "",
          date: whenValue,
          smsOptIn: a.smsOptIn ? "on" : "",
        }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  useLayoutEffect(() => {
    const el = panel.current;
    if (!el) return;
    // Move focus into the new step: its text field, or else its heading (choice, review and completion steps).
    const target =
      el.querySelector<HTMLElement>("input[type=text], input[type=tel], input[type=email]") ?? el.querySelector<HTMLElement>("[data-step-heading]");
    target?.focus({ preventScroll: true });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(el, { opacity: 0, y: 36 * dir }, { opacity: 1, y: 0, duration: 0.55, ease: "expo.out" });
  }, [index, step, status, dir]);

  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (status === "done" || status === "demo" || e.isComposing || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    const typing = e.target instanceof Element && e.target.matches("input, textarea, select");
    if (e.key === "ArrowUp" && !typing) {
      e.preventDefault();
      go(index - 1);
      return;
    }
    if (e.key === "ArrowDown" && !typing) {
      e.preventDefault();
      next();
      return;
    }
    if (typing || e.key.length !== 1) return;
    // Letter shortcuts only while focus is inside the current step (WCAG 2.1.4), never page-wide.
    if (!(e.target instanceof Node && panel.current?.contains(e.target))) return;
    const choice = panel.current?.querySelectorAll<HTMLButtonElement>("[data-choice]")[LETTERS.indexOf(e.key.toUpperCase())];
    if (choice) {
      e.preventDefault();
      choice.click();
    }
  });
  useEffect(() => {
    const timer = advanceTimer;
    const handler = (e: KeyboardEvent) => onKey(e);
    window.addEventListener("keydown", handler);
    return () => {
      window.removeEventListener("keydown", handler);
      window.clearTimeout(timer.current);
    };
  }, []);

  const phone = loc?.phone ?? site.phones.newPatients;

  if (status === "demo") {
    return (
      <div ref={panel} className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-6 py-16" role="status">
        <h2 data-step-heading tabIndex={-1} className="text-[1.75rem] font-medium tracking-[-0.03em] outline-none sm:text-[2.25rem]">
          This preview can’t send requests.
        </h2>
        <p className="mt-4 max-w-md text-lg text-ink-soft">
          Nothing was sent{first ? `, ${first}` : ""}. To book your appointment, please call {loc ? `our ${loc.name} team` : "us"} at{" "}
          {phone.label}.
        </p>
        <a
          href={`tel:${phone.tel}`}
          className="mt-8 inline-flex h-12 items-center self-start rounded-lg bg-red px-6 font-medium text-white hover:bg-red-deep"
        >
          Call {phone.label}
        </a>
      </div>
    );
  }

  if (status === "done") {
    return (
      <div ref={panel} className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-6 py-16" role="status">
        <h2 data-step-heading tabIndex={-1} className="text-[1.75rem] font-medium tracking-[-0.03em] outline-none sm:text-[2.25rem]">
          Thanks{first ? `, ${first}` : ""}. We got your request.
        </h2>
        <p className="mt-4 max-w-md text-lg text-ink-soft">
          Our {loc?.name} team will call you to confirm your appointment and check your insurance. Want to talk now?
        </p>
        <a
          href={`tel:${loc?.phone.tel ?? site.phones.newPatients.tel}`}
          className="mt-8 inline-flex h-12 items-center self-start rounded-lg bg-red px-6 font-medium text-white hover:bg-red-deep"
        >
          Call {loc?.phone.label ?? site.phones.newPatients.label}
        </a>
      </div>
    );
  }

  let submitLabel = "Continue";
  if (step === "review") submitLabel = "Request appointment";
  else if (step === "insuranceCompany" && !a.insuranceCompany) submitLabel = "Skip";

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        next();
      }}
      className="flex flex-1 flex-col"
    >
      <div
        className="h-[3px] bg-ink/[0.06]"
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Booking progress"
      >
        <div className="h-full bg-red transition-[width] duration-500 ease-out" style={{ width: `${Math.max(progress, 3)}%` }} />
      </div>

      <div
        ref={panel}
        className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-6 pt-12 pb-32 sm:pt-16"
        aria-live="polite"
      >
        {index === 0 && preset.length > 0 && (
          <p className="mb-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-muted">
            {preset.includes("location") && loc && (
              <span>
                Booking at <span className="text-ink">AFC {loc.name}</span>{" "}
                <button type="button" onClick={() => edit("location")} className="underline hover:text-ink">
                  Change
                </button>
              </span>
            )}
            {preset.includes("reason") && (
              <span>
                For <span className="text-ink">{a.reason.toLowerCase()}</span>{" "}
                <button type="button" onClick={() => edit("reason")} className="underline hover:text-ink">
                  Change
                </button>
              </span>
            )}
          </p>
        )}
        <Question>
          {step === "location" && "Which clinic works best for you?"}
          {step === "reason" && "What brings you in?"}
          {step === "firstName" && "What’s your first name?"}
          {step === "lastName" && <>And your last name, {first}?</>}
          {step === "phone" && <>What’s the best number to reach you, {first}?</>}
          {step === "email" && "And your email?"}
          {step === "when" && "When would you like to come in?"}
          {step === "contactTime" && "When’s the best time for us to call?"}
          {step === "insured" && "Do you have health insurance?"}
          {step === "insuranceCompany" && "Which insurance company?"}
          {step === "review" && "Check your details"}
        </Question>

        {step === "reason" && <Hint>A general reason is enough. Please don’t share medical details here.</Hint>}
        {step === "phone" && <Hint>We’ll call to confirm your visit and verify your benefits.</Hint>}
        {step === "insuranceCompany" && <Hint>Optional. We’ll check your coverage before your first visit.</Hint>}

        <div className="mt-8">
          {step === "location" && (
            <Choices wide>
              {clinics.map((l) => (
                <Choice
                  key={l.slug}
                  selected={a.location === l.slug}
                  onClick={() => choose("location", l.slug)}
                  sub={`${l.street}, ${l.locality}`}
                >
                  {l.name}
                </Choice>
              ))}
            </Choices>
          )}

          {step === "reason" && (
            <Choices>
              {reasons.map((r) => (
                <Choice key={r} selected={a.reason === r} onClick={() => choose("reason", r)}>
                  {r}
                </Choice>
              ))}
            </Choices>
          )}

          {step === "firstName" && (
            <TextAnswer
              label="First name"
              value={a.firstName}
              onChange={(v) => set("firstName", v)}
              autoComplete="given-name"
            />
          )}
          {step === "lastName" && (
            <TextAnswer
              label="Last name"
              value={a.lastName}
              onChange={(v) => set("lastName", v)}
              autoComplete="family-name"
            />
          )}
          {step === "phone" && (
            <TextAnswer
              label="Mobile phone"
              type="tel"
              inputMode="tel"
              value={a.phone}
              onChange={(v) => set("phone", v)}
              autoComplete="tel"
              placeholder="(480) 555-0123"
            />
          )}
          {step === "email" && (
            <TextAnswer
              label="Email"
              type="email"
              inputMode="email"
              value={a.email}
              onChange={(v) => set("email", v)}
              autoComplete="email"
              placeholder="name@example.com"
            />
          )}
          {step === "insuranceCompany" && (
            <TextAnswer
              label="Insurance company"
              value={a.insuranceCompany}
              onChange={(v) => set("insuranceCompany", v)}
              placeholder="e.g. Aetna, BCBS, Medicare"
            />
          )}

          {step === "when" && (
            <>
              <Choices>
                {whenOptions.map((w) => (
                  <Choice key={w} selected={a.when === w} onClick={() => choose("when", w, w !== pickDate)}>
                    {w}
                  </Choice>
                ))}
              </Choices>
              {a.when === pickDate && (
                <label className="mt-5 block max-w-sm">
                  <span className="sr-only">Preferred visit date</span>
                  <input
                    type="date"
                    value={a.date}
                    min={todayInPhoenix()}
                    onChange={(e) => set("date", e.target.value)}
                    className="h-14 w-full border-b-2 border-ink/20 bg-transparent text-2xl text-ink outline-none focus:border-red"
                  />
                </label>
              )}
            </>
          )}

          {step === "contactTime" && (
            <Choices>
              {callTimes.map((t) => (
                <Choice key={t} selected={a.contactTime === t} onClick={() => choose("contactTime", t)}>
                  {t}
                </Choice>
              ))}
            </Choices>
          )}

          {step === "insured" && (
            <Choices>
              {(["yes", "no"] as const).map((v) => (
                <Choice key={v} selected={a.insured === v} onClick={() => choose("insured", v)}>
                  {v === "yes" ? "Yes" : "No"}
                </Choice>
              ))}
            </Choices>
          )}

          {step === "review" && (
            <div className="space-y-5">
              <dl className="divide-y divide-line border-y border-line">
                {(
                  [
                    ["Clinic", loc?.name, "location"],
                    ["Reason", a.reason, "reason"],
                    ["First name", a.firstName, "firstName"],
                    ["Last name", a.lastName, "lastName"],
                    ["Phone", a.phone, "phone"],
                    ["Email", a.email, "email"],
                    ["When", whenValue, "when"],
                    ["Call me", a.contactTime, "contactTime"],
                    ["Insurance", a.insured === "yes" ? a.insuranceCompany || "Yes" : "No", "insured"],
                  ] satisfies [string, string | undefined, StepId][]
                ).map(([label, value, id]) => (
                  <div key={label} className="flex items-center gap-4 py-3 text-[15px]">
                    <dt className="w-24 shrink-0 text-muted">{label}</dt>
                    <dd className="min-w-0 flex-1 truncate">{value}</dd>
                    <button type="button" onClick={() => edit(id)} className="text-[14px] text-muted underline hover:text-ink">
                      Edit
                    </button>
                  </div>
                ))}
              </dl>
              <label className="flex cursor-pointer items-start gap-3 text-[13px] leading-relaxed text-muted">
                <input
                  type="checkbox"
                  checked={a.smsOptIn}
                  onChange={(e) => set("smsOptIn", e.target.checked)}
                  className="mt-1 size-4 accent-red"
                />
                I agree to receive text messages from AFC Chiropractic about scheduling at the number above. Reply STOP to opt out, HELP for
                help. Message and data rates may apply. Frequency varies.
              </label>
              <p className="text-[13px] leading-relaxed text-muted">
                This form is for scheduling only. Please don’t include symptoms or insurance ID numbers. For emergencies, call 911.
              </p>
              {status === "error" && (
                <p role="alert" className="text-sm text-red">
                  Something went wrong sending your request. Please call {loc?.phone.label ?? site.phones.newPatients.label}.
                </p>
              )}
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          {/* The button stays mounted beside the error so keyboard focus isn't dropped. */}
          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex h-12 items-center gap-2 rounded-lg bg-red px-6 text-[16px] font-medium text-white transition-colors hover:bg-red-deep disabled:opacity-60"
          >
            {status === "sending" && <Loader2 className="size-4 animate-spin" />}
            {submitLabel}
          </button>
          {error && (
            <p role="alert" className="text-[15px] text-red">
              {error}
            </p>
          )}
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-20 flex items-center justify-between gap-4 border-t border-line bg-white px-6 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-[14px]">
        <button type="button" onClick={() => go(index - 1)} disabled={index === 0} className="text-ink-soft hover:text-ink disabled:invisible">
          Back
        </button>
        <span className="text-muted">
          {index + 1} of {steps.length}
        </span>
        <a href={`tel:${site.phones.newPatients.tel}`} className="text-ink-soft hover:text-ink">
          Call {site.phones.newPatients.label}
        </a>
      </div>
    </form>
  );
}

function Question({ children }: { children: React.ReactNode }) {
  return (
    <h2
      data-step-heading
      tabIndex={-1}
      className="text-[1.75rem] font-medium leading-[1.15] tracking-[-0.03em] text-balance outline-none sm:text-[2.25rem]"
    >
      {children}
    </h2>
  );
}

function Hint({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 text-[15px] text-muted sm:text-base">{children}</p>;
}

function Choices({ children, wide }: { children: React.ReactNode; wide?: boolean }) {
  return <div className={clsx("grid gap-2", wide ? "sm:grid-cols-2" : "max-w-md")}>{children}</div>;
}

function Choice({
  selected,
  onClick,
  sub,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  sub?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      data-choice
      aria-pressed={selected}
      onClick={onClick}
      className={clsx(
        "flex min-h-12 flex-col justify-center rounded-lg border px-4 py-2.5 text-left transition-colors",
        selected ? "border-ink bg-ink text-white" : "border-ink/15 bg-white hover:border-ink/40",
      )}
    >
      <span className="text-[16px] leading-snug">{children}</span>
      {sub && <span className={clsx("truncate text-[13px]", selected ? "text-white/70" : "text-muted")}>{sub}</span>}
    </button>
  );
}

function TextAnswer({
  label,
  value,
  onChange,
  ...props
}: { label: string; value: string; onChange: (v: string) => void } & Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "value" | "onChange"
>) {
  return (
    <label className="block">
      <span className="sr-only">{label}</span>
      <input
        type="text"
        {...props}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border-b-2 border-ink/20 bg-transparent pb-2 text-[1.6rem] text-ink outline-none transition-colors placeholder:text-ink/30 focus:border-ink sm:text-[2rem]"
      />
    </label>
  );
}
