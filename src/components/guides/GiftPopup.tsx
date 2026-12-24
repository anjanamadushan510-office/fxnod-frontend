"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Route } from "next";
import { ExternalLink, X } from "lucide-react";
import { trackGuideGift } from "@/lib/analytics";
import type { GuideLabels } from "@/lib/locales";
import { SESSION_HINT_COOKIE } from "@/lib/sessionHint";

interface Props {
  url: string;
  text: NonNullable<GuideLabels["gift"]>;
  slug: string;
  language: string;
}

/** The reader has to be reading: this far down the page, and this long on it. */
const SHOW_AT_SCROLL = 0.3;
const SHOW_AFTER_MS = 8_000;

/** Closed once, it stays away for this long, on every guide. */
const QUIET_MS = 3 * 24 * 60 * 60 * 1000;
const CLOSED_KEY = "fxnod.guideGift.closedAt";

function recentlyClosed(): boolean {
  try {
    return Date.now() - Number(window.localStorage.getItem(CLOSED_KEY) ?? 0) < QUIET_MS;
  } catch {
    return false;
  }
}

function rememberClosed(): void {
  try {
    window.localStorage.setItem(CLOSED_KEY, String(Date.now()));
  } catch {
    // Storage blocked: it may come back on the next guide. Acceptable.
  }
}

/**
 * The free-bots offer, as a card that rises while a guide is being read.
 *
 * It does not cover the article, dim it, lock scrolling or take focus. Search
 * engines demote pages that put a dialog over what the visitor came to read,
 * and these pages exist to be found.
 *
 * `land:` values are marked important because `sm:` also matches a phone held
 * sideways and comes later in the stylesheet.
 */
export function GiftPopup({ url, text, slug, language }: Props) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Someone with a session has an account already.
    if (recentlyClosed() || document.cookie.includes(`${SESSION_HINT_COOKIE}=`)) return;
    const loadedAt = Date.now();
    let timer = 0;
    const check = () => {
      window.clearTimeout(timer);
      const room = document.documentElement.scrollHeight - window.innerHeight;
      if (room <= 0 || window.scrollY / room < SHOW_AT_SCROLL) return;
      const wait = SHOW_AFTER_MS - (Date.now() - loadedAt);
      if (wait > 0) {
        timer = window.setTimeout(check, wait);
        return;
      }
      window.removeEventListener("scroll", check);
      setOpen(true);
      trackGuideGift("shown", slug, language);
    };
    window.addEventListener("scroll", check, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", check);
    };
  }, [slug, language]);

  if (!open) return null;

  const close = (action: "dismissed" | "deriv" | "fxnod") => {
    rememberClosed();
    setOpen(false);
    trackGuideGift(action, slug, language);
  };

  return (
    <aside
      aria-labelledby="gift-title"
      className="sheet-up fixed inset-x-0 bottom-0 z-40 max-h-[70dvh] overflow-y-auto rounded-t-2xl border border-gold/40 bg-panel shadow-2xl sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[400px] sm:rounded-2xl land:!bottom-2 land:!right-2 land:!max-h-[calc(100dvh-80px)]"
    >
      <button
        type="button"
        onClick={() => close("dismissed")}
        aria-label={text.close}
        className="absolute right-1 top-1 grid h-11 w-11 place-items-center rounded-full text-zinc-400 transition hover:text-white"
      >
        <X size={20} aria-hidden="true" />
      </button>
      <div className="p-5 sm:p-6 land:!p-4">
        <div className="flex items-center gap-4 pr-9 sm:flex-col sm:gap-3 sm:pr-0 sm:text-center land:!flex-row land:!pr-9 land:!text-left">
          <GiftBox />
          <p id="gift-title" className="font-display text-lg font-bold leading-snug text-white [text-wrap:balance] sm:text-2xl land:!text-lg">
            {text.title}
          </p>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-center sm:text-[15px] land:!mt-2 land:!text-left land:!text-sm">{text.text}</p>
        <a
          href={url}
          target="_blank"
          rel="sponsored noopener"
          onClick={() => close("deriv")}
          className="mt-4 land:!mt-3 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-5 text-base font-semibold text-[#080C16] transition hover:opacity-90"
        >
          {text.button}
          <ExternalLink size={17} aria-hidden="true" />
        </a>
        <Link
          href={"/auth/register" as Route}
          onClick={() => close("fxnod")}
          className="mt-1 flex min-h-11 items-center justify-center text-center text-sm text-accent transition hover:text-white"
        >
          {text.haveAccount}
        </Link>
        <p className="text-center text-xs text-zinc-400">{text.risk}</p>
        <div className="pb-safe" />
      </div>
    </aside>
  );
}

/** A wrapped box whose lid lifts. The motion is in globals.css and stops under reduced motion. */
function GiftBox() {
  return (
    <svg viewBox="0 0 96 96" aria-hidden="true" className="gift h-20 w-20 shrink-0 overflow-visible sm:h-28 sm:w-28 land:!h-14 land:!w-14">
      <g className="gift-sparks" fill="#F5C451">
        <circle cx="10" cy="16" r="3.5" />
        <circle cx="86" cy="12" r="3" fill="#6EE7D6" />
        <circle cx="50" cy="0" r="3.5" fill="#F472B6" />
        <rect x="24" y="1" width="6" height="6" rx="1" fill="#6EE7D6" transform="rotate(20 27 4)" />
        <rect x="70" y="-1" width="6" height="6" rx="1" transform="rotate(-18 73 2)" />
      </g>
      <rect x="16" y="46" width="64" height="40" rx="5" fill="#1FA99A" />
      <rect x="42" y="46" width="12" height="40" fill="#F5C451" />
      <g className="gift-lid">
        <rect x="11" y="33" width="74" height="16" rx="4" fill="#2BC4B2" />
        <rect x="42" y="33" width="12" height="16" fill="#FFD774" />
        <path d="M48 33C40 14 20 18 26 28c3 5 14 5 22 5Z" fill="#F5C451" />
        <path d="M48 33c8-19 28-15 22-5-3 5-14 5-22 5Z" fill="#FFD774" />
        <circle cx="48" cy="32" r="5" fill="#E5AE2F" />
      </g>
    </svg>
  );
}
