"use client";

import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import clsx from "clsx";
import { gsap } from "gsap";
import { AlertTriangle, ArrowRight, Check, ChevronDown, ChevronUp, CornerDownLeft, Loader2, Lock, Phone } from "lucide-react";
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

type Status = "idle" | "sending" | "done" | "error";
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
      return a.when === pickDate && !a.date ? "Please choose a date" : "";
    case "contactTime":
      return a.contactTime ? "" : "Please pick one";
    case "insured":
      return a.insured ? "" : "Please pick one";
    default:
      return "";
  }
}

export function BookingForm() {
  // Read ?location= / ?service= without useSearchParams, so the page stays fully static (no streamed boundary).
  const search = useSyncExternalStore(
    noop,
    () => window.location.search,
    () => "",
  );
  const [appliedSearch, setAppliedSearch] = useState("");
  const [a, setA] = useState<Answers>(empty);
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [error, setError] = useState("");
  const [flash, setFlash] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const panel = useRef<HTMLDivElement>(null);
  const advanceTimer = useRef(0);

  if (search !== appliedSearch) {
    setAppliedSearch(search);
    const params = new URLSearchParams(search);
    const loc = params.get("location");
    const reason = serviceToReason[params.get("service") ?? ""];
    const known = loc && locations.some((l) => l.slug === loc);
    setA((prev) => ({
      ...prev,
      location: known ? loc : prev.location,
      reason: reason ?? prev.reason,
    }));
    if (known) setIndex(1);
  }

  const steps: StepId[] = [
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
  const step = steps[Math.min(index, steps.length - 1)];
  const loc = locations.find((l) => l.slug === a.location);
  const first = a.firstName.trim();
  const progress = Math.round((index / (steps.length - 1)) * 100);
  const whenValue = a.when === pickDate ? a.date : a.when;

  const set = <K extends keyof Answers>(key: K, value: Answers[K]) => {
    setA((prev) => ({ ...prev, [key]: value }));
    setError("");
  };

  const go = (to: number) => {
    window.clearTimeout(advanceTimer.current);
    setDir(to > index ? 1 : -1);
    setIndex(Math.max(0, Math.min(to, steps.length - 1)));
    setError("");
    setFlash("");
  };

  const next = () => {
    const msg = errorFor(step, a);
    if (msg) return setError(msg);
    if (step === "review") return submit();
    go(index + 1);
  };

  const choose = <K extends ChoiceKey>(key: K, value: Answers[K], advance = true) => {
    set(key, value);
    setFlash(value);
    if (!advance) return;
    window.clearTimeout(advanceTimer.current);
    advanceTimer.current = window.setTimeout(() => {
      setFlash("");
      setDir(1);
      setIndex((i) => i + 1);
    }, 420);
  };

  async function submit() {
    setStatus("sending");
    // The static demo build (GitHub Pages) has no server to receive the request.
    if (process.env.NEXT_PUBLIC_STATIC_DEMO) {
      setStatus("done");
      return;
    }
    try {
      const res = await fetch("/api/appointment", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...a,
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
    el.querySelector<HTMLInputElement>("input[type=text], input[type=tel], input[type=email]")?.focus({ preventScroll: true });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(el, { opacity: 0, y: 36 * dir }, { opacity: 1, y: 0, duration: 0.55, ease: "expo.out" });
  }, [index, status, dir]);

  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (status === "done" || e.metaKey || e.ctrlKey || e.altKey) return;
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

  if (status === "done") {
    return (
      <div ref={panel} className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-6 py-16" role="status">
        <span className="grid size-14 place-items-center rounded-full bg-red text-white">
          <Check className="size-6" />
        </span>
        <h2 className="display mt-8 text-4xl lg:text-6xl">
          You’re on the list{first ? `, ${first}` : ""}. <em>Talk soon.</em>
        </h2>
        <p className="mt-5 max-w-md text-lg text-ink-soft">
          Our {loc?.name} team will call you shortly to confirm your appointment and verify your benefits. Need us sooner?
        </p>
        <a
          href={`tel:${loc?.phone.tel ?? site.phones.newPatients.tel}`}
          className="mt-8 inline-flex h-12 items-center gap-2 self-start rounded-full bg-red px-6 font-medium text-white"
        >
          <Phone className="size-4" /> Call {loc?.phone.label ?? site.phones.newPatients.label}
        </a>
      </div>
    );
  }

  const num = index + 1;
  let submitLabel = "OK";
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
        <Question num={num}>
          {step === "location" && "Which clinic works best for you?"}
          {step === "reason" && "What brings you in?"}
          {step === "firstName" && "First things first — what’s your first name?"}
          {step === "lastName" && <>And your last name, {first}?</>}
          {step === "phone" && <>What’s the best number to reach you, {first}?</>}
          {step === "email" && "And your email?"}
          {step === "when" && "When would you like to come in?"}
          {step === "contactTime" && "When’s the best time for us to call?"}
          {step === "insured" && "Do you have health insurance?"}
          {step === "insuranceCompany" && "Which insurance company?"}
          {step === "review" && <>Almost done{first ? `, ${first}` : ""}. Look right?</>}
        </Question>

        {step === "reason" && <Hint>Just a general reason — please don’t share medical details here.</Hint>}
        {step === "phone" && <Hint>We’ll call to confirm your visit and verify your benefits.</Hint>}
        {step === "insuranceCompany" && <Hint>Optional — we’ll verify your coverage before your first visit.</Hint>}

        <div className="mt-8">
          {step === "location" && (
            <Choices wide>
              {locations.map((l, i) => (
                <Choice
                  key={l.slug}
                  letter={LETTERS[i]}
                  selected={a.location === l.slug}
                  flashing={flash === l.slug}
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
              {reasons.map((r, i) => (
                <Choice key={r} letter={LETTERS[i]} selected={a.reason === r} flashing={flash === r} onClick={() => choose("reason", r)}>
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
              placeholder="Type your answer here…"
            />
          )}
          {step === "lastName" && (
            <TextAnswer
              label="Last name"
              value={a.lastName}
              onChange={(v) => set("lastName", v)}
              autoComplete="family-name"
              placeholder="Type your answer here…"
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
                {whenOptions.map((w, i) => (
                  <Choice
                    key={w}
                    letter={LETTERS[i]}
                    selected={a.when === w}
                    flashing={flash === w}
                    onClick={() => choose("when", w, w !== pickDate)}
                  >
                    {w}
                  </Choice>
                ))}
              </Choices>
              {a.when === pickDate && (
                <label className="mt-5 block max-w-sm sm:pl-9">
                  <span className="sr-only">Preferred visit date</span>
                  <input
                    type="date"
                    value={a.date}
                    min={new Date().toISOString().slice(0, 10)}
                    onChange={(e) => set("date", e.target.value)}
                    className="h-14 w-full border-b-2 border-ink/20 bg-transparent text-2xl text-ink outline-none focus:border-red"
                  />
                </label>
              )}
            </>
          )}

          {step === "contactTime" && (
            <Choices>
              {callTimes.map((t, i) => (
                <Choice
                  key={t}
                  letter={LETTERS[i]}
                  selected={a.contactTime === t}
                  flashing={flash === t}
                  onClick={() => choose("contactTime", t)}
                >
                  {t}
                </Choice>
              ))}
            </Choices>
          )}

          {step === "insured" && (
            <Choices>
              {(["yes", "no"] as const).map((v, i) => (
                <Choice key={v} letter={LETTERS[i]} selected={a.insured === v} flashing={flash === v} onClick={() => choose("insured", v)}>
                  {v === "yes" ? "Yes" : "No"}
                </Choice>
              ))}
            </Choices>
          )}

          {step === "review" && (
            <div className="space-y-5 sm:pl-9">
              <dl className="divide-y divide-line rounded-2xl border border-line bg-white">
                {(
                  [
                    ["Clinic", loc?.name, "location"],
                    ["Reason", a.reason, "reason"],
                    ["Name", `${a.firstName} ${a.lastName}`, "firstName"],
                    ["Phone", a.phone, "phone"],
                    ["Email", a.email, "email"],
                    ["When", whenValue, "when"],
                    ["Call me", a.contactTime, "contactTime"],
                    ["Insurance", a.insured === "yes" ? a.insuranceCompany || "Yes" : "No", "insured"],
                  ] satisfies [string, string | undefined, StepId][]
                ).map(([label, value, edit]) => (
                  <div key={label} className="flex items-center gap-4 px-4 py-2.5 text-[15px]">
                    <dt className="w-24 shrink-0 text-muted">{label}</dt>
                    <dd className="min-w-0 flex-1 truncate">{value}</dd>
                    <button type="button" onClick={() => go(steps.indexOf(edit))} className="text-[13px] text-muted hover:text-red">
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
              <p className="flex items-start gap-2 rounded-2xl bg-bone-2 p-4 text-[13px] text-ink-soft">
                <Lock className="mt-0.5 size-3.5 shrink-0" /> For scheduling only — please don’t include symptoms or insurance ID numbers.
                Our team will call to confirm and discuss your care privately. For emergencies, call 911.
              </p>
              {status === "error" && (
                <p role="alert" className="text-sm text-red">
                  Something went wrong sending your request. Please call {loc?.phone.label ?? site.phones.newPatients.label}.
                </p>
              )}
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4 sm:pl-9">
          {error ? (
            <p role="alert" className="inline-flex items-center gap-2 rounded-lg bg-red/10 px-3 py-2 text-[14px] text-red">
              <AlertTriangle className="size-4" /> {error}
            </p>
          ) : (
            <>
              <button
                type="submit"
                disabled={status === "sending"}
                className={clsx(
                  "inline-flex h-12 items-center gap-2 rounded-xl px-5 text-[16px] font-medium text-white transition-colors disabled:opacity-60",
                  step === "review" ? "bg-red hover:bg-red-deep" : "bg-ink hover:bg-ink-2",
                )}
              >
                {status === "sending" && <Loader2 className="size-4 animate-spin" />}
                {submitLabel}
                {step === "review" ? <ArrowRight className="size-4" /> : <Check className="size-4" />}
              </button>
              <span className="hidden items-center gap-1 text-[13px] text-muted sm:inline-flex">
                press <strong className="font-medium text-ink-soft">Enter</strong> <CornerDownLeft className="size-3.5" />
              </span>
            </>
          )}
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-20 flex items-center justify-between gap-4 bg-white/85 px-6 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur">
        <span className="text-[13px] text-muted">
          Prefer to talk?{" "}
          <a href={`tel:${site.phones.newPatients.tel}`} className="font-medium text-ink hover:text-red">
            {site.phones.newPatients.label}
          </a>
        </span>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] text-muted">
            {num}/{steps.length}
          </span>
          <div className="flex overflow-hidden rounded-xl bg-red text-white">
            <button
              type="button"
              onClick={() => go(index - 1)}
              disabled={index === 0}
              aria-label="Previous question"
              className="grid size-10 place-items-center hover:bg-red-deep disabled:opacity-40"
            >
              <ChevronUp className="size-5" />
            </button>
            <span className="w-px bg-white/25" />
            <button
              type="button"
              onClick={() => next()}
              disabled={step === "review"}
              aria-label="Next question"
              className="grid size-10 place-items-center hover:bg-red-deep disabled:opacity-40"
            >
              <ChevronDown className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}

function Question({ num, children }: { num: number; children: React.ReactNode }) {
  return (
    <h2 className="flex gap-3 text-[1.75rem] font-medium leading-[1.15] tracking-[-0.03em] text-balance sm:text-[2.25rem] lg:text-[2.5rem]">
      <span className="mt-[0.35em] inline-flex shrink-0 items-center gap-1 text-[0.5em] text-red">
        {num} <ArrowRight className="size-[0.9em]" />
      </span>
      <span>{children}</span>
    </h2>
  );
}

function Hint({ children }: { children: React.ReactNode }) {
  return <p className="mt-2 sm:pl-9 text-[15px] text-muted sm:text-base">{children}</p>;
}

function Choices({ children, wide }: { children: React.ReactNode; wide?: boolean }) {
  return <div className={clsx("grid gap-2 sm:pl-9", wide ? "sm:grid-cols-2" : "max-w-md")}>{children}</div>;
}

function Choice({
  letter,
  selected,
  flashing,
  onClick,
  sub,
  children,
}: {
  letter: string;
  selected: boolean;
  flashing: boolean;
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
        "group flex min-h-12 items-center gap-3 rounded-xl border px-3 py-2 text-left transition-colors",
        selected ? "border-red bg-red/[0.07]" : "border-ink/15 bg-white hover:border-ink/35 hover:bg-bone-2",
        flashing && "animate-[choice-flash_0.42s_ease-in-out]",
      )}
    >
      <span
        className={clsx(
          "grid size-6 shrink-0 place-items-center rounded-md border font-mono text-[11px] transition-colors",
          selected ? "border-red bg-red text-white" : "border-ink/20 bg-white text-ink-soft",
        )}
      >
        {letter}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[16px] leading-snug">{children}</span>
        {sub && <span className="block truncate text-[13px] text-muted">{sub}</span>}
      </span>
      {selected && <Check className="size-4 shrink-0 text-red" />}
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
    <label className="block sm:pl-9">
      <span className="sr-only">{label}</span>
      <input
        type="text"
        {...props}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border-b-2 border-ink/20 bg-transparent pb-2 text-[1.6rem] text-ink outline-none transition-colors placeholder:text-ink/25 focus:border-red sm:text-[2rem]"
      />
    </label>
  );
}
