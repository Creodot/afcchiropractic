"use client";

import { type RefObject, useEffect, useEffectEvent } from "react";

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Modal behaviour for a full-screen overlay: moves focus in, keeps Tab inside (`panel` plus any `extra`
 * controls such as the toggle that opened it), closes on Escape or when `closeWhen` media query starts
 * matching (the overlay is hidden at that breakpoint), makes the page behind it inert, and puts focus back.
 */
export function useDialog({
  open,
  panel,
  onClose,
  closeWhen,
  extra = [],
}: {
  open: boolean;
  panel: RefObject<HTMLElement | null>;
  onClose: () => void;
  closeWhen?: string;
  extra?: RefObject<HTMLElement | null>[];
}) {
  const close = useEffectEvent(onClose);
  const extraEls = useEffectEvent(() => extra.map((r) => r.current).filter((el) => el !== null));

  useEffect(() => {
    if (!open || !panel.current) return;
    const root = panel.current;
    const returnTo = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusables = () => [...extraEls(), ...root.querySelectorAll<HTMLElement>(FOCUSABLE)];
    root.querySelector<HTMLElement>(FOCUSABLE)?.focus({ preventScroll: true });

    // Everything outside the dialog goes inert, except the controls passed in `extra` (e.g. the menu toggle):
    // whole branches where possible, and the other controls next to them otherwise.
    const keep = [root, ...extraEls()];
    const background: HTMLElement[] = [];
    for (const el of document.body.children) {
      if (!(el instanceof HTMLElement) || keep.includes(el)) continue;
      if (!keep.some((k) => el.contains(k))) background.push(el);
      else background.push(...[...el.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((c) => !keep.some((k) => k === c || c.contains(k))));
    }
    // Remember each element's own inert state (e.g. the hidden MobileBookBar) so closing doesn't wake it.
    const wasInert = background.map((el) => el.inert);
    background.forEach((el) => (el.inert = true));

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab") return;
      const list = focusables();
      if (!list.length) return;
      const i = list.findIndex((el) => el === document.activeElement);
      const next = e.shiftKey ? (i <= 0 ? list.length - 1 : i - 1) : i === list.length - 1 ? 0 : i + 1;
      e.preventDefault();
      list[next].focus();
    };
    document.addEventListener("keydown", onKey);

    const mq = closeWhen ? window.matchMedia(closeWhen) : null;
    const onBreakpoint = () => mq?.matches && close();
    mq?.addEventListener("change", onBreakpoint);

    return () => {
      document.removeEventListener("keydown", onKey);
      mq?.removeEventListener("change", onBreakpoint);
      background.forEach((el, i) => (el.inert = wasInert[i]));
      if (returnTo?.isConnected) returnTo.focus({ preventScroll: true });
    };
  }, [open, panel, closeWhen]);
}
