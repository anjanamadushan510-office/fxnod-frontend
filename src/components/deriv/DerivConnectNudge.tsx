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

/** These draw DerivConnectPrompt at the top of the page already. */
const INLINE_PROMPT_PREFIXES = ["/autohub/bots/"];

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
    PROMPT_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)) &&
    !INLINE_PROMPT_PREFIXES.some((prefix) => pathname.startsWith(prefix));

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

  return (
    <div
      className="fixed inset-0 z-[90] grid place-items-center bg-black/50 p-3 backdrop-blur-sm sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Connect your Deriv account"
      onClick={(e) => {
        if (e.target === e.currentTarget) dismiss();
      }}
    >
      <div className="relative max-h-[calc(100dvh-1.5rem)] w-full max-w-2xl overflow-y-auto rounded-2xl shadow-2xl">
        <button
          ref={closeRef}
          type="button"
          onClick={dismiss}
          aria-label="Not now"
          className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full border border-line bg-surface-2 text-ink-2 hover:text-ink"
        >
          <X size={18} />
        </button>
        <DerivConnectPrompt source="popup" />
      </div>
    </div>
  );
}
