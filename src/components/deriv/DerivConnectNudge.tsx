"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { DerivConnectPrompt } from "./DerivConnectPrompt";
import { useDerivStatus } from "@/hooks/useDerivStatus";
import { trackDerivPrompt } from "@/lib/analytics";

/**
 * Tool pages, where a Deriv account is what the user needs next. Pages about the
 * account itself (Connected Accounts, wallet, settings, support, partner) are left
 * alone: there the dialog would only be in the way.
 */
const PROMPT_PREFIXES = ["/home", "/dbot", "/autohub", "/tools", "/subscriptions"];

/** Long enough to see the page first, short enough to come before they give up. */
const SHOW_AFTER_MS = 8_000;

/** Closed once, quiet until the browser session ends. Never per page view. */
const DISMISSED_KEY = "fxnod.derivPrompt.dismissed";

function dismissedThisSession(): boolean {
  try {
    return window.sessionStorage.getItem(DISMISSED_KEY) === "1";
  } catch {
    return false;
  }
}

function rememberDismissed(): void {
  try {
    window.sessionStorage.setItem(DISMISSED_KEY, "1");
  } catch {
    // Storage blocked: the dialog may come back on the next page. Acceptable.
  }
}

/**
 * Asks a signed-in user with no Deriv account linked to connect one.
 *
 * Users who link Deriv and run a demo bot are the ones who come back; most who
 * never link leave after the first day. This puts the ask on every tool page,
 * a few seconds after it has drawn, instead of only beside a Run button. The
 * dialog body is DerivConnectPrompt, so the sign-up link stays the one the
 * server picks (the user's partner, else FXNOD's).
 */
export function DerivConnectNudge() {
  const pathname = usePathname() || "";
  const deriv = useDerivStatus();
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const eligible =
    !deriv.isLoading &&
    !deriv.linked &&
    PROMPT_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));

  useEffect(() => {
    if (!eligible || open || dismissedThisSession()) return;
    const timer = window.setTimeout(() => {
      if (dismissedThisSession()) return;
      lastFocus.current = document.activeElement as HTMLElement | null;
      setOpen(true);
      trackDerivPrompt("shown", pathname, "popup");
    }, SHOW_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, [eligible, open, pathname]);

  // A link finished in another tab, or a move to a page that is not a tool page.
  useEffect(() => {
    if (open && !eligible) setOpen(false);
  }, [open, eligible]);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      lastFocus.current?.focus?.();
    };
    // dismiss only reads the current pathname; re-binding on it is not needed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function dismiss() {
    rememberDismissed();
    setOpen(false);
    trackDerivPrompt("dismissed", pathname, "popup");
  }

  if (!open) return null;

  // Below `sm` a bottom sheet: actions sit in thumb reach and nothing needs a
  // reach to the top corner. From `sm` up, a centred dialog.
  return (
    <div
      className="fixed inset-0 z-[90] flex items-end justify-center bg-black/55 sm:items-center sm:p-4 sm:backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Connect your Deriv account"
      onClick={(e) => {
        if (e.target === e.currentTarget) dismiss();
      }}
    >
      <div className="sheet-up relative flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-t-2xl bg-surface shadow-2xl sm:max-h-[calc(100dvh-2rem)] sm:max-w-2xl sm:rounded-2xl sm:bg-transparent">
        <div className="flex justify-center pt-2 sm:hidden" aria-hidden>
          <span className="h-1 w-10 rounded-full bg-line" />
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={dismiss}
          aria-label="Not now"
          className="absolute right-2 top-3 z-10 grid h-11 w-11 place-items-center rounded-full text-ink-2 hover:text-ink sm:right-3 sm:top-3 sm:h-10 sm:w-10 sm:coarse:h-11 sm:coarse:w-11 sm:border sm:border-line sm:bg-surface-2"
        >
          <X size={20} />
        </button>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <DerivConnectPrompt source="popup" />
          <div className="pb-safe sm:hidden" />
        </div>
      </div>
    </div>
  );
}
