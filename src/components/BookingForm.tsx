"use client";

import { useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import clsx from "clsx";
import { gsap } from "gsap";
import { ArrowLeft, ArrowRight, Check, Loader2, Lock, MapPin, Phone } from "lucide-react";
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

type Status = "idle" | "sending" | "done" | "error";
const noop = () => () => {};

export function BookingForm() {
  // Read ?location= / ?service= without useSearchParams, so the page stays fully static (no streamed boundary).
  const search = useSyncExternalStore(noop, () => window.location.search, () => "");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [step, setStep] = useState(0);
  const [location, setLocation] = useState("");
  const [reason, setReason] = useState("");
  if (search !== appliedSearch) {
    setAppliedSearch(search);
    const params = new URLSearchParams(search);
    const loc = params.get("location");
    if (loc && locations.some((l) => l.slug === loc)) {
      setLocation(loc);
      setStep(1);
    }
    const r = serviceToReason[params.get("service") ?? ""];
    if (r) setReason(r);
  }
  const [insured, setInsured] = useState<"yes" | "no" | "">("");
  const [status, setStatus] = useState<Status>("idle");
  const panel = useRef<HTMLDivElement>(null);
  const loc = locations.find((l) => l.slug === location);

  useLayoutEffect(() => {
    if (!panel.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(panel.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: "expo.out" });
  }, [step, status]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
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
        body: JSON.stringify({ ...data, location, reason }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div ref={panel} className="stage p-8 lg:p-12" role="status">
        <span className="grid size-14 place-items-center rounded-full bg-red text-white">
          <Check className="size-6" />
        </span>
        <h2 className="display mt-8 text-4xl lg:text-6xl">
          You’re on <em>the list.</em>
        </h2>
        <p className="mt-5 max-w-md text-lg text-ink-soft">
          Our {loc?.name ?? ""} team will call you shortly to confirm your appointment and verify your benefits. Need us
          sooner?
        </p>
        <a href={`tel:${loc?.phone.tel ?? site.phones.newPatients.tel}`} className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-red px-6 font-medium text-white">
          <Phone className="size-4" /> Call {loc?.phone.label ?? site.phones.newPatients.label}
        </a>
      </div>
    );
  }

  const steps = ["Clinic", "Reason", "Your details"];

  return (
    <div>
      {/* progress */}
      <ol className="mb-8 grid grid-cols-3 gap-2" aria-label="Booking progress">
        {steps.map((s, i) => (
          <li key={s} aria-current={i === step ? "step" : undefined}>
            <span className={clsx("block h-1 rounded-full transition-colors duration-500", i <= step ? "bg-red" : "bg-ink/10")} />
            <span className={clsx("mt-2 block text-xs uppercase tracking-[0.14em]", i === step ? "text-ink" : "text-muted")}>
              {i + 1}. {s}
            </span>
          </li>
        ))}
      </ol>

      <div ref={panel}>
        {step === 0 && (
          <fieldset>
            <legend className="text-3xl font-medium tracking-[-0.03em] lg:text-4xl">Which clinic works best?</legend>
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              {locations.map((l) => (
                <button
                  key={l.slug}
                  type="button"
                  onClick={() => {
                    setLocation(l.slug);
                    setStep(1);
                  }}
                  className={clsx(
                    "group flex items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-colors",
                    location === l.slug ? "border-ink bg-ink text-bone" : "border-ink/12 bg-white/60 hover:border-ink/40",
                  )}
                >
                  <span>
                    <span className="block text-lg font-medium">{l.name}</span>
                    <span className={clsx("flex items-center gap-1.5 text-sm", location === l.slug ? "text-bone/60" : "text-muted")}>
                      <MapPin className="size-3.5" /> {l.street}, {l.locality}
                    </span>
                  </span>
                  <ArrowRight className="size-4 shrink-0 opacity-40 transition-transform group-hover:translate-x-1 group-hover:opacity-100" />
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {step === 1 && (
          <fieldset>
            <legend className="text-3xl font-medium tracking-[-0.03em] lg:text-4xl">What brings you in?</legend>
            <p className="mt-2 text-sm text-muted">Just a general reason — please don’t share medical details here.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {reasons.map((r) => (
                <button
                  key={r}
                  type="button"
                  aria-pressed={reason === r}
                  onClick={() => setReason(r)}
                  className={clsx(
                    "h-12 rounded-full border px-5 text-[15px] transition-colors",
                    reason === r ? "border-red bg-red text-white" : "border-ink/15 bg-white/60 hover:border-ink/40",
                  )}
                >
                  {r}
                </button>
              ))}
            </div>
            <div className="mt-10 flex items-center justify-between gap-3">
              <button type="button" onClick={() => setStep(0)} className="inline-flex h-12 items-center gap-2 px-2 text-sm text-muted hover:text-ink">
                <ArrowLeft className="size-4" /> {loc?.name ?? "Back"}
              </button>
              <button
                type="button"
                disabled={!reason}
                onClick={() => setStep(2)}
                className="inline-flex h-14 items-center gap-3 rounded-full bg-ink px-7 font-medium text-bone transition-opacity disabled:opacity-30"
              >
                Continue <ArrowRight className="size-4" />
              </button>
            </div>
          </fieldset>
        )}

        {step === 2 && (
          <form onSubmit={submit} className="space-y-5">
            <h2 className="text-3xl font-medium tracking-[-0.03em] lg:text-4xl">How can we reach you?</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="First name" name="firstName" autoComplete="given-name" required />
              <Field label="Last name" name="lastName" autoComplete="family-name" required />
              <Field label="Mobile phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required />
              <Field label="Email" name="email" type="email" autoComplete="email" required />
              <Field label="Preferred visit date" name="date" type="date" required />
              <label className="block">
                <span className="mb-1.5 block text-sm text-ink-soft">Best time to call</span>
                <select name="contactTime" required defaultValue="ASAP" className="h-14 w-full rounded-2xl border border-ink/15 bg-white/70 px-4 text-base outline-none focus:border-ink">
                  <option>ASAP</option>
                  <option>Morning</option>
                  <option>Afternoon</option>
                </select>
              </label>
            </div>
            <fieldset>
              <legend className="mb-2 text-sm text-ink-soft">Do you have insurance?</legend>
              <div className="flex gap-2">
                {(["yes", "no"] as const).map((v) => (
                  <label key={v} className={clsx("flex h-12 flex-1 cursor-pointer items-center justify-center rounded-full border text-[15px] capitalize transition-colors", insured === v ? "border-ink bg-ink text-bone" : "border-ink/15 bg-white/60")}>
                    <input type="radio" name="insured" value={v} required className="sr-only" onChange={() => setInsured(v)} />
                    {v}
                  </label>
                ))}
              </div>
            </fieldset>
            {insured === "yes" && <Field label="Insurance company" name="insuranceCompany" placeholder="e.g. Aetna, BCBS, Medicare" />}
            <label className="flex cursor-pointer items-start gap-3 text-[13px] leading-relaxed text-muted">
              <input type="checkbox" name="smsOptIn" className="mt-1 size-4 accent-red" />
              I agree to receive text messages from AFC Chiropractic about scheduling at the number above. Reply STOP to
              opt out, HELP for help. Message and data rates may apply. Frequency varies.
            </label>
            <p className="flex items-start gap-2 rounded-2xl bg-bone-2 p-4 text-[13px] text-ink-soft">
              <Lock className="mt-0.5 size-3.5 shrink-0" /> For scheduling only — please don’t include symptoms or insurance ID
              numbers. Our team will call to confirm and discuss your care privately. For emergencies, call 911.
            </p>
            {status === "error" && (
              <p role="alert" className="text-sm text-red">
                Something went wrong sending your request. Please call {loc?.phone.label ?? site.phones.newPatients.label}.
              </p>
            )}
            <div className="flex flex-col-reverse items-stretch gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <button type="button" onClick={() => setStep(1)} className="inline-flex h-12 items-center justify-center gap-2 px-2 text-sm text-muted hover:text-ink">
                <ArrowLeft className="size-4" /> Back
              </button>
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex h-14 items-center justify-center gap-3 rounded-full bg-red px-8 text-base font-medium text-white transition-colors hover:bg-red-deep disabled:opacity-60"
              >
                {status === "sending" ? <Loader2 className="size-4 animate-spin" /> : null}
                Request appointment
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm text-ink-soft">
        {label}
        {props.required && <span className="text-red"> *</span>}
      </span>
      <input
        {...props}
        className="h-14 w-full rounded-2xl border border-ink/15 bg-white/70 px-4 text-base outline-none transition-colors placeholder:text-muted/60 focus:border-ink"
      />
    </label>
  );
}
